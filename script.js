/* WattWise professional edition
   Transparent appliance-based daily estimate. No data leaves the browser.
   1 unit = 1 kWh. Power ratings are illustrative averages. */
const $=id=>document.getElementById(id);
const val=id=>Math.max(0,Number($(id).value)||0);
const fmt=n=>Math.round(n).toLocaleString('en-IN');
const kwh=(watts,hours,count=1)=>watts*hours*count/1000;
function calculate(){
 const parts=[
  {name:'AC',value:kwh(1500,val('acHours'),val('acCount')),cls:'acfill'},
  {name:'Fans',value:kwh(75,val('fanHours'),val('fanCount')),cls:'fanfill'},
  {name:'Lights',value:kwh(10,val('lightHours'),val('lightCount')),cls:'lightfill'},
  {name:'Refrigerator',value:val('fridgeUse')*val('fridgeCount'),cls:'fridgefill'},
  {name:'TV / computer',value:kwh(120,val('screenHours'),val('screenCount')),cls:'screenfill'},
  {name:'Other',value:val('otherKwh'),cls:'otherfill'}
 ];
 const daily=parts.reduce((sum,p)=>sum+p.value,0);
 const monthly=daily*30;
 const rate=val('rate');
 const dailyCost=daily*rate;
 const monthCost=monthly*rate;
 const savings=monthCost*.10;
 $('dailyMetric').innerHTML=`${daily.toFixed(2)} <small>kWh</small>`;
 $('monthMetric').innerHTML=`${monthly.toFixed(1)} <small>kWh</small>`;
 $('billMetric').textContent=`₹${fmt(monthCost)}`;
 $('saveMetric').textContent=`₹${fmt(savings)}`;
 $('dailyTotal').innerHTML=`${daily.toFixed(2)} <small>kWh</small>`;
 $('perPerson').textContent=`${(daily/Math.max(1,val('people'))).toFixed(2)} kWh per person / day`;
 $('monthlyKwh').textContent=`${monthly.toFixed(1)} kWh`;
 $('monthlyBill').textContent=`₹${fmt(monthCost)}`;
 let level=daily<5?'LOW':daily<12?'MODERATE':'HIGH';
 $('level').textContent=level;
 const max=Math.max(...parts.map(p=>p.value),.01);
 $('breakdown').innerHTML=parts.map(p=>`<div class="break-row"><span>${p.name}</span><div class="track"><div class="fill ${p.cls}" style="width:${p.value/max*100}%"></div></div><strong>${p.value.toFixed(2)}</strong></div>`).join('');
 const biggest=parts.reduce((a,b)=>a.value>b.value?a:b);
 let tipTitle,tipText;
 if(biggest.name==='AC'&&biggest.value>0){tipTitle='Reduce AC energy';tipText='AC is your largest estimated load. Try raising the setting by 1°C, using a fan, and keeping doors/windows closed.'}
 else if(biggest.name==='Fans'){tipTitle='Fan usage is your biggest load';tipText='A fan typically uses much less power than an AC. Turn fans off in empty rooms and clean blades regularly.'}
 else if(biggest.name==='Lights'){tipTitle='Lighting can be optimized';tipText='Use daylight when possible, switch off empty rooms, and choose LED bulbs for lower energy use.'}
 else if(biggest.name==='TV / computer'){tipTitle='Manage screen time and standby';tipText='Turn screens off when not being used and enable energy-saving settings. Unplug chargers that are idle.'}
 else {tipTitle='Review your appliance routine';tipText='Your estimate is spread across several appliances. Check the biggest categories above and reduce idle usage where practical.'}
 $('tipTitle').textContent=tipTitle;$('tipText').textContent=tipText;
}
$('calculate').addEventListener('click',calculate);
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',calculate));
calculate();
