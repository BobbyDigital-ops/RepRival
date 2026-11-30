/* RepRival 2026-11-30 owner programme and finisher catalogue.
 * Deliberately separate from personal workout history and previous records. */
(function(){
  'use strict';
  const lib=window.REPRIVAL_EXERCISE_LIBRARY;
  if(!lib||!window.REPQUEST_PROGRAM)return;
  const extra=[
    ['db_woodchop','DB woodchopper','Core',['dumbbells'],'single',10,12,'per side'],
    ['kb_woodchop','KB woodchopper','Core',['kettlebell'],'single',8,12,'per side'],
    ['db_russian_twist','DB Russian twist','Core',['dumbbells'],'single',12,20,'total'],
    ['kb_single_arm_swing','Single-arm KB swing','Hamstrings',['kettlebell'],'single',6,10,'per arm'],
    ['kb_figure_eight','KB figure-of-eight','Core',['kettlebell'],'single',8,16,'total'],
    ['kb_front_rack_reverse_lunge','KB front-rack reverse lunge','Quads',['kettlebell'],'single',6,10,'per leg'],
    ['kb_sumo_deadlift','KB sumo deadlift','Glutes',['kettlebell'],'single',8,12,''],
    ['db_push_press','DB push press','Side delts',['dumbbells'],'combined',5,10,''],
    ['db_squat_curl','DB squat to curl','Quads',['dumbbells'],'combined',6,10,''],
    ['db_reverse_lunge_curl','DB reverse lunge to curl','Quads',['dumbbells'],'combined',6,10,'total'],
    ['db_floor_to_overhead','DB floor to overhead','Side delts',['dumbbells'],'combined',5,8,''],
    ['burpee','Burpee with push-up','Chest',[],'bodyweight',3,8,''],
    ['burpee_no_pushup','Burpee without push-up','Quads',[],'bodyweight',4,10,''],
    ['star_jump','Star jump','Quads',[],'bodyweight',10,20,''],
    ['jumping_jack','Jumping jack','Quads',[],'bodyweight',12,24,''],
    ['high_knees','High knees (alternating)','Quads',[],'bodyweight',16,30,'total'],
    ['squat_jump','Squat jump','Quads',[],'bodyweight',5,10,''],
    ['plank_shoulder_tap','Plank shoulder tap','Core',[],'bodyweight',8,16,'total'],
    ['standing_knee_drive','Standing knee drive','Core',[],'bodyweight',10,20,'total']
  ];
  for(const [id,name,muscle,equipment,load,min,max,suffix] of extra){
    if(lib.byId[id])continue;
    const ex={id,name,muscle,equipment,load,min,max,sets:2,suffix};
    lib.entries.push(ex);lib.byId[id]=ex;
  }
  const ex=(id,sets,min,max)=>{
    const source=lib.byId[id];
    if(!source)throw Error('Missing programme exercise '+id);
    const preferred=id==='db_deadlift'?[8,20]:id==='ab_rollout'?[10,25]:null;
    return {...source,sets,min:min??preferred?.[0]??source.min??8,max:max??preferred?.[1]??source.max??12};
  };
  const pair=(id,restMin,restMax,...members)=>({id,restMin,restMax,exercises:members.map(x=>ex(...x))});
  const make=(name,week,entries)=>({
    name,subtitle:'Week '+week+' · guided strength · optional finisher',
    pairs:entries.map((entry,i)=>pair(String.fromCharCode(65+i),entry[0],entry[1],...entry.slice(2)))
  });
  window.REPQUEST_PROGRAM={
    A:make('Monday · Chest & arms','A',[
      [90,120,['flat_db_bench_press',3,5,8]],
      [75,105,['single_arm_db_row',3],['incline_db_curl',3]],
      [75,105,['reverse_lunge',3],['overhead_db_triceps_extension',3]],
      [60,90,['kb_swing',2],['db_calf_raise',2]],
      [60,90,['db_lateral_raise',2],['ab_rollout',2]]
    ]),
    B:make('Wednesday · Shoulders & strength','A',[
      [90,120,['seated_db_press',3]],
      [90,120,['db_romanian_deadlift',3],['hammer_curl',3]],
      [75,105,['low_incline_db_press',2,10,15],['db_bent_over_row',2]],
      [60,90,['db_shrug',2],['db_woodchop',3,10,12]],
      [60,90,['lying_db_triceps_extension',2]],
      [60,90,['chest_supported_rear_fly',2],['ab_rollout',3]]
    ]),
    C:make('Friday · Athletic full body','A',[
      [90,120,['goblet_squat',3],['db_renegade_row',3]],
      [75,105,['low_incline_db_press',3,10,15],['incline_db_curl',3]],
      [90,120,['db_deadlift',2]],
      [75,105,['kb_swing',3]],
      [60,90,['overhead_db_triceps_extension',2],['db_lateral_raise',2]],
      [60,90,['ab_rollout',2],['db_calf_raise',2]]
    ]),
    D:make('Monday · Shoulders & power','B',[
      [90,120,['arnold_press',3],['inverted_row_neutral',3]],
      [90,120,['flat_db_bench_press',3,5,8]],
      [75,105,['db_hip_thrust',2],['incline_db_curl',2]],
      [75,105,['kb_swing',2]],
      [60,90,['overhead_db_triceps_extension',2],['db_lateral_raise',2]],
      [60,90,['ab_rollout',3],['db_woodchop',3,10,12]],
      [60,90,['db_calf_raise',2]]
    ]),
    E:make('Wednesday · Chest & arms','B',[
      [90,120,['low_incline_db_press',3,10,15],['incline_db_curl',3]],
      [90,120,['reverse_lunge',3],['single_arm_db_row',3]],
      [90,120,['db_romanian_deadlift',2]],
      [60,90,['flat_db_pec_fly',2],['lying_db_triceps_extension',2]],
      [60,90,['db_shrug',2],['chest_supported_rear_fly',2]],
      [60,90,['ab_rollout',2]]
    ]),
    F:make('Friday · Strength & conditioning','B',[
      [90,120,['flat_db_bench_press',3,5,8]],
      [90,120,['db_deadlift',2]],
      [90,120,['kb_clean_press',2,5,8]],
      [75,105,['db_renegade_row',3],['hammer_curl',3]],
      [75,105,['kb_swing',2]],
      [60,90,['db_lateral_raise',2],['overhead_db_triceps_extension',2]],
      [60,90,['ab_rollout',2],['db_calf_raise',2]]
    ])
  };
  // Finishers are only a bonus to planned strength work; no blocked exercise,
  // static holds, travelling carries or extra equipment is auto-selected.
  const banned=/kb_crush_press|split_squat|carry|farmers|hollow|plank$|side_plank|turkish|bear_crawl|skater|dead_clean|goblet_march|drag|medicine_ball|doorway|walking_lunge|step_up|static|barbell|cable|machine|ring_|trx_|pull_up|chin_up|pullup|hanging_|parallel_bar_dip|^(kb_clean)$/;
  const timedBanned=/db_close_grip_press|single_arm_db_row|single_arm_kb_row|kb_bent_row|one.arm|incline|decline|chest_supported|seat|concentration|spider|preacher|single_leg|clean_press|kb_clean|db_snatch|renegade|hip_thrust|woodchop|reverse_lunge_curl/;
  const easyMovement=/swing|halo|curl|raise|shrug|twist|squat|jump|dead_bug|ab_rollout|mountain_climber|push_up|burpee|crunch|press|triceps|around_world|figure_eight|woodchop/;
  const benchAllowed=new Set(['flat_db_bench_press','flat_db_pec_fly','db_close_grip_press','lying_db_triceps_extension','db_hip_thrust']);
  const desired={
    pump:['Chest','Biceps','Triceps','Side delts','Rear delts'],
    full:['Quads','Back','Hamstrings','Glutes','Chest','Core'],
    core:['Core','Glutes','Side delts'],
    conditioning:['Quads','Hamstrings','Glutes','Core','Chest']
  };
  const normaliseMuscle=m=>m==='Front delts'?'Side delts':m;
  const candidates=(format,owned=[])=>lib.entries.filter(e=>{
    if(!e?.id||!lib.compatible(e,owned)||banned.test(e.id))return false;
    if(!['bodyweight','single','combined','optional'].includes(e.load))return false;
    if(format==='sets')return true;
    if(e.unit==='seconds'||e.unit==='steps'||/\(seconds|\(steps/.test(e.name))return false;
    if(e.equipment?.includes('bench')&&!benchAllowed.has(e.id))return false;
    if(format==='emom'&&(timedBanned.test(e.id)||!easyMovement.test(e.id)))return false;
    return true;
  });
  const repsFor=(e,format)=>{
    const id=e.id;
    if(/burpee/.test(id))return format==='emom'?3:5;
    if(/thruster|push_press|clean_press|floor_to_overhead/.test(id))return format==='emom'?4:7;
    if(/rollout/.test(id))return format==='emom'?4:8;
    if(/swing/.test(id))return format==='emom'?8:12;
    if(/halo/.test(id))return format==='emom'?6:10;
    if(/star_jump|jumping_jack|high_knees|mountain_climbers/.test(id))return format==='emom'?12:20;
    if(/figure_eight|around_world|twist/.test(id))return format==='emom'?8:12;
    if(/deadlift|squat|lunge/.test(id))return format==='emom'?6:10;
    if(/row/.test(id))return format==='emom'?6:10;
    return format==='emom'?6:10;
  };
  const category=e=>/curl|extension|dip/.test(e.id)?'arms':/deadlift|rdl|swing/.test(e.id)?'hinge':/squat|lunge|burpee/.test(e.id)?'legs':/press|push_up/.test(e.id)?'press':/row|shrug/.test(e.id)?'pull':e.muscle==='Core'?'core':e.muscle;
  function select({format='sets',theme='pump',owned=[],used=[],previous=[],focus=[],coverage={},count=3}={}){
    const pool=candidates(format,owned).filter(e=>!used.includes(e.id));
    const avoid=new Set(previous), selected=[],patterns=new Set();
    for(let i=0;i<count;i++){
      let options=pool.filter(e=>!selected.some(x=>x.id===e.id));
      const novel=options.filter(e=>!avoid.has(e.id));if(novel.length>=count-i)options=novel;
      const distinct=options.filter(e=>!patterns.has(category(e)));if(distinct.length>=count-i)options=distinct;
      const target=format==='sets'&&i%2===0?focus:(format==='sets'&&i%2===1?Object.keys(coverage).sort((a,b)=>(coverage[a]||0)-(coverage[b]||0)).slice(0,4):desired[theme]||desired.full);
      const scored=options.map(e=>{
        const m=normaliseMuscle(e.muscle);
        const priority=target.includes(m)?78:0;
        const deficit=Math.max(0,100-(coverage[m]||0))*.28;
        const recentPenalty=avoid.has(e.id)?-90:0;
        const repeated=used.includes(e.id)?-80:0;
        const balanced=selected.some(x=>x.muscle===e.muscle)?-40:0;
        return {e,score:priority+deficit+recentPenalty+repeated+balanced+Math.random()*65};
      }).sort((a,b)=>b.score-a.score);
      // Choose from the highest viable scoring band, not a static ordered shortlist.
      const winner=scored[0]?.e;if(!winner)break;
      selected.push(winner);patterns.add(category(winner));
    }
    return selected;
  }
  const getWeeklySets=day=>day.pairs.flatMap(p=>p.exercises).reduce((n,e)=>n+e.sets,0);
  window.RepRivalRelease20261130={candidates,select,repsFor,category,weeklySets:getWeeklySets,plan:window.REPQUEST_PROGRAM};
})();