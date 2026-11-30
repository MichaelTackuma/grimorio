/* Copia este archivo como src/personal.js (ignorado por git) y ejecuta python3 build.py.
   Precarga tus datos en tu propia copia de Grimorio. Sube "v" si cambias algo para que se aplique. */
const PERSONAL={v:1,name:'Tu nombre',
 projects:[{name:'Mi certificación',cat:'estudio',color:'#60a5fa',goalH:60}],
 plan:{name:'Mi bloque de 12 semanas',start:'2026-01-05',weeks:12,
  phases:[{from:1,to:4,name:'Base',note:'Rutina tal cual.'},{from:5,to:8,name:'Volumen',note:'+1 serie en press y jalón.',plus:['press','jalón']},{from:9,to:9,name:'Descarga',note:'Mitad de series.',mult:.5},{from:10,to:12,name:'Empuje final',note:'Supera tus marcas.'}],
  days:{3:'Descanso activo.',0:'Descanso total.'}},
 /* ejercicio: [nombre, series, rango de reps, descanso en segundos, clave técnica] */
 routines:[{name:'Torso',wd:[1,4],ex:[['Press banca',3,'8-12',150,'Escápulas juntas'],['Jalón al pecho',3,'8-12',150,'Codos hacia los bolsillos']]}]};
