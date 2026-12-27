import {local} from './survey.js'
import {approach} from './food.js'
import survey from './points.json' with {type:'json'}
export const landmarks=survey.map(([id,name,east,south,source])=>({id,name,east,south,source,...local(east,south)}))
export const nodes={electric:[-160,-700],
 phd:[745,-1010],board:[820,-1010],cafe7:[316,-586],mech:[-264,-175],transfer:[428,-875],dine7:[428,-585],science:[428,-348],
 eastern:[-148,-1244],food2:[-262,-1252],eastMid:[-210,-1131],eastLow:[-132,-1123],eastUp:[-427,-1125],
 em:[-210,-1107],el:[-132,-1107],eu:[-427,-1107],ew:[-344,-1107],es:[-344,-1224],ea:[-88,-1224],en:[-88,-1107],
 lib:[16,-1048],junction:[-30,-1224],bend:[-30,-1107],tea:[-263,-1224],ex:[-148,-1224],
 a:[-297,-1706],b:[-264,-1706],c:[-330,-1706],north:[-223,-1706],meal:[-223,-1750],food:approach(5.6,2),
 east:[-223,-1663],south:[-297,-1663],eastgate:[-223,-1650],under:[-223,-1492],basket:[-303,-1480],
 gym:[-282,-1625],field:[-406,-1655.5],parcel:[-163,-1641],market:[-322,-1774],
 corner:[-223,-1781],lo:[-265,-1781],mid:[-341,-1781],up:[-430,-1808],cross:[-297,-1781],
 lower:[-265,-1829],middle:[-341,-1836],upper:[-430,-1886],
 x21:[-289,-1682],x23:[-256,-1682],x19:[-322,-1682],
 d21:[-297,-1682],d23:[-264,-1682],d19:[-330,-1682]
}


export const doors=[
 [16,-1048,16,'library',-Math.PI/2],[-206,-1727,18,'dining',-2.24],[-341,-1824,21,'middle',0],
 [-210,-1131,9,'emid',0],[-262,-1261,12,'efood',0],[-148,-1250,10,'edorm',0],[-264,-197,16,'machine',0],[316,-593,14,'seven',0]
]
