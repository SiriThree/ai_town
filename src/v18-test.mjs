import './verify.mjs'
import {residents,locate,places,journey} from './students.js'
import {buildHall} from './halls.js'
import {book} from './bonds.js'
import {profile,earn} from './passport.js'
import {remember,retrieve,initiative,role} from './cognition.js'
import {valid} from './navigation.js'
import {doors,landmarks} from './atlas.js'
import {people} from './cast.js'
import {worldClock} from './runtime.js'
import assert from 'node:assert/strict'
const step=worldClock();step(1);assert.equal(step(201),.2);assert.equal(step(203,true),0)
for(const a of people){
 let bones=0;a.traverse(o=>bones+=+!!o.isBone);assert.equal(bones,12)
}
assert(landmarks.length>=30)
for(const [x,z,r,id,angle] of doors)console.log('door',id,valid(x,z),valid(x+Math.sin(angle)*3,z+Math.cos(angle)*3))
for(const [x,z] of [[-427,-352],[322,-381],[510,-1019]])assert(valid(x,z))
const a=residents[72]
locate(a,435,0)
remember(a,435,'想去看秋叶','去东中院看看')
assert.equal(retrieve(a,'秋叶')[0].answer,'去东中院看看')
assert(role(a,435,places,'秋叶').includes('东中院'))
assert(initiative(residents,450))
assert(!initiative(residents,451))
for(let k=0;k<5;k++){
 const room=buildHall(k,1100,a)
 assert(room.student.move(50))
 assert(room.seats.length>0)
 room.dispose()
}
assert.equal(profile().balance,120)
for(let i=0;i<10;i++)assert(earn('meal',12))
assert(!earn('meal',12));assert.equal(profile().xp,4)
book.day++;assert.equal(profile().balance,25);assert.equal(profile().balance,25)
assert.equal(retrieve(a,'秋叶')[0].day,1)
console.log('V18 memory, initiative, clock, characters, wardrobe, indoor visitors and card OK')
