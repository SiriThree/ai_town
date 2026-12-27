package main

import (
	"bytes"
	"crypto/rand"
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"fmt"
	"github.com/gorilla/websocket"
	"net/http"
	"os"
	"strings"
	"time"
)

func must(e error) {
	if e != nil {
		panic(e)
	}
}
func read(s string) []byte { b, e := os.ReadFile(s); must(e); return b }

type M map[string]any

func main() {
	ip := strings.TrimSpace(string(read("/gateway")))
	origin := "https://" + ip + ":18238"
	pool := x509.NewCertPool()
	if !pool.AppendCertsFromPEM(read("/cert.pem")) {
		panic("cert")
	}
	config := &tls.Config{RootCAs: pool, MinVersion: tls.VersionTLS12}
	client := http.Client{Timeout: 3 * time.Second, Transport: &http.Transport{TLSClientConfig: config}}
	for n := 0; n < 30; n++ {
		r, e := client.Get(origin + "/health")
		if e == nil {
			r.Body.Close()
			if r.StatusCode == 200 {
				break
			}
		}
		if n == 29 {
			panic(e)
		}
		time.Sleep(time.Second)
	}
	pass := make([]byte, 16)
	_, e := rand.Read(pass)
	must(e)
	b, _ := json.Marshal(M{"account": "linux23", "name": "Linux", "password": fmt.Sprintf("A1%x", pass), "color": 1})
	req, e := http.NewRequest("POST", origin+"/api/register", bytes.NewReader(b))
	must(e)
	req.Header.Set("Origin", origin)
	req.Header.Set("Content-Type", "application/json")
	r, e := client.Do(req)
	must(e)
	defer r.Body.Close()
	var auth M
	must(json.NewDecoder(r.Body).Decode(&auth))
	if r.StatusCode != 200 || !r.Cookies()[0].Secure || !r.Cookies()[0].HttpOnly {
		panic("register")
	}
	fmt.Println("V1 PASS HTTPS TLS", tls.VersionName(r.TLS.Version), "secure cookie")
	var id float64
	for round := 0; round < 2; round++ {
		dialer := websocket.Dialer{TLSClientConfig: config, HandshakeTimeout: 5 * time.Second}
		h := http.Header{}
		h.Set("Origin", origin)
		cookie := r.Cookies()[0]
		h.Set("Cookie", cookie.Name+"="+cookie.Value)
		w, _, e := dialer.Dial("wss://"+ip+":18238/live", h)
		must(e)
		w.SetReadDeadline(time.Now().Add(15 * time.Second))
		send := func(m M) { must(w.WriteJSON(m)) }
		send(M{"t": "join", "room": "虚拟联机", "token": auth["token"]})
		both, echo, moved, plan := false, false, false, false
		for {
			var m M
			must(w.ReadJSON(&m))
			switch m["t"] {
			case "ready":
				p := m["p"].(map[string]any)
				if round == 1 {
					if id != p["id"].(float64) || p["yaw"] != 1.125 {
						panic("restore")
					}
					fmt.Println("V5 PASS WSS reconnect identity and saved yaw")
				}
				id = p["id"].(float64)
				send(M{"t": "move", "x": p["x"], "z": p["z"], "yaw": 1.125, "bike": false})
			case "roster":
				players := m["players"].([]any)
				if len(players) == 2 && !both {
					both = true
					send(M{"t": "chat", "text": fmt.Sprintf("hello-%d", round)})
				}
			case "chat":
				if m["text"] == fmt.Sprintf("ack-%d", round) && m["name"] == "Mac" {
					echo = true
				}
			case "world":
				for _, v := range m["plans"].([]any) {
					p := v.(map[string]any)
					if p["i"] == float64(6) {
						if !moved && round == 0 {
							send(M{"t": "rsvp", "agent": 0, "key": p["key"], "yes": true})
							moved = true
						}
						if len(p["members"].([]any)) == 2 {
							plan = true
						}
					}
				}
			}
			if echo && both && plan {
				break
			}
		}
		fmt.Println("VIRTUAL PASS roster, bidirectional chat and shared RSVP, round", round+1)
		w.WriteMessage(websocket.CloseMessage, websocket.FormatCloseMessage(1000, ""))
		w.Close()
		time.Sleep(time.Second)
	}
	fmt.Println("GUEST_OK")
}
