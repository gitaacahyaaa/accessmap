export type V='Verified'|'Community Reported'|'Needs Review';
export type F='Available'|'Not Available'|'Unknown'|'Not Applicable';
export type S='Submitted'|'Under Review'|'Resolved'|'Rejected';
export interface Loc{id:string;name:string;address:string;pos:[number,number];status:V;updated:string;features:F[]}
export interface Report{id:string;title:string;location:string;category:string;description:string;date:string;status:S;reporter:string;images:string[];mine?:boolean}
export const featureNames=['Wheelchair entrance','Ramp','Elevator','Accessible parking','Tactile paving','Braille signage','High-contrast signage','Accessible toilet','Priority seating','Accessible service counter'];
export const groups:[string,number,number][]=[['Mobility',0,4],['Visual',4,7],['Facilities',7,10]];
export const categories=['Damaged pedestrian pathway','Missing accessibility ramp','Blocked tactile paving','Broken elevator','Inaccessible toilet','Other concern'];
export const statuses:S[]=['Submitted','Under Review','Resolved','Rejected'];
export const vs:V[]=['Verified','Community Reported','Needs Review'];
const code:Record<string,F>={a:'Available',n:'Not Available',u:'Unknown',x:'Not Applicable'};
// Real places; coordinates are approximate. ALL accessibility values and statuses are simulated demo data.
const L=(id:string,name:string,address:string,lat:number,lng:number,status:V,f:string):Loc=>({id,name,address,pos:[lat,lng],status,updated:'2026-12-25',features:[...f].map(c=>code[c])});
export const seedLocs:Loc[]=[
L('d1','Bali Provincial Library','Jl. Tukad Batang Hari, Denpasar, Bali',-8.68563,115.22978,'Community Reported','aaxauuaaua'),
L('d2','Puputan Margarana Field','Renon, Denpasar, Bali',-8.67016,115.23396,'Needs Review','auxuanunux'),
L('d3','Udayana University, Sudirman Campus','Sudirman, Denpasar, Bali',-8.67323,115.21910,'Community Reported','aanunnuuau'),
L('d4','Denpasar Public Service Mall','Jl. Majapahit No.1, Denpasar, Bali',-8.63590,115.21171,'Needs Review','aaaaunaaaa'),
L('d5','Dharma Negara Alaya Creative Hub','Jl. Mulawarman, Denpasar, Bali',-8.63697,115.21229,'Community Reported','aauauuuauu'),
L('d6','Bali Museum','Jl. Mayor Wisnu No.1, Denpasar, Bali',-8.65757,115.21859,'Needs Review','nuxuuuunux')];
const R=(id:string,category:string,location:string,date:string,status:S):Report=>({id,title:'[Demo] '+category,category,location,date,status,reporter:'Demo volunteer',description:'DEMO DATA: a simulated report. It does not describe a real observation at this place.',images:[]});
export const seedReports:Report[]=[R('r1',categories[2],seedLocs[1].name,'2026-12-18','Submitted'),R('r2',categories[3],seedLocs[2].name,'2026-11-30','Under Review'),R('r3',categories[0],seedLocs[4].name,'2026-10-12','Resolved')];
