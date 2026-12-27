set -eu
chmod +x begin dhcp
python3 - <<'PY'
import zlib,pathlib
p=pathlib.Path
b=p('mirror/vmlinuz-virt').read_bytes()
p('Image').write_bytes(zlib.decompress(b[int.from_bytes(b[8:12],'little'):],31))
PY
(gzip -dc mirror/initramfs-virt;printf '%s\n' begin dhcp "$@" |cpio -o -H newc) |gzip -1 >boot.gz
swiftc boot.swift -o boot
codesign --sign - --entitlements vz.plist -f boot
./boot
