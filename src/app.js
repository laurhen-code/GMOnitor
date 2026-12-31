const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const link=k=>`<a href="${esc(SOURCES[k][1])}" target="_blank" rel="noopener">${esc(SOURCES[k][0])}</a>`;
const srcList=keys=>`<ul class="srcs">${keys.map(k=>`<li>${link(k)} <span class="muted">(${esc(SOURCES[k][2])})</span></li>`).join("")}</ul>`;
const TRAITS={IR:"Insect resistance",HT:"Herbicide tolerance",Q:"Modified nutrition or product quality",DT:"Drought tolerance",P:"Pollination control",DR:"Disease resistance"};
const TRAIT_INFO={
 IR:["Produces a protein toxic to certain insect pests.","Fewer losses and less insecticide spraying.","Pests can evolve resistance; effects on non-target species need monitoring."],
 HT:["Lets the crop survive a specific weedkiller.","Simpler weed control and possibly less tillage.","Herbicide-resistant weeds, heavier herbicide reliance, erosion on slopes."],
 Q:["Changes nutrient, oil or processing properties.","Better nutrition or processing quality.","Benefit depends on adoption and diet; needs compositional safety checks."],
 DT:["Helps yield under water stress.","More stable harvests in dry periods.","Gains may be modest and vary with conditions."],
 P:["Controls male sterility or fertility for hybrid seed.","Makes hybrid seed production easier.","Seed supplier dependence; gene flow."],
 DR:["Resists a plant disease.","Fewer losses and fungicide sprays.","Pathogens can overcome resistance."]};
const USE={FFP:"Direct use: food, feed or processing",Propagation:"Commercial propagation (planting)"};
const FIRST={"Corn MON810":2002,"Corn Bt11":2005,"Corn MON89034":2010,"Corn TC1507":2013};
const AUTH="Bureau of Plant Industry (DA), biosafety permit";
const courtHit=e=>e.name==="Rice GR2E"||e.name==="Eggplant EE-1";
const legal=(e,a)=>courtHit(e)?(a.use==="Propagation"?"Revoked by Court of Appeals (2024); appeal pending":"Affected by court case; check ruling"):"Approval recorded; current validity not verified";
const uses=e=>[...new Set(e.approvals.map(a=>a.use))];
const uniq=a=>[...new Set(a)].sort((x,y)=>x.localeCompare(y,undefined,{numeric:true}));
const opts=(el,label,values,names={})=>el.innerHTML=`<option value="">${label}</option>`+values.map(v=>`<option value="${esc(v)}">${esc(names[v]||v)}</option>`).join("");
const color=ha=>{const t=Math.sqrt(ha/138288),a=[34,47,76],b=[58,80,107],c=[91,192,190];const[m,n,u]=t<.5?[a,b,t*2]:[b,c,t*2-1];return`rgb(${m.map((v,i)=>Math.round(v+(n[i]-v)*u))})`};
const TYPES={cultivation:["Cultivation record","#FFFFFF"],halted:["Cultivation halted","#FFFFFF"],product:["Product evidence (historical)","#FFFFFF"],institution:["Research institution","#FFFFFF"],study:["Field study","#FFFFFF"]};
const kind=l=>l.status.startsWith("Halted")?"halted":l.type;
const shape=(k,r)=>{const f=`fill="${TYPES[k][1]}"`;return k==="halted"?`<path ${f} d="M0 ${-r*1.3}L${r*1.3} 0L0 ${r*1.3}L${-r*1.3} 0Z"/>`:k==="product"?`<rect ${f} x="${-r}" y="${-r}" width="${2*r}" height="${2*r}"/>`:k==="institution"?`<path ${f} d="M0 ${-r*1.3}L${r*1.2} ${r}L${-r*1.2} ${r}Z"/>`:k==="study"?`<path ${f} d="M${-r*.4} ${-r*1.2}h${r*.8}v${r*.8}h${r*.8}v${r*.8}h${-r*.8}v${r*.8}h${-r*.8}v${-r*.8}h${-r*.8}v${-r*.8}h${r*.8}z"/>`:`<circle ${f} r="${r}"/>`};
const icon=k=>`<svg class="sym" viewBox="-10 -10 20 20" aria-hidden="true">${shape(k,7)}</svg>`;

