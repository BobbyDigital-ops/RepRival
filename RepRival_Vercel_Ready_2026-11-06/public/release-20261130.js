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
    name,subtitle:'Rotation '+week+' · guided strength · optional finisher',
    pairs:entries.map((entry,i)=>pair(String.fromCharCode(65+i),entry[0],entry[1],...entry.slice(2)))
  });
  window.REPQUEST_PROGRAM={
    A:make('Workout 1 · Chest & arms','A',[
      [120,150,["low_incline_db_press",3,8,12],["db_bent_over_row",3,8,12]],
      [120,150,["incline_db_curl",3,10,15],["overhead_db_triceps_extension",3,10,15]],
      [75,90,["flat_db_pec_fly",3,10,15],["db_lateral_raise",3,12,15]],
      [75,90,["reverse_lunge",2,8,10],["ab_rollout",2,10,25]]
    ]),
    B:make('Workout 2 · Shoulders & strength','A',[
      [120,150,["seated_db_press",3,8,12],["db_romanian_deadlift",3,8,12]],
      [120,150,["single_arm_db_row",3,8,12],["lying_db_triceps_extension",3,10,15]],
      [75,90,["standing_rear_fly",2,12,15],["hammer_curl",2,10,15]],
      [75,90,["db_shrug",2,10,15],["db_woodchop",2,10,12]]
    ]),
    C:make('Workout 3 · Chest & athletic strength','A',[
      [120,150,["low_incline_db_press",3,8,12],["goblet_squat",3,8,12]],
      [120,150,["db_romanian_deadlift",3,8,12],["db_lateral_raise",3,12,15]],
      [75,90,["hammer_curl",2,10,15],["db_calf_raise",2,12,20]],
      [75,90,["kb_swing",2,12,20],["ab_rollout",2,10,25]]
    ]),
    D:make('Workout 4 · Shoulders & upper body','B',[
      [120,150,["seated_db_press",3,8,12],["db_romanian_deadlift",3,8,12]],
      [120,150,["flat_db_pec_fly",3,10,15],["db_bent_over_row",3,8,12]],
      [75,90,["standing_rear_fly",2,12,15],["db_calf_raise",2,12,20]],
      [75,90,["db_shrug",2,10,15],["overhead_db_triceps_extension",2,10,15]]
    ]),
    E:make('Workout 5 · Chest & arms','B',[
      [120,150,["low_incline_db_press",3,8,12],["reverse_lunge",3,8,10]],
      [120,150,["single_arm_db_row",3,8,12],["lying_db_triceps_extension",3,10,15]],
      [75,90,["incline_db_curl",3,10,15],["db_lateral_raise",3,12,15]],
      [75,90,["kb_swing",2,12,20],["db_woodchop",2,10,12]]
    ]),
    F:make('Workout 6 · Full body & arms','B',[
      [120,150,["flat_db_pec_fly",3,10,15],["db_bent_over_row",3,8,12]],
      [120,150,["hammer_curl",3,10,15],["overhead_db_triceps_extension",3,10,15]],
      [75,90,["standing_rear_fly",3,12,15],["db_lateral_raise",3,12,15]],
      [75,90,["goblet_squat",2,8,12],["ab_rollout",2,10,25]]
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
  const whitelist={sets:new Set(["low_incline_db_press","incline_db_press_high","db_neutral_press","db_close_grip_press","flat_db_pec_fly","incline_db_fly","inverted_row_neutral","single_arm_db_row","db_bent_over_row","db_pullover","db_shrug","kb_high_pull","db_renegade_row","chest_supported_rear_fly","standing_rear_fly","db_overhead_press","seated_db_press","arnold_press","db_lateral_raise","seated_lateral_raise","db_front_raise","db_upright_row","kb_front_raise","standing_db_high_pull","db_push_press","db_floor_to_overhead","incline_db_curl","standing_db_curl","alternating_db_curl","hammer_curl","cross_body_hammer_curl","preacher_style_curl","zottman_curl","lying_db_triceps_extension","overhead_db_triceps_extension","db_kickback","bench_dip","goblet_squat","kb_sumo_squat","db_sumo_squat","reverse_lunge","forward_lunge","db_side_lunge","db_thruster","kb_single_leg_rdl","db_romanian_deadlift","single_leg_db_rdl","db_calf_raise","kb_swing","db_sumo_deadlift","db_clean","kb_russian_twist","kneeling_ab_rollout","dead_bug","bicycle_crunch","decline_sit_up","leg_raise","kb_halo","db_woodchop","db_russian_twist","kb_figure_eight","plank_shoulder_tap","burpee","star_jump","plank","side_plank"]),emom:new Set(["db_bent_over_row","db_shrug","standing_rear_fly","db_overhead_press","db_lateral_raise","db_front_raise","kb_front_raise","db_push_press","standing_db_curl","alternating_db_curl","hammer_curl","cross_body_hammer_curl","overhead_db_triceps_extension","goblet_squat","kb_sumo_squat","db_sumo_squat","reverse_lunge","db_thruster","db_calf_raise","kb_swing","kb_russian_twist","kneeling_ab_rollout","bicycle_crunch","leg_raise","kb_halo","db_russian_twist","kb_figure_eight","plank_shoulder_tap","burpee","star_jump"]),amrap:new Set(["db_bent_over_row","db_shrug","standing_rear_fly","db_overhead_press","db_lateral_raise","db_front_raise","kb_front_raise","db_push_press","standing_db_curl","alternating_db_curl","hammer_curl","cross_body_hammer_curl","overhead_db_triceps_extension","goblet_squat","kb_sumo_squat","db_sumo_squat","reverse_lunge","db_thruster","db_calf_raise","kb_swing","kb_russian_twist","kneeling_ab_rollout","bicycle_crunch","leg_raise","kb_halo","db_russian_twist","kb_figure_eight","plank_shoulder_tap","burpee","star_jump","inverted_row_neutral","db_renegade_row","db_kickback","forward_lunge","db_sumo_deadlift","db_woodchop"])};
  whitelist.emom.add("plank");whitelist.amrap.delete("db_woodchop");
  const candidates=(format,owned=[])=>lib.entries.filter(e=>whitelist[format]?.has(e.id)&&lib.compatible(e,owned));
  const repsFor=(e,format)=>{
    const id=e.id;
    if(e.unit==='seconds')return format==='emom'?12:30;
    if(format==='sets')return Math.max(1,Math.min(e.max||15,Math.max(e.min||8,10)));
    if(/burpee/.test(id))return format==='emom'?3:5;
    if(/thruster|push_press|clean_press|floor_to_overhead/.test(id))return format==='emom'?4:7;
    if(/rollout/.test(id))return format==='emom'?4:8;
    if(/swing/.test(id))return format==='emom'?8:12;
    if(/halo/.test(id))return format==='emom'?6:10;
    if(/star_jump|jumping_jack|high_knees|mountain_climbers/.test(id))return format==='emom'?8:15;
    if(/figure_eight|around_world|twist/.test(id))return format==='emom'?6:12;
    if(/deadlift|squat|lunge/.test(id))return format==='emom'?6:10;
    if(/row/.test(id))return format==='emom'?6:10;
    return format==='emom'?5:10;
  };
  const category=e=>/curl|extension|dip/.test(e.id)?'arms':/deadlift|rdl|swing/.test(e.id)?'hinge':/squat|lunge|burpee/.test(e.id)?'legs':/press|push_up/.test(e.id)?'press':/row|shrug/.test(e.id)?'pull':e.muscle==='Core'?'core':e.muscle;
  const benchAngle=e=>!e.equipment?.includes('bench')?null:/incline_db_press_high|seated_db_press|seated_lateral_raise|arnold_press/.test(e.id)?'upright':/incline|preacher_style|chest_supported/.test(e.id)?'incline':'flat';
  function select({format='sets',theme='pump',owned=[],used=[],previous=[],focus=[],coverage={},count=3}={}){
    const pool=candidates(format,owned).filter(e=>!used.includes(e.id));
    const avoid=new Set(previous), selected=[],patterns=new Set();
    for(let i=0;i<count;i++){
      let options=pool.filter(e=>!selected.some(x=>x.id===e.id));
      if(format==='sets'&&i%2===1){const angle=benchAngle(selected.at(-1));if(angle)options=options.filter(e=>!benchAngle(e)||benchAngle(e)===angle);}
      if(format==='emom')options=options.filter(e=>!selected.some(x=>x.unit==='seconds')||e.unit!=='seconds');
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