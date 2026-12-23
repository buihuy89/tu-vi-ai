// Đổi âm sang dương: đi một vòng dương -> âm -> dương cho mọi ngày 1900-2026, cả hai lịch.
const {lunar,solarFromLunar,leapMonthOf}=require('./load.js');
let n=0,bad=0;
for(const tz of[7,8])for(let t=Date.UTC(1900,1,1);t<Date.UTC(2027,0,1);t+=3*864e5){const l=lunar(t,tz),s=solarFromLunar(l.day,l.month,l.year,l.leap,tz);n++;
  if(s!==new Date(t).toISOString().slice(0,10)||(l.leap&&leapMonthOf(l.year,tz)!==l.month))bad++}
const eq=(a,b)=>{n++;if(a!==b){bad++;console.log('LỆCH',a,b)}};
eq(solarFromLunar(2,12,1910,false,7),'1911-01-01');eq(solarFromLunar(1,1,2023,false,7),'2023-01-22');
eq(leapMonthOf(2023,7),2);eq(solarFromLunar(1,2,2023,true,7),'2023-03-22');eq(solarFromLunar(1,3,2023,true,7),null);
console.log('kiểm',n,'lệch',bad);