/* ---------- map ---------- */
const K=Math.cos(12*Math.PI/180), XY=l=>[(l.lon-116.8)*K*60,(21.2-l.lat)*60];
const HOME={x:-5,y:-5,w:600,h:1030};
let view={...HOME}, hidden=new Set(), selProv="";
const svg=$("#phmap");
const paths=()=>PROVINCES.map(p=>`<path class="prov" data-n="${esc(p.n)}" data-r="${p.r}" fill="${color(HECTARES[p.r]||0)}" d="${p.d}"><title>${esc(p.n)}: ${esc(REGION_NAMES[p.r])}</title></path>`).join("");
svg.innerHTML=`<g>${paths()}</g><g id="marks"></g>`;
$("#heroMap").setAttribute("viewBox",`${HOME.x} ${HOME.y} ${HOME.w} ${HOME.h}`);
$("#heroMap").innerHTML=paths()+LOCATIONS.map(l=>`<g transform="translate(${XY(l)})"><circle r="5.5" fill="#fff" stroke="#0B132B" stroke-width="2"/></g>`).join("");
let place=null; // the searched or clicked area
const norm=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const provKey=n=>n.startsWith("Maguindanao")?"Maguindanao":n;
function filtered(){
 const c=$("#mcrop").value,r=$("#mregion").value,p=$("#mprov").value,s=$("#mstatus").value;
 return LOCATIONS.filter(l=>!hidden.has(kind(l))&&(!c||l.crop===c)&&(!r||l.region===r)&&(!p||l.province===p)&&(!s||l.status===s)&&
  (!place||(place.region?l.region===place.region:l.province===provKey(place.prov))));
}
function scale(){const b=svg.getBoundingClientRect();return b.width?Math.max(view.w/b.width,view.h/b.height):1.5}
function draw(){
 svg.setAttribute("viewBox",`${view.x} ${view.y} ${view.w} ${view.h}`);
 const s=scale(),groups=[];
 for(const l of filtered()){const[x,y]=XY(l);let g=groups.find(g=>Math.hypot(g.x-x,g.y-y)<22*s);
  if(g){g.items.push(l);g.x+=(x-g.x)/g.items.length;g.y+=(y-g.y)/g.items.length}else groups.push({x,y,items:[l]})}
 $("#marks").innerHTML=groups.map((g,i)=>{const one=g.items.length===1,l=g.items[0];
  return`<g class="mk" tabindex="0" role="button" data-i="${i}" aria-label="${esc(one?l.title:g.items.length+" records, activate to zoom in")}" transform="translate(${g.x} ${g.y}) scale(${s})">${one?shape(kind(l),8):`<circle r="13" fill="#5BC0BE"/><text text-anchor="middle" dy="4">${g.items.length}</text>`}<title>${esc(one?l.title:g.items.length+" records")}</title></g>`}).join("");
 draw.groups=groups;
 if(place&&place.lat){const[x,y]=XY(place);$("#marks").insertAdjacentHTML("beforeend",`<g class="pin" transform="translate(${x} ${y}) scale(${s})" pointer-events="none"><circle r="16"/><text x="21" y="5">${esc(place.label)}</text></g>`)}
}
function zoom(f,cx=view.x+view.w/2,cy=view.y+view.h/2){
 const w=Math.min(HOME.w*1.4,Math.max(30,view.w*f)),k=w/view.w;
 view={x:cx-(cx-view.x)*k,y:cy-(cy-view.y)*k,w,h:view.h*k};draw();
}
function toSvg(e){const m=svg.getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m)}
function list(){
 const f=filtered(),where=place?` in ${place.region?REGION_NAMES[place.region]:provKey(place.prov)}`:"";
 $("#mlist").innerHTML=`<h2>${f.length} record${f.length===1?"":"s"}${esc(where)}</h2>`+(f.map(l=>`<button type="button" class="item" data-l="${LOCATIONS.indexOf(l)}">${icon(kind(l))}<span><b>${esc(l.title)}</b><br><span class="muted">${esc(l.province)}. ${esc(l.status)}</span></span></button>`).join("")||`<p class="muted">No documented point record here. That does not mean no GMOs are grown or sold in this area.</p>`);
}
function profileBtn(name){return EVENTS.some(e=>e.name===name)?`<p><button type="button" class="btn" data-ev="${esc(name)}">Open GMO profile</button></p>`:""}
function detail(l){
 const row=(a,b)=>b?`<dt>${a}</dt><dd>${esc(b)}</dd>`:"";
 $("#detail").innerHTML=`<h2>${esc(l.title)}</h2><span class="tag ${kind(l)==="halted"?"warn":"ok"}">${esc(TYPES[kind(l)][0])}</span><dl>${row("Crop",l.crop)}${row("Variety or event",l.event)}${row("Type of modification",l.event&&EVENTS.find(e=>e.name===l.event)?.traits.map(t=>TRAITS[t]).join(", "))}${row("Province",l.province)}${row("Municipality",l.municipality)}${row("Approximate coordinates",l.lat.toFixed(2)+", "+l.lon.toFixed(2))}${row("Status",l.status)}${row("Year",l.year)}${row("Organisation",l.org)}${row("Seed developer or supplier",l.supplier)}${row("Evidence",l.note)}${row("Record checked",VERIFIED)}</dl>${profileBtn(l.event)}${srcList(l.src)}`;
}
const provNames=uniq(PROVINCES.map(p=>p.n));
function fit(box){const b=svg.getBoundingClientRect(),ratio=b.width&&b.height?b.height/b.width:1.3;
 let w=Math.max(box.width*1.5,box.height*1.5/ratio,70);view={w,h:w*ratio,x:box.x+box.width/2-w/2,y:box.y+box.height/2-w*ratio/2}}
