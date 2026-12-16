importScripts("common.js");
const browser=chrome;
// common.js is loaded before this file (see manifest background.scripts)
async function update(){
  try{
    const ps=await loadPrices(), c=current(ps);
    if(!c) return;
    const a=browser.action;
    a.setBadgeText({text:fmt(c.price)});
    a.setBadgeBackgroundColor({color:c.price<5?"#1a7f37":c.price<12?"#9a6700":"#c62828"});
    
    a.setTitle({title:"Pörssisähkö nyt: "+fmt(c.price)+" c/kWh (sis. alv)"});
  }catch(e){}
}
browser.runtime.onInstalled.addListener(()=>{browser.alarms.create("upd",{periodInMinutes:5});update()});
browser.runtime.onStartup.addListener(()=>{browser.alarms.create("upd",{periodInMinutes:5});update()});
browser.alarms.onAlarm.addListener(update);
update();
