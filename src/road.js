import {path} from './network.js'
// Local axes follow the east gate. Heights describe the campus lane, not the S4 deck.
export const centerX=z=>148.5+2.5*Math.max(-1,Math.min(1,(z+1540)/68))
export function elevation(x,z){
 if(Math.abs(x-centerX(z))>6.12)return 0
 let q=Math.max(0,Math.min(1,(72-Math.abs(z+1540))/40))
 return -2.25*q*q*(3-2*q)
}
export const westPoints=[[16,-1048],[-6,-1048],[-20,-1048],[-29,-1052],[-30,-1066],[-30,-1140],[-30,-1210],[-27,-1221],[-15,-1224],[60,-1224],[134,-1224],[148,-1227],[151,-1241],[151,-1320],[151,-1410],[152.6,-1450],[152.4,-1476],[151.7,-1500],[151,-1520],[150.3,-1540],[149.6,-1560],[148.8,-1580],[148,-1600],[147.6,-1616],[146,-1655],[145,-1695],[139,-1711],[118,-1735],[109,-1747],[97,-1750],[56,-1750],[-3,-1750],[-45,-1750],[-65,-1750],[-88,-1750],[-116,-1750],[-139,-1760],[-169,-1780],[-194,-1793],[-209,-1809],[-211,-1837],[-209,-1876],[-205,-1893],[-199,-1910]]
export const crossing=path(westPoints)
export const ox=-270,oz=-1960
export const shorePoints=[[-94,1],[-109,18],[-114,30],[-96,33],[-85,45],[-80,61],[-71,66],[-42,67],[-20,62],[8,63],[39,67],[57,60],[55,42],[59,26],[56,14],[61,-5],[73,-19],[62,-30],[53,-32],[50,-51],[58,-68],[59,-78],[41,-82],[12,-81],[-8,-75],[-12,-59],[-32,-54],[-55,-53],[-74,-43],[-83,-26]]
export const shore=path(shorePoints.map(([x,z])=>[x+ox,z+oz]),true)
export const promenadeRoute=path(shorePoints.map(([x,z],i)=>{
 const p=shorePoints[(i+1)%shorePoints.length],q=shorePoints[(i+shorePoints.length-1)%shorePoints.length]
 const a=Math.atan2(p[1]-q[1],p[0]-q[0])
 return [ox+x-4.7*Math.sin(a),oz+z+4.7*Math.cos(a)]
}),true)