function areaBox(test){const els=$$("#phmap .prov").filter(e=>test(e));els.forEach(e=>e.classList.add("sel"));
 const bs=els.map(e=>e.getBBox()),x=Math.min(...bs.map(b=>b.x)),y=Math.min(...bs.map(b=>b.y));
 return{x,y,width:Math.max(...bs.map(b=>b.x+b.width))-x,height:Math.max(...bs.map(b=>b.y+b.height))-y}}
function placePanel(){
 const r=place.region||place.r,title=place.region?REGION_NAMES[r]:place.label;
 const sub=place.region?"Region":place.lat?`City or municipality in ${place.prov}, ${REGION_NAMES[r]}`:`Province or district in ${REGION_NAMES[r]}`;
 const town=place.lat?LOCATIONS.filter(l=>norm(l.municipality)===norm(place.label)&&l.province===provKey(place.prov)).length:null;
 $("#detail").innerHTML=`<h2>${esc(title)}</h2><p class="muted">${esc(sub)}</p><dl><dt>GM corn planted in ${esc(REGION_NAMES[r])} (whole region), dry season 2021–22</dt><dd>${r in HECTARES?HECTARES[r].toLocaleString()+" ha":"Not listed in the source"}</dd>${town===null?"":`<dt>Records naming this city or town</dt><dd>${town||"None. Records for the whole province are listed below."}</dd>`}</dl>${srcList(["bpi_adopt"])}`;
}
function selectPlace(p,zoomTo=true){
 place=p;$$(".prov.sel").forEach(x=>x.classList.remove("sel"));
 const box=areaBox(e=>p.region?e.dataset.r===p.region:e.dataset.n===p.prov);
 if(zoomTo){if(p.lat){const[x,y]=XY(p),b={x:x-48,y:y-48,width:96,height:96};fit(b)}else fit(box)}
 placePanel();refresh();
}
function welcome(){$("#detail").innerHTML=""}
function choose(l){detail(l);const[x,y]=XY(l);fit({x:x-40,y:y-40,width:80,height:80});draw();$(".atlas aside").scrollTop=0;if(innerWidth<900)$("#detail").scrollIntoView({block:"nearest",behavior:"smooth"})}
function openGroup(i){const g=draw.groups[i];if(g.items.length===1)return detail(g.items[0]);
 const before=view.w;zoom(.45,g.x,g.y);view.x=g.x-view.w/2;view.y=g.y-view.h/2;draw();
 $("#detail").innerHTML=`<h2>${g.items.length} nearby records</h2>`+g.items.map(l=>`<button type="button" class="item" data-l="${LOCATIONS.indexOf(l)}">${icon(kind(l))}<span>${esc(l.title)}</span></button>`).join("")}
