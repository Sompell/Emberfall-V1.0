// Run with Node.js. Mocks DOM/canvas; exercises actual game simulation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const noop=()=>{};
const ctx=new Proxy({}, {get:(o,k)=>k==='createLinearGradient'?()=>({addColorStop:noop}):o[k]??noop});
const elements=new Map();
const document={getElementById(id){if(!elements.has(id))elements.set(id,{getContext:()=>ctx,addEventListener:noop});return elements.get(id)},querySelectorAll:()=>[],addEventListener:noop};
const sandbox={document,window:{addEventListener:noop},location:{search:'?test=1'},URLSearchParams,requestAnimationFrame:noop,console};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'../game.js'),'utf8'),sandbox);
const g=sandbox.window.__game;g.action();g.step(30);assert.equal(g.state,'play');assert(g.player.grounded);
g.down('ArrowRight');g.step(45);g.up('ArrowRight');assert(g.player.x>150);
g.down('Space');g.step(25);assert(g.player.y<350);g.up('Space');
// Verify each pit can be crossed under the real collision and jump rules.
let gaps=0;
for(let i=0;i<3;i++){g.load(i);let grounds=g.world.blocks.filter(b=>b.ground);for(let j=0;j<grounds.length-1;j++){let a=grounds[j],b=grounds[j+1];let success=false;for(let start=35;start<=105&&!success;start+=5){g.load(i);Object.assign(g.player,{x:a.x+a.w-start,y:408,vx:300,vy:0,grounded:true,inv:100});g.down('ArrowRight');g.down('Space');g.step(88);g.up('Space');g.up('ArrowRight');success=g.state==='play'&&g.player.x>=b.x-30&&g.player.y<460;}assert(success,`gap ${i}:${j}`);gaps++;}}
g.load(0);let c=g.world.crystals[0];Object.assign(g.player,{x:c.x,y:c.y,vx:0,vy:0});g.step();assert(g.gems>0);Object.assign(g.player,{x:g.world.flag+10,y:408,vx:0,vy:0});g.step();assert(g.checkpoint);g.player.y=700;g.step();assert.equal(g.state,'dead');g.action();assert(g.player.x>1400);
for(let i=0;i<2;i++){g.load(i);g.player.x=g.world.length-80;g.step();assert.equal(g.level,i+1);}
let b=g.world.boss;Object.assign(g.player,{x:b.x-60,y:408,face:1});b.active=true;b.mode='charge';b.timer=10;g.down('KeyX');g.step();g.up('KeyX');assert.equal(b.hp,8);
// Check both natural boss patterns before testing damage and victory.
b.mode='charge';b.timer=0;b.attackCount=0;g.player.inv=100;g.step();assert.equal(b.mode,'dash');g.step(120);assert.equal(b.mode,'recover');b.mode='charge';b.timer=0;g.step();assert.equal(b.mode,'cast');g.step(60);assert.equal(b.mode,'recover');
for(let i=0;i<8;i++){b.mode='recover';b.timer=3;b.inv=0;Object.assign(g.player,{x:b.x-60,y:408,vx:0,vy:0,face:1,cool:0});g.down('KeyX');g.step();g.up('KeyX');}assert(b.dead);g.player.x=g.world.length-80;g.step();assert.equal(g.state,'win');vm.runInContext('render()',sandbox);
console.log(`PASS: ${gaps} gap crossings, movement, jumping, crystal, checkpoint, death, respawn, level transitions, both boss attacks, vulnerability, victory and render call.`);
