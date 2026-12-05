import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync,mkdtempSync,mkdirSync,copyFileSync,readdirSync,rmSync} from "node:fs";
import {execFile} from "node:child_process";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {promisify} from "node:util";
import {parse,render} from "./generate-history.mjs";
const md=readFileSync(new URL("../docs/development/integrated-history.md",import.meta.url),"utf8");
test("all locales and evidence",()=>{const s=parse(md);assert.equal(s.length,6);assert.equal(s.flatMap(x=>x.refs).length,15);assert.match(render(s),/lang=\{code\}/);});
test("a Korean edit changes only its content",()=>{const s=parse(md),t=parse(md.replace("파일을 중심으로 한 노트 모델","파일 중심 노트 모델"));assert.notEqual(render(s),render(t));assert.deepEqual(s[0].translations.en,t[0].translations.en);assert.deepEqual(s[0].translations.ja,t[0].translations.ja);});
test("missing locale rejected",()=>assert.throws(()=>parse(md.replace("### ja","### xx"))));
test("unsafe markup rejected",()=>assert.throws(()=>parse(md.replace("README는","<script>README는"))));
test("unsafe evidence URL rejected",()=>assert.throws(()=>parse(md.replace("https://github.com/hslcrb/jsonote/","javascript:"))));
test("missing evidence reference rejected",()=>assert.throws(()=>parse(md.replace("제시한다 [E01]","제시한다"))));
test("numeric parity enforced",()=>assert.throws(()=>parse(md.replace("up to 3 times","up to 4 times"))));
test("middle-dot title and shared layout classes",()=>{
  const page=render(parse(md));
  assert.match(page,/JSONOTE · Integrated development history/);
  assert.doesNotMatch(md+page,/\u2014/u);
  assert.doesNotMatch(page,/style=\{\{/);
  assert.match(page,/className="history-container"/);
  assert.match(page,/className="glass-card history-section"/);
});
test("parallel generators write identical output without temporary file collisions",async()=>{
  const root=mkdtempSync(join(tmpdir(),"jsonote-history-"));
  try {
    mkdirSync(join(root,"scripts"));
    mkdirSync(join(root,"docs/development"),{recursive:true});
    copyFileSync(new URL("./generate-history.mjs",import.meta.url),join(root,"scripts/generate-history.mjs"));
    copyFileSync(new URL("../docs/development/integrated-history.md",import.meta.url),join(root,"docs/development/integrated-history.md"));
    const run=promisify(execFile);
    const results=await Promise.allSettled(Array.from({length:12},()=>run(process.execPath,[join(root,"scripts/generate-history.mjs")])));
    for(const result of results)if(result.status==="rejected")throw result.reason;
    const output=join(root,"src/app/history");
    assert.equal(readFileSync(join(output,"page.tsx"),"utf8"),render(parse(md)));
    assert.deepEqual(readdirSync(output),["page.tsx"]);
    await run(process.execPath,[join(root,"scripts/generate-history.mjs"),"--check"]);
  } finally {rmSync(root,{recursive:true,force:true});}
});