let drag=null,moved=false,pts=new Map(),pinch=0;
svg.addEventListener("pointerdown",e=>{pts.set(e.pointerId,e);moved=false;drag={x:e.clientX,y:e.clientY,vx:view.x,vy:view.y,s:scale()}});
addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,e);
 if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch){const m=toSvg({clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2});zoom(pinch/d,m.x,m.y)}pinch=d;moved=true;return}
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5){moved=true;svg.classList.add("drag")}
 if(moved){view.x=drag.vx-dx*drag.s;view.y=drag.vy-dy*drag.s;draw()}});
const up=e=>{pts.delete(e.pointerId);pinch=0;svg.classList.remove("drag")};addEventListener("pointerup",up);addEventListener("pointercancel",up);
svg.addEventListener("click",e=>{if(moved)return;const m=e.target.closest(".mk"),p=e.target.closest(".prov");
 if(m)openGroup(+m.dataset.i);else if(p){selectPlace({label:p.dataset.n,prov:p.dataset.n,r:p.dataset.r},false);$(".atlas aside").scrollTop=0}});
svg.addEventListener("keydown",e=>{const m=e.target.closest(".mk");if(m&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openGroup(+m.dataset.i)}});
svg.addEventListener("wheel",e=>{e.preventDefault();const p=toSvg(e);zoom(e.deltaY>0?1.18:.85,p.x,p.y)},{passive:false});
$("#zin").onclick=()=>zoom(.7);$("#zout").onclick=()=>zoom(1.4);$("#zfit").onclick=()=>{view={...HOME};draw()};
function refresh(){draw();list()}
opts($("#mcrop"),"All crops",uniq(LOCATIONS.map(l=>l.crop)));
opts($("#mregion"),"All regions",uniq(LOCATIONS.map(l=>l.region)),REGION_NAMES);
opts($("#mprov"),"All provinces",uniq(LOCATIONS.map(l=>l.province)));
opts($("#mstatus"),"All statuses",uniq(LOCATIONS.map(l=>l.status)));
["mcrop","mregion","mprov","mstatus"].forEach(id=>$("#"+id).addEventListener("input",()=>{clearPlace();refresh()}));
$("#legend").innerHTML=Object.entries(TYPES).map(([k,[n]])=>`<label><input type="checkbox" checked value="${k}">${icon(k)}${n}</label>`).join("");
$("#legend").onchange=e=>{e.target.checked?hidden.delete(e.target.value):hidden.add(e.target.value);refresh()};
function clearPlace(){place=null;$$(".prov.sel").forEach(x=>x.classList.remove("sel"));welcome()}
function resetFilters(){["mcrop","mregion","mprov","mstatus"].forEach(id=>$("#"+id).value="");hidden.clear();$$("#legend input").forEach(c=>c.checked=true);clearPlace()}
$("#mreset").onclick=()=>{resetFilters();$("#mq").value="";closeSugg();view={...HOME};refresh()};

