
import test from "node:test"; import assert from "node:assert";
import {readFileSync} from "node:fs";
import {PAGE} from "../src/pagina.ts";
import {makeServer} from "../src/servidor.ts";
test("selector + storage",()=>{for(const s of ['data-lang="en"','data-lang="pt"','data-lang="es"',"localStorage","ara1585-lang","not legal advice"]) assert.ok(PAGE.includes(s),s);});
test("three dictionaries same keys",()=>{for(const k of ["subtitle","disclaimer","analyze","total","stake"]) assert.equal(PAGE.split('"'+k+'":').length-1,3,k);});
test("readmes link each other",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){const t=readFileSync(f,"utf8");
 for(const o of ["README.md","README.pt-BR.md","README.es.md"]) assert.ok(t.includes(o),f+" "+o);}});
test("health endpoint",async()=>{const srv=makeServer(); await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
 const port=(srv.address() as any).port; const j=await (await fetch("http://127.0.0.1:"+port+"/api/health")).json();
 assert.equal(j.agente,"ara1585"); assert.equal(j.porta,15850); srv.close();});
