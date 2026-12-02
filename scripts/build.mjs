import {mkdir,rm,copyFile,readFile,access} from "node:fs/promises";
import {dirname,resolve} from "node:path";
import {execFileSync} from "node:child_process";
const files=["index.html","symptomes.html","orientation.html","premiers-gestes.html","urgences.html","faq.html","sources.html","404.html","css/style.css","js/catalog.js","js/i18n.js","js/main.js","favicon.svg","robots.txt"];
await rm("dist",{recursive:true,force:true});
for(const file of files){await mkdir(dirname("dist/"+file),{recursive:true});await copyFile(file,"dist/"+file);if(file.endsWith(".js"))execFileSync(process.execPath,["--check",file],{stdio:"inherit"});}
for(const file of files.filter(f=>f.endsWith(".html"))){const html=await readFile("dist/"+file,"utf8");for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){if(/^(https?:|tel:|#)/.test(link))continue;await access(resolve("dist",link.replace(/^\//,"")));}if(!html.includes("tel:141")||!html.includes("tel:15"))throw Error("Missing emergency contacts: "+file);}
console.log("Static build: "+files.length+" files, syntax and internal links checked.");
