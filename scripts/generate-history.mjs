import {readFileSync,writeFileSync,renameSync,mkdirSync} from "node:fs";
import {dirname,resolve} from "node:path";
import {fileURLToPath} from "node:url";
function parse(md) {
  const lines=md.replace(/\r\n/g,"\n").trim().split("\n");
  if(lines.shift()!=="# JSONOTE — Integrated development history")throw Error("Invalid title");
  const sections=[], ids=new Set(), evidence=new Set(), locales=["ko","en","ja"];
  let i=0;
  function skip(){while(lines[i]==="")i++}
  function safe(s){if(!s||/[<>]/.test(s)||/!\[|\]\(|`/.test(s))throw Error("Unsupported or unsafe Markdown");return s}
  skip();
  while(i<lines.length){
    const m=/^## (S\d{2})$/.exec(lines[i++]);if(!m||ids.has(m[1]))throw Error("Invalid section ID");
    ids.add(m[1]);const refs=[];
    while(lines[i]?.startsWith("- ")){
      const r=/^- \[(E\d{2})\]\((https:\/\/github\.com\/hslcrb\/jsonote\/(?:commit\/[a-f0-9]{40}|blob\/[a-f0-9]{40}\/[A-Za-z0-9_./-]+))\)$/.exec(lines[i++]);
      if(!r||evidence.has(r[1])||r[2].split("/").includes(".."))throw Error("Invalid evidence");
      evidence.add(r[1]);refs.push({id:r[1],url:r[2]});
    }
    if(!refs.length)throw Error("Missing evidence");
    skip();const translations={};
    for(const locale of locales){
      if(lines[i++]!=="### "+locale)throw Error("Missing or out-of-order locale: "+locale);
      const title=lines[i++];if(!title?.startsWith("#### "))throw Error("Missing heading");
      const paragraphs=[];
      while(i<lines.length&&!lines[i].startsWith("##")){if(lines[i]!=="")paragraphs.push(safe(lines[i]));i++}
      if(!paragraphs.length)throw Error("Missing prose");
      const seen=[...new Set((paragraphs.join(" ").match(/\[E\d{2}\]/g)||[]).map(x=>x.slice(1,-1)))].sort();
      if(seen.join(",")!==refs.map(x=>x.id).sort().join(","))throw Error("Evidence mismatch: "+locale);
      translations[locale]={title:safe(title.slice(5)),paragraphs};
    }
    const numbers=s=>[...s.matchAll(/\d+(?:[.-]\d+)*/g)].map(m=>m[0]).sort().join(",");
    if(numbers(translations.ko.paragraphs.join(" "))!==numbers(translations.en.paragraphs.join(" "))||numbers(translations.ko.paragraphs.join(" "))!==numbers(translations.ja.paragraphs.join(" ")))throw Error("Numeric parity mismatch: "+m[1]);
    sections.push({id:m[1],refs,translations});skip();
  }
  if(!sections.length)throw Error("Empty history");
  return sections;
}
function render(sections){
  return `// Generated from docs/development/integrated-history.md. Do not edit.\nconst sections = ${JSON.stringify(sections,null,2)} as const;\nconst languages = [{code:"ko",label:"한국어"},{code:"en",label:"English"},{code:"ja",label:"日本語"}] as const;\n\nexport default function HistoryPage() {\n  return <main style={{height:"100dvh",overflowY:"auto",padding:"clamp(1rem, 4vw, 3rem)",background:"var(--bg-primary)",color:"var(--text-primary)",fontFamily:"var(--font-family-primary)",lineHeight:1.8,overflowWrap:"anywhere"}}>\n    <div style={{maxWidth:800,margin:"0 auto"}}>\n      <h1 lang="en" style={{fontSize:"clamp(1.5rem, 4vw, 2.25rem)"}}>JSONOTE — Integrated development history</h1>\n      <nav aria-label="Language" style={{display:"flex",flexWrap:"wrap",gap:"1rem",marginBlock:"1rem"}}>{languages.map(({code,label})=><a key={code} href={"#"+code} lang={code} hrefLang={code}>{label}</a>)}</nav>\n      {languages.map(({code,label})=><article key={code} id={code} lang={code} style={{marginBlock:"2rem"}}>\n        <h2 style={{fontSize:"1.4rem",marginBlock:"1rem"}}>{label}</h2>\n        {sections.map(section=><section key={section.id} className="glass-card" style={{padding:"clamp(1rem, 3vw, 1.5rem)",marginBlock:"1rem"}}>\n          <h3 style={{fontSize:"1.1rem",marginBottom:".7rem"}}>{section.translations[code].title}</h3>\n          {section.translations[code].paragraphs.map((p,i)=><p key={i} style={{marginBlock:".5rem"}}>{p}</p>)}\n          <ul style={{display:"flex",flexWrap:"wrap",gap:"1rem",listStyle:"none",marginTop:".75rem"}}>{section.refs.map(ref=><li key={ref.id}><a href={ref.url}>{ref.id}</a></li>)}</ul>\n        </section>)}\n      </article>)}\n      <a href="/" aria-label="JSONOTE home">JSONOTE ↗</a>\n    </div>\n  </main>;\n}\n`;
}
export {parse,render};
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const source=new URL("../docs/development/integrated-history.md",import.meta.url);
  const target=new URL("../src/app/history/page.tsx",import.meta.url);
  const result=render(parse(readFileSync(source,"utf8")));
  if(process.argv.includes("--check")){if(readFileSync(target,"utf8")!==result)throw Error("Stale generated history");}
  else {mkdirSync(dirname(fileURLToPath(target)),{recursive:true});const tmp=new URL("./page.tsx.tmp",target);writeFileSync(tmp,result,"utf8");renameSync(tmp,target);}
  console.log("history: "+(process.argv.includes("--check")?"checked":"generated"));
}
