import {readFileSync,writeFileSync,renameSync,mkdirSync,rmSync} from "node:fs";
import {dirname,resolve} from "node:path";
import {fileURLToPath} from "node:url";
function parse(md) {
  const lines=md.replace(/\r\n/g,"\n").trim().split("\n");
  if(lines.shift()!=="# JSONOTE · Integrated development history")throw Error("Invalid title");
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
  return `// Generated from docs/development/integrated-history.md. Do not edit.\nconst sections = ${JSON.stringify(sections,null,2)} as const;\nconst languages = [{code:"ko",label:"한국어"},{code:"en",label:"English"},{code:"ja",label:"日本語"}] as const;\n\nexport default function HistoryPage() {\n  return <main className="history-page">\n    <div className="history-container">\n      <h1 lang="en" className="history-title">JSONOTE · Integrated development history</h1>\n      <nav aria-label="Language" className="history-nav">{languages.map(({code,label})=><a key={code} href={"#"+code} lang={code} hrefLang={code}>{label}</a>)}</nav>\n      {languages.map(({code,label})=><article key={code} id={code} lang={code} className="history-language">\n        <h2 className="history-language-title">{label}</h2>\n        {sections.map(section=><section key={section.id} className="glass-card history-section">\n          <h3 className="history-section-title">{section.translations[code].title}</h3>\n          {section.translations[code].paragraphs.map((p,i)=><p key={i} className="history-paragraph">{p}</p>)}\n          <ul className="history-evidence">{section.refs.map(ref=><li key={ref.id}><a href={ref.url}>{ref.id}</a></li>)}</ul>\n        </section>)}\n      </article>)}\n      <a href="/" aria-label="JSONOTE home">JSONOTE ↗</a>\n    </div>\n  </main>;\n}\n`;
}
export {parse,render};
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const source=new URL("../docs/development/integrated-history.md",import.meta.url);
  const target=new URL("../src/app/history/page.tsx",import.meta.url);
  const result=render(parse(readFileSync(source,"utf8")));
  if(process.argv.includes("--check")){if(readFileSync(target,"utf8")!==result)throw Error("Stale generated history");}
  else {mkdirSync(dirname(fileURLToPath(target)),{recursive:true});const tmp=new URL("./page.tsx."+process.pid+".tmp",target);try{writeFileSync(tmp,result,"utf8");renameSync(tmp,target);}finally{rmSync(tmp,{force:true});}}
  console.log("history: "+(process.argv.includes("--check")?"checked":"generated"));
}
