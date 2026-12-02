"use strict";
const normalizeText = value => value.normalize("NFD").replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").toLowerCase().trim();
let lang;
function render(){
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n,lang));
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder,lang);el.setAttribute("aria-label",el.placeholder);});
 document.querySelector(".nav-links").setAttribute("aria-label",t("navHome",lang)+" / "+t("navSymptoms",lang));
 const hotlines=document.querySelector("#hotlines");
 if(hotlines){hotlines.replaceChildren();for(const [key,num] of [["hotlineSamu","141"],["hotlineFire","15"],["hotlinePolice","19"]]){const a=document.createElement("a");a.className="hotline";a.href="tel:"+num;a.textContent=t(key,lang)+" · "+num;hotlines.append(a);}}
 search();
}
function search(){
 const list=document.querySelector("#symptoms-list");if(!list)return;
 const query=normalizeText(document.querySelector("#symptom-search").value);
 const matches=Se7tiCatalog.filter(s=>normalizeText(Object.values(s.title).join(" ")).includes(query));
 list.replaceChildren();
 for(const s of matches){const card=document.createElement("article");card.className="card symptom-card";const title=document.createElement("h2");title.textContent=s.title[lang];card.append(title);const a=document.createElement("a");a.href="orientation.html";a.textContent=t("consult",lang);card.append(a);list.append(card);}
 document.querySelector("#search-status").textContent=matches.length?t("results",lang)+": "+matches.length+" / "+Se7tiCatalog.length:t("noResults",lang);
}
document.addEventListener("DOMContentLoaded",()=>{
 lang=detectLanguage();setLanguage(lang);
 const select=document.querySelector("#language-select");select.value=lang;select.addEventListener("change",()=>{lang=select.value;setLanguage(lang);render();});
 const page=location.pathname.split("/").pop()||"index.html";document.querySelectorAll(".nav-links a").forEach(a=>{if(a.getAttribute("href")===page)a.setAttribute("aria-current","page");});
 const symptomInput=document.querySelector("#symptom-search");
 if(symptomInput){try{if(location.hash.startsWith("#topic=")){const id=decodeURIComponent(location.hash.slice(7));const item=Se7tiCatalog.find(s=>s.id===id);if(item)symptomInput.value=item.title[lang];}}catch{}symptomInput.addEventListener("input",search);}

 render();
});

/* Progressive enhancement: content never depends on motion or JavaScript to stay visible. */
document.addEventListener("DOMContentLoaded",()=>{
 if(!document.body.classList.contains("story-home")||!window.IntersectionObserver||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const observer=new IntersectionObserver(entries=>{
   for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("is-in-view");observer.unobserve(entry.target);}}
 },{threshold:0.15});
 document.querySelectorAll(".story-motion").forEach(el=>observer.observe(el));
});

const portalSections=[
 ["symptomes.html","navSymptoms","symptôme a3rad أعراض"],
 ["orientation.html","consult","médecin consultation tbib طبيب"],
 ["premiers-gestes.html","navFirstAid","secours الإسعافات is3afat"],
 ["urgences.html","navUrgences","urgence طوارئ secours"],
 ["faq.html","navFaq","question أسئلة"],
 ["sources.html","sources","privacy confidentialité مصادر"],
 ["#professionnels","portalDoctor","médecin doctor طبيب tbib"],
 ["#professionnels","portalPharmacy","pharmacie pharmacy صيدلية"],
 ["#professionnels","portalHospital","hôpital hospital مستشفى sbitar"],
 ["#professionnels","portalDuty","garde صيدليات الحراسة"]
];
function updatePortal(){
 const input=document.querySelector("#portal-search"), list=document.querySelector("#portal-results"),status=document.querySelector("#portal-status");
 if(!input||!list||!status)return;
 const q=normalizeText(input.value);list.replaceChildren();list.hidden=!q;status.textContent="";
 if(!q)return;
 const results=[];
 for(const item of Se7tiCatalog){if(normalizeText(Object.values(item.title).join(" ")).includes(q))results.push({label:item.title[lang],href:"symptomes.html#topic="+encodeURIComponent(item.id),type:"portalTopic"});}
 for(const [href,key,alias] of portalSections){const strings=Se7tiI18n.strings[key];if(normalizeText(Object.values(strings).join(" ")+" "+alias).includes(q))results.push({label:t(key,lang),href,type:"portalSection"});}
 status.textContent=results.length?t("results",lang)+": "+results.length:t("portalNoMatch",lang);
 for(const r of results){const a=document.createElement("a");a.className="portal-result";a.href=r.href;const strong=document.createElement("strong"),small=document.createElement("small");strong.textContent=r.label;small.textContent=t(r.type,lang);a.append(strong,small);list.append(a);}
 const all=document.createElement("a");all.href="symptomes.html";all.className="portal-result";all.textContent=t("portalBrowse",lang);list.append(all);
}
document.addEventListener("DOMContentLoaded",()=>{
 const input=document.querySelector("#portal-search");
 if(!input)return;
 input.addEventListener("input",updatePortal);
 document.querySelector("#portal-clear").addEventListener("click",()=>{input.value="";updatePortal();input.focus();});
 document.querySelector("#language-select").addEventListener("change",updatePortal);
 const city=document.querySelector("#portal-city");
 function mapLinks(){const value=city.value.trim().slice(0,60);document.querySelectorAll("[data-map-query]").forEach(a=>{a.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(a.dataset.mapQuery+" "+value+" Maroc");});}
 city.addEventListener("input",mapLinks);
});
