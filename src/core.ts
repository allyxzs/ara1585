
export interface Ticket{label:string;price:number;fees:number;status:string;refund_received:number;days_notice:number}
export interface Item{label:string;amount:number;value:number;status:string;notes:string[]}
export interface Result{count:number;total:number;stake:number;score:number;items:Item[]}
const r2=(v:number)=>Math.round(v*100)/100;
export function refundDue(t:Ticket):number{
  const paid=t.price+t.fees;
  if(t.status==="cancelled") return Math.max(0,paid-t.refund_received);
  if(t.status==="postponed") return Math.max(0,paid*0.5-t.refund_received);
  if(t.status==="changed") return Math.max(0,t.fees-t.refund_received);
  return 0;}
export function analyze(tickets:Ticket[]):Result{
  if(!Array.isArray(tickets)||tickets.length===0) throw new Error("tickets must be a non-empty list");
  let total=0,stake=0,settled=0; const items:Item[]=[];
  for(const t of tickets){
    const paid=r2(t.price+t.fees); const due=r2(refundDue(t)); const notes:string[]=[];
    if(t.status==="cancelled"&&t.fees>0) notes.push("fees_due","keep_proof");
    if(t.refund_received>0&&due>0) notes.push("partial_refund");
    if(t.status==="postponed") notes.push("postponed_option");
    if(t.price>0&&t.fees>0.2*t.price) notes.push("high_fees");
    const status=due>0?"claim":(t.status==="attended"||t.refund_received>=paid?"settled":"watch");
    if(status==="settled") settled++;
    total+=paid; stake+=due;
    items.push({label:t.label,amount:paid,value:due,status,notes});}
  return {count:items.length,total:r2(total),stake:r2(stake),score:r2(100*settled/items.length),items};}
export const DEMO:Ticket[]=[{"label": "Rock festival \u00b7 GA", "price": 320, "fees": 48, "status": "cancelled", "refund_received": 320, "days_notice": 14}, {"label": "Theatre play \u00b7 stalls", "price": 180, "fees": 18, "status": "postponed", "refund_received": 0, "days_notice": 7}, {"label": "Football derby", "price": 140, "fees": 35, "status": "cancelled", "refund_received": 0, "days_notice": 2}, {"label": "Jazz night", "price": 90, "fees": 9, "status": "attended", "refund_received": 0, "days_notice": 0}, {"label": "Comedy show", "price": 110, "fees": 22, "status": "changed", "refund_received": 0, "days_notice": 3}, {"label": "Classical concert", "price": 210, "fees": 21, "status": "cancelled", "refund_received": 231, "days_notice": 21}];
export function chartSvg():string{return bars(analyze(DEMO));}
export function bars(res:Result):string{
  const max=Math.max(1,...res.items.map(i=>i.value));
  const rows=res.items.map((it,i)=>{const w=Math.round(520*it.value/max);
    return `<text x="20" y="${70+i*44}" fill="#e2e8f0" font-size="15">${it.label}</text><rect x="300" y="${52+i*44}" width="${w}" height="24" rx="7" fill="#e879f9"/><text x="${312+w}" y="${70+i*44}" fill="#e2e8f0" font-size="15">${it.value.toFixed(2)}</text>`;}).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="${90+res.items.length*44}" viewBox="0 0 980 ${90+res.items.length*44}"><rect width="100%" height="100%" fill="#0b1120"/><text x="20" y="36" fill="#f1f5f9" font-size="22" font-family="sans-serif">ARA 1585 — Event Ticket Rights</text>${rows}</svg>\n`;}