/* ---------- map search ---------- */
const regionOf=n=>PROVINCES.find(p=>p.n===n)?.r;
const short=n=>n.replace(/^(Science )?City of /,"").replace(/ City$/,"");
const INDEX=[];
const addIdx=(label,sub,go,rank,extra="")=>INDEX.push({label,sub,go,rank,key:norm(label+" "+extra),head:norm(short(label))});
Object.entries(REGION_NAMES).forEach(([r,n])=>addIdx(n,"Region",()=>selectPlace({label:n,region:r}),1,"region "+r));
provNames.forEach(n=>addIdx(n,"Province, "+REGION_NAMES[regionOf(n)],()=>selectPlace({label:n,prov:n,r:regionOf(n)}),0));
PLACES.forEach(([n,pv,lat,lon])=>{const r=regionOf(pv);if(r)addIdx(n,pv,()=>selectPlace({label:n,prov:pv,r,lat,lon}),2,short(n)+" city "+pv)});
LOCATIONS.forEach(l=>addIdx(l.title,"Record, "+l.province,()=>{clearPlace();choose(l)},3,[l.crop,l.org,l.supplier,l.event,l.municipality,l.province,l.note].join(" ")));
uniq(LOCATIONS.map(l=>l.crop)).forEach(c=>addIdx("All "+c.toLowerCase()+" records","Crop",()=>{clearPlace();$("#mcrop").value=c;view={...HOME};refresh()},1,c));
function matches(q){
 const n=norm(q);if(!n)return[];const words=n.split(" ");
 // "davao city" and "city of davao" should both lead with the city itself
 const wantsCity=/\bcity\b/.test(n),bare=n.replace(/\b(science )?city( of)?\b/g,"").trim()||n;
 const score=e=>norm(e.label)===n?-1:(wantsCity&&!/City/.test(e.label)?10:0)+(e.head===bare?0:e.head.startsWith(bare)?1:e.key.startsWith(n)?2:3);
 return INDEX.filter(e=>words.every(w=>e.key.includes(w))).sort((a,b)=>score(a)-score(b)||a.rank-b.rank||a.label.localeCompare(b.label)).slice(0,12);
}
let hits=[],active=0;
function closeSugg(){$("#sugg").hidden=true;$("#mq").setAttribute("aria-expanded","false");$("#mq").removeAttribute("aria-activedescendant")}
function showSugg(){
 const q=$("#mq").value;hits=matches(q);active=0;
 if(!q.trim()){closeSugg();return}
 $("#sugg").innerHTML=hits.map((h,i)=>`<li role="option" id="s${i}" data-s="${i}" aria-selected="${i===0}">${esc(h.label)}<small>${esc(h.sub)}</small></li>`).join("")||`<li role="option" aria-disabled="true">No match for “${esc(q)}”<small>Try a province, city, town, crop or organisation.</small></li>`;
 $("#sugg").hidden=false;$("#mq").setAttribute("aria-expanded","true");
}
function pick(i){const h=hits[i];if(!h)return;closeSugg();$("#mq").value=h.label;resetFilters();h.go();$(".atlas aside").scrollTop=0;$("#mq").blur()}
$("#mq").addEventListener("input",()=>{if(!$("#mq").value.trim()){clearPlace();view={...HOME};refresh()}showSugg()});
$("#mq").addEventListener("keydown",e=>{
 if(e.key==="Escape")return closeSugg();
 if(e.key==="Enter"){e.preventDefault();if($("#sugg").hidden)showSugg();return pick(active)}
 if((e.key==="ArrowDown"||e.key==="ArrowUp")&&hits.length){e.preventDefault();active=(active+(e.key==="ArrowDown"?1:hits.length-1))%hits.length;
  $$("#sugg li").forEach((li,i)=>li.setAttribute("aria-selected",i===active));$("#mq").setAttribute("aria-activedescendant","s"+active);$("#s"+active).scrollIntoView({block:"nearest"})}
});
$("#sugg").addEventListener("pointerdown",e=>e.preventDefault());
$("#sugg").addEventListener("click",e=>{const li=e.target.closest("[data-s]");if(li)pick(+li.dataset.s)});
$("#mq").addEventListener("blur",closeSugg);
$("#heroform").addEventListener("submit",e=>{e.preventDefault();const q=$("#hq").value;$("#mreset").click();location.hash="map";
 setTimeout(()=>{$("#mq").value=q;hits=matches(q);if(hits.length&&q.trim()){active=0;showSugg();$("#mq").focus()}else showSugg()},60)});

