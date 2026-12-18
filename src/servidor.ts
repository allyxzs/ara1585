
import {createServer} from "node:http";
import {analyze,DEMO} from "./core.ts";
import {PAGE} from "./pagina.ts";
export const PORT=15850;
export function makeServer(){
 return createServer((req,res)=>{
  const send=(code:number,body:string,ct="application/json")=>{res.writeHead(code,{"Content-Type":ct});res.end(body);};
  if(req.url==="/"&&req.method==="GET") return send(200,PAGE,"text/html; charset=utf-8");
  if(req.url==="/api/health") return send(200,JSON.stringify({ok:true,agente:"ara1585",porta:PORT}));
  if(req.url==="/api/demo") return send(200,JSON.stringify(analyze(DEMO)));
  if(req.url==="/api/track"&&req.method==="POST"){
    let data=""; req.on("data",c=>data+=c); req.on("end",()=>{
      try{ send(200,JSON.stringify(analyze(JSON.parse(data).tickets))); }
      catch(e){ send(400,JSON.stringify({error:String(e)})); } }); return; }
  send(404,JSON.stringify({error:"not found"})); }); }
export function serve(){ makeServer().listen(PORT,"127.0.0.1",()=>console.log("ARA 1585 at http://127.0.0.1:"+PORT)); }
