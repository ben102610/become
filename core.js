/* Pure domain logic shared by the app and automated Node tests. */
(function(root){
  function scoreForSnapshot(snapshot){
    const areas=(snapshot?.areas||[]).map(area=>{
      const total=(area.tasks||[]).reduce((sum,task)=>sum+Number(task.points||0),0);
      const done=(area.tasks||[]).reduce((sum,task)=>sum+(task.done?Number(task.points||0):0),0);
      return {...area,total,done,score:total>0?done/total*100:null};
    });
    const included=areas.filter(area=>area.includeInMain&&area.score!==null);
    return {areas,planned:areas.reduce((sum,area)=>sum+area.total,0),earned:areas.reduce((sum,area)=>sum+area.done,0),includedCount:included.length,main:included.length?included.reduce((sum,area)=>sum+area.score,0)/included.length:null};
  }
  function dateKey(date){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`}
  function weekdayIndex(key){const [y,m,d]=key.split('-').map(Number);return (new Date(y,m-1,d,12).getDay()+6)%7}
  function mondayOf(date){const d=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12);d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
  root.BecomeCore={scoreForSnapshot,dateKey,weekdayIndex,mondayOf};
})(typeof window!=='undefined'?window:globalThis);
