import './verify.mjs'
import assert from 'node:assert/strict'
import {residents,places,locate} from './students.js'
import {buildings} from './registry.js'
import {valid} from './navigation.js'
import {book} from './bonds.js'
import {remember,retrieve} from './cognition.js'
import {leads,outlook} from './thinking.js'
import {advanceDay} from './term.js'
import {profile,earn} from './passport.js'
import {circles} from './society.js'
assert.equal(buildings.length,50)
for(const b of buildings){
 assert.equal(b.outline.length,4)
 if(b.id.startsWith('canteen'))assert(valid(b.x,b.z+31),b.name)
}
assert(valid(322,-403))
assert.equal(new Set(leads).size,32)
const a=residents[72]
remember(a,470,'记住我喜欢看银杏','好')
for(let i=0;i<38;i++)remember(a,500,'消息'+i,'收到')
assert.match(retrieve(a,'银杏')[0].text,/银杏/)
earn('lab');earn('lab')
assert.equal(profile().skills.实践,1)
const event=circles(residents,places)[0]
assert.equal(event.members.length,event.roles.length)
advanceDay(residents,places)
assert.equal(book.chronicle[0].day,1)
assert(outlook(residents[event.members[0]],2).summary.includes(event.topic))
console.log('Campus, memory, teams, lab and semester OK')
