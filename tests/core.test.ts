
import test from "node:test"; import assert from "node:assert";
import {analyze,chartSvg,DEMO,refundDue} from "../src/core.ts";
test("demo count",()=>assert.equal(analyze(DEMO).count,DEMO.length));
test("cancelled full incl fees",()=>assert.equal(refundDue({label:"x",price:100,fees:20,status:"cancelled",refund_received:0,days_notice:1}),120));
test("partial refund remainder",()=>assert.equal(refundDue({label:"x",price:100,fees:20,status:"cancelled",refund_received:100,days_notice:1}),20));
test("postponed half option",()=>assert.equal(refundDue({label:"x",price:100,fees:20,status:"postponed",refund_received:0,days_notice:1}),60));
test("attended zero",()=>assert.equal(refundDue({label:"x",price:100,fees:20,status:"attended",refund_received:0,days_notice:0}),0));
test("high fees flagged",()=>assert.ok(analyze(DEMO).items.some(i=>i.notes.includes("high_fees"))));
test("empty rejected",()=>assert.throws(()=>analyze([])));
test("chart deterministic + palette",()=>{assert.equal(chartSvg(),chartSvg());assert.ok(chartSvg().includes("#e879f9"));});
test("score range",()=>{const s=analyze(DEMO).score;assert.ok(s>=0&&s<=100);});
