async function loadPrices(){
  const r=await fetch("https://api.porssisahko.net/v2/latest-prices.json",{cache:"no-store"});
  const j=await r.json();
  return j.prices.map(p=>({price:p.price,s:new Date(p.startDate).getTime(),e:new Date(p.endDate).getTime()})).sort((a,b)=>a.s-b.s);
}
function current(ps,now=Date.now()){return ps.find(p=>p.s<=now&&now<=p.e)}
function fmt(v){return (Math.round(v*10)/10).toFixed(1).replace(".",",")}
