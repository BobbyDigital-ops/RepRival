'use strict';
const fs = require('fs');
const path = require('path');

// --- BROWSER ENVIRONMENT MOCKING FOR NODE ---
if (typeof global.window === 'undefined') {
  global.window = global;
}
if (typeof global.document === 'undefined') {
  global.document = {
    querySelector: () => ({ innerHTML: '', scrollIntoView: () => {}, addEventListener: () => {}, remove: () => {}, querySelectorAll: () => [] }),
    querySelectorAll: () => [],
    addEventListener: (event, handler) => {
      if (!global._listeners) global._listeners = {};
      global._listeners[event] = handler;
    },
    createElement: () => ({ className: '', setAttribute: () => {}, appendChild: () => {}, addEventListener: () => {}, querySelector: () => null, querySelectorAll: () => [] }),
    title: '',
    body: { appendChild: () => {}, removeChild: () => {} }
  };
}
if (typeof global.localStorage === 'undefined') {
  const store = {};
  global.localStorage = {
    getItem: (key) => store[key] || null,
    setItem: (key, val) => { store[key] = String(val); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { Object.keys(store).forEach(k => delete store[k]); }
  };
}
if (typeof global.FormData === 'undefined') {
  global.FormData = class FormData {
    constructor(form) { this.data = new Map(); }
    get(k) { return this.data.get(k) || ''; }
    set(k, v) { this.data.set(k, v); }
    getAll(k) { return this.data.has(k) ? [this.data.get(k)] : []; }
  };
}

// Load RepRival core modules in dependency order
require('../public/program.js');
require('../public/exercise-library.js');
require('../public/release-20261130.js');
require('../public/plan-library.js');
require('../public/leagues.js');
require('../public/muscle-intelligence.js');
require('../public/body-map.js');
require('../public/adaptive.js');
require('../public/adaptive-v3.js');
require('../public/adaptive-circuits.js');
require('../public/app.js');

const RepRivalTest = window.RepRivalTest;
const assert=require('node:assert/strict');
const T=RepRivalTest;
const click=(action,id,index)=>global._listeners.click({target:{closest:(sel)=>sel==='[data-action]'?{dataset:{action,id,index}}:null}});
window.scrollTo=()=>{};
const initialNext=T.getState().next;
T.setProfile({workoutMode:'single',equipment:['kettlebell','dumbbells','bench','ab_wheel','row_station']});
for(const format of ['amrap','emom']){
 click('single-workout-format',format);
 let f=T.getProfile().singleTimedDraft;
 assert.equal(f.format,format);assert.equal(f.exercises.length,3);
 assert.equal(T.getState().active,null);
 click('finisher-shuffle');f=T.getProfile().singleTimedDraft;assert.equal(new Set(f.exercises.map(x=>x.id)).size,3);
 click('finisher-swap',null,0);f=T.getProfile().singleTimedDraft;assert.equal(new Set(f.exercises.map(x=>x.id)).size,3);
 // Use modest reps to ensure a circuit fits the EMOM minute.
 f.exercises.forEach(x=>x.reps=2);T.setProfile({singleTimedDraft:f});
 const realNow=Date.now;let now=realNow();Date.now=()=>now;
 click('finisher-start');let a=T.getState().active;assert.equal(a.standaloneTimed,true);assert.equal(a.isOneOff,true);assert.equal(a.pairs.length,0);
 click('finisher-round-complete');assert.equal(T.getState().active.logs.length,3);
 click('finisher-round-complete');assert.equal(T.getState().active.logs.length,3);
 now+=format==='emom'?61000:2000;
 click('finisher-round-complete');assert.equal(T.getState().active.logs.length,6);
 click('finisher-log-timed');assert.equal(T.getState().active.timedFinisher.completed,true);
 T.completeWorkout('good','test');
 const st=T.getState();assert.equal(st.active,null);assert.equal(st.next,initialNext);
 let session=st.history.at(-1);assert.equal(session.standaloneTimed,true);assert.equal(session.completedRounds,2);assert.equal(session.logs.length,6);assert.equal(session.isOneOff,true);assert.equal(session.plannedSets,6);assert.equal(session.prs.length,0);
 Date.now=realNow;
 console.log('PASS',format,'planner/shuffle/swap/rounds/duplicate prevention/save/rotation');
}
click('single-workout-format','kb');assert.ok(T.circuitScreen().includes('KB workout'));
console.log('PASS KB existing builder available');
process.exit(0);