/* ---------- database ---------- */
const eventsOf=c=>c.match?EVENTS.filter(e=>c.match.some(m=>e.developer.includes(m)||e.approvals.some(a=>a.by.includes(m)))):[];
const TABS={
 events:{label:"GMO events",data:EVENTS,
  text:e=>[e.name,e.crop,e.developer,...e.traits.map(t=>TRAITS[t]),...e.approvals.map(a=>a.by+" "+USE[a.use]+" "+legal(e,a))].join(" "),
  filters:[["All crops",e=>[e.crop]],["All developers",e=>[e.developer]],["All traits",e=>e.traits,TRAITS],["All approval uses",uses,USE],["All regulatory statuses",e=>e.approvals.map(a=>legal(e,a))],["All approval years",e=>e.approvals.map(a=>a.date.slice(0,4))]],
  head:["Event","Crop","Trait","Developer","Approved uses","Latest approval"],
  row:e=>[`<button type="button" class="link" data-ev="${esc(e.name)}">${esc(e.name.replace(e.crop+" ",""))}</button>`,esc(e.crop),e.traits.map(t=>TRAITS[t]).join(", "),esc(e.developer),`<span class="status ${courtHit(e)?"warn":""}">${uses(e).map(u=>u==="FFP"?"Food, feed, processing":"Planting").join("; ")}${courtHit(e)?" (court case)":""}</span>`,e.approvals.map(a=>a.date).sort().pop()]},
 products:{label:"Products",data:PRODUCTS,
  text:p=>Object.values(p).join(" "),
  filters:[["All categories",p=>[p.category]],["All GMO crops",p=>[p.crop]],["All brands",p=>[p.brand]],["All manufacturers",p=>[p.manufacturer]],["All distributors",p=>[p.distributor]]],
  head:["Product","Category","GMO crop or ingredient","Manufacturer and distributor","Evidence","Availability","Source"],
  row:p=>[`<b>${esc(p.brand==="Not stated"||p.name.startsWith(p.brand)?p.name:p.brand+" "+p.name)}</b><br><span class="muted">Brand: ${esc(p.brand)}</span>`,esc(p.category),esc(p.crop),`Manufacturer: ${esc(p.manufacturer)}<br>Distributor: ${esc(p.distributor)}`,`${esc(p.evidence)}<br><span class="muted">${esc(p.date)}. ${esc(p.store)}</span>`,`<span class="status warn">${esc(p.availability)}</span>`,srcList(p.src)]},
 companies:{label:"Developers and vendors",data:COMPANIES,
  text:c=>c.name+" "+c.role+" "+eventsOf(c).map(e=>e.name).join(" "),
  filters:[["All roles",c=>[/developer/i.test(c.role)?"Developer":/Manufacturer/.test(c.role)?"Manufacturer":"Distributor"]]],
 head:["Organisation","Role","GMO events","Products on record","Sources"],
  row:c=>{const ev=eventsOf(c),pr=PRODUCTS.filter(p=>(p.manufacturer+p.distributor).includes(c.name.split(/ [\/(]/)[0]));return[`<b>${esc(c.name)}</b>`,esc(c.role),ev.length?`<details><summary>${ev.length}</summary>${ev.map(e=>`<button type="button" class="item" data-ev="${esc(e.name)}">${esc(e.name)}</button>`).join("")}</details>`:"None",pr.length?esc(pr.map(p=>p.brand+" "+p.name).join("; ")):"None",srcList(c.src)]}},
 locations:{label:"Locations",data:LOCATIONS,
  text:l=>Object.values(l).join(" ")+" "+REGION_NAMES[l.region],
  filters:[["All types",l=>[TYPES[kind(l)][0]]],["All crops",l=>[l.crop]],["All provinces",l=>[l.province]],["All municipalities",l=>[l.municipality]]],
 head:["Record","Municipality","Province","Status","Sources","Map"],
  row:l=>[`<b>${esc(l.title)}</b>`,esc(l.municipality),esc(l.province),`<span class="status ${kind(l)==="halted"?"warn":""}">${esc(l.status)}</span>`,srcList(l.src),`<button type="button" class="link" data-show="${LOCATIONS.indexOf(l)}">Show</button>`]},
 other:{label:"Crops in commerce",data:COMMODITIES,text:c=>c.name+" "+c.status,filters:[],head:["Commodity","Status","Sources"],row:c=>[`<b>${esc(c.name)}</b>`,esc(c.status),srcList(c.src)]}
};
let tab="events";
function showTab(k){
 tab=k;const t=TABS[k];
 $("#tabs").innerHTML=Object.entries(TABS).map(([id,v])=>`<button type="button" role="tab" data-tab="${id}" aria-selected="${id===k}">${v.label} (${v.data.length})</button>`).join("");
 $("#dfilters").innerHTML=`<input type="search" id="dq" placeholder="Search by name, crop, company or place" aria-label="Search database">`+t.filters.map((f,i)=>`<select data-f="${i}" aria-label="${f[0].replace("All ","")}"></select>`).join("")+`<button type="button" class="btn ghost" id="dreset">Reset</button>`;
 t.filters.forEach(([label,get,names],i)=>opts($(`[data-f="${i}"]`),label,uniq(t.data.flatMap(get)),names));
 $("#dreset").onclick=()=>showTab(tab);results();
}
function results(){
 const t=TABS[tab],words=$("#dq").value.toLowerCase().split(/\s+/).filter(Boolean),sel=$$("#dfilters select").map(s=>s.value);
 const rows=t.data.filter(d=>{const h=t.text(d).toLowerCase();return words.every(w=>h.includes(w))&&sel.every((v,i)=>!v||t.filters[i][1](d).includes(v))});
 $("#count").textContent=`${rows.length} of ${t.data.length} records`;
 $("#results").innerHTML=rows.length?`<div class="scroll"><table><thead><tr>${t.head.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(d=>`<tr>${t.row(d).map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:"<p>No records match these filters.</p>";
}
$("#dfilters").addEventListener("input",results);
function profile(name){
 const e=EVENTS.find(e=>e.name===name);if(!e)return;
 const keys=uniq([...e.approvals.map(a=>a.src),...(FIRST[e.name]?["pmc_hist"]:[]),...(e.name==="Rice GR2E"?["philrice_faq","ca24"]:e.name==="Eggplant EE-1"?["ca24","inq_ca"]:[]),"nas"]);
 const hist=[...e.approvals].sort((a,b)=>a.date.localeCompare(b.date));
 $("#dlgbody").innerHTML=`<h2>${esc(e.name)}</h2><dl><dt>Crop</dt><dd>${esc(e.crop)}</dd><dt>Genetic modification</dt><dd>${e.traits.map(t=>`<b>${TRAITS[t]}</b>: ${TRAIT_INFO[t][0]}`).join("<br>")}</dd><dt>Developer (as listed in the record)</dt><dd>${esc(e.developer)}</dd><dt>History in the Philippines</dt><dd>${FIRST[e.name]?`First approved for planting in ${FIRST[e.name]}. The dates below are later permits or renewals. `:""}Earliest permit date in this database: ${hist[0].date} (${esc(USE[hist[0].use])}).${e.name.includes(" x ")?" This is a stacked event combining several single events.":""}${e.name==="Rice GR2E"?" Developed with IRRI; planted from 2022 until the 2024 court ruling.":""}${e.name==="Eggplant EE-1"?" Developed by UP Los Baños; earlier field trials were also litigated.":""}</dd></dl>
 <h3>Philippine regulatory status</h3><div class="scroll"><table><tr><th>Approved use</th><th>Approval date</th><th>Expiry or review</th><th>Current legal status</th><th>Document</th></tr>${hist.map(a=>`<tr><td>${esc(USE[a.use])}</td><td>${a.date}</td><td>Not recorded here</td><td>${esc(legal(e,a))}</td><td>${link(a.src)}</td></tr>`).join("")}</table></div><p class="muted">Approval type and authority: ${AUTH}.</p>
 <h3>Intended purpose, benefits and concerns</h3><p class="muted">General to the trait type, not findings about this specific event.</p><ul>${e.traits.map(t=>`<li><b>${TRAITS[t]}</b>. Potential benefit: ${TRAIT_INFO[t][1]} Concern: ${TRAIT_INFO[t][2]}</li>`).join("")}</ul><h3>Sources</h3>${srcList(keys)}`;
 if(!$("#dlg").open)$("#dlg").showModal();$("#dlg").scrollTop=0;
}
document.addEventListener("click",e=>{const t=e.target.closest("[data-ev],[data-tab],[data-l],[data-show]");if(!t)return;
 if(t.dataset.ev)profile(t.dataset.ev);else if(t.dataset.tab)showTab(t.dataset.tab);else if(t.dataset.l)choose(LOCATIONS[t.dataset.l]);
 else{$("#mreset").click();location.hash="map";setTimeout(()=>choose(LOCATIONS[t.dataset.show]),60)}});
$("#dlg .x").onclick=()=>$("#dlg").close();

/* ---------- pages ---------- */
const cite=h=>h.replace(/\[\[(\w+)\]\]/g,(_,k)=>`<sup><a href="${esc(SOURCES[k][1])}" target="_blank" rel="noopener" title="${esc(SOURCES[k][0])}">[${esc(SOURCES[k][0].split(/[:(]/)[0].trim())}]</a></sup>`);
$("#learn").innerHTML=cite(LEARN);$("#about").innerHTML=ABOUT;
$("#allsrc").innerHTML=srcList(Object.keys(SOURCES));
$$("[data-src]").forEach(n=>n.innerHTML=link(n.dataset.src));
$("#vd").textContent=VERIFIED;
const recs=EVENTS.flatMap(e=>e.approvals.map(a=>({crop:e.crop,use:a.use})));
$("#stats").innerHTML=[[EVENTS.length,"GMO events documented"],[recs.length,"separate approval records"],[LOCATIONS.filter(l=>l.type==="cultivation").length,"point cultivation records, current and past"],[PRODUCTS.length,"products with published evidence (historical)"]].map(([n,t])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join("");
const bars=(el,rows)=>{const max=Math.max(...rows.map(r=>r[1]));$(el).innerHTML=rows.map(([n,v])=>`<div class="bar"><span>${esc(n)}</span><span><i style="width:${v/max*100}%"></i></span><span>${v.toLocaleString()}</span></div>`).join("")};
bars("#bars",Object.entries(HECTARES).sort((a,b)=>b[1]-a[1]).map(([r,v])=>[REGION_NAMES[r],v]));
bars("#cropBars",uniq(recs.map(r=>r.crop)).map(c=>[c,recs.filter(r=>r.crop===c).length]).sort((a,b)=>b[1]-a[1]));
bars("#useBars",["FFP","Propagation"].map(u=>[u==="FFP"?"Food, feed, processing":"Planting",recs.filter(r=>r.use===u).length]));
const PAGES=["home","map","database","learn","about"];
function route(){const h=location.hash.slice(1),p=PAGES.includes(h)?h:"home";
 if(h==="main")return;
 $$("main>section").forEach(s=>s.classList.toggle("on",s.id===p));
 $$("nav a").forEach(a=>a.getAttribute("href")==="#"+p?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 if($("#dlg").open)$("#dlg").close();scrollTo(0,0);
 if(p==="map"){const b=svg.getBoundingClientRect();if(b.width){view.h=Math.max(view.h,0);draw()}}}
addEventListener("hashchange",route);addEventListener("resize",draw);
showTab("events");welcome();list();route();draw();
$("#filterbox").open=innerWidth>=900;
