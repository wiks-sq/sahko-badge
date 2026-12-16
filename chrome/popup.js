const browser=chrome;
(async()=>{
  const ps=await loadPrices(), c=current(ps), now=Date.now();
  document.getElementById("now").textContent=c?fmt(c.price):"–";
  // hourly averages for upcoming 24h
  const hrs=[];const start=new Date(now);start.setMinutes(0,0,0);
  for(let t=start.getTime();t<start.getTime()+24*3600e3;t+=3600e3){
    const q=ps.filter(p=>p.s>=t&&p.s<t+3600e3);
    if(q.length)hrs.push({t,v:q.reduce((a,b)=>a+b.price,0)/q.length});
  }
  const max=Math.max(...hrs.map(h=>Math.max(h.v,0)),1), min=Math.min(...hrs.map(h=>h.v));
  const ch=document.getElementById("chart");
  hrs.forEach((h,i)=>{const e=document.createElement("i");e.style.height=Math.max(2,Math.max(h.v,0)/max*70)+"px";
    if(i===0)e.className="cur";else if(h.v<=min+0.01)e.className="low";
    e.title=new Date(h.t).getHours()+":00 – "+fmt(h.v)+" c/kWh";ch.appendChild(e)});
  const s=[...hrs].sort((a,b)=>a.v-b.v).slice(0,3).sort((a,b)=>a.t-b.t);
  const best=document.getElementById("best");
  best.textContent="Halvimmat tunnit seuraavan 24 h aikana: ";
  s.forEach((h,i)=>{const b=document.createElement("b");b.textContent=new Date(h.t).getHours()+":00 ("+fmt(h.v)+")";best.append(b,i<s.length-1?", ":"")});
})();
