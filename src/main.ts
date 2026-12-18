
import {readFileSync,writeFileSync} from "node:fs";
import {analyze,chartSvg,DEMO,type Result} from "./core.ts";
import {serve} from "./servidor.ts";
const TITLES:Record<string,string>={"en":"ARA 1585 — Event Ticket Rights (demo, 2026-12-18)","pt":"ARA 1585 — Event Ticket Rights (demonstração, 2026-12-18)","es":"ARA 1585 — Event Ticket Rights (demostración, 2026-12-18)"};
function show(res:Result,lang="en"){ console.log(TITLES[lang]||TITLES.en);
 for(const i of res.items) console.log("- "+i.label.padEnd(28)+" "+i.amount.toFixed(2).padStart(10)+"  stake "+i.value.toFixed(2).padStart(9)+"  "+i.status+"  "+i.notes.join(","));
 console.log(res.count+" items · total "+res.total.toFixed(2)+" · stake "+res.stake.toFixed(2)+" · score "+res.score+"%");
 console.log("Educational planning only — not legal advice."); }
const args=process.argv.slice(2); const cmd=args[0]||"demo";
const li=args.indexOf("--lang"); const lang=li>=0?args[li+1]:"en";
if(cmd==="--version"||cmd==="version") console.log("ara1585 1.0.0");
else if(cmd==="demo") show(analyze(DEMO),lang);
else if(cmd==="track"){ if(!args[1]){console.error("usage: ara1585 track exemplo/tickets.json");process.exit(2);}
 show(analyze(JSON.parse(readFileSync(args[1],"utf8")).tickets),lang); }
else if(cmd==="grafico"){ const out=args[1]; if(out){writeFileSync(out,chartSvg());console.log("wrote",out);} else process.stdout.write(chartSvg()); }
else if(cmd==="serve") serve();
else { console.error("unknown command",cmd); process.exit(2); }
