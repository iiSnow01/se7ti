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
 document.querySelector("#symptom-search")?.addEventListener("input",search);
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
