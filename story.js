const workNames=[
"Materjalikäitlusseadmed|Material handling equipment|Materiaalinkäsittelylaitteet",
"D400 konveieri kruvid|D400 conveyor screws|D400-kuljettimen ruuvit",
"Seadme paigaldus tööstusplatsil|Equipment on site|Laitteisto teollisuusalueella",
"Konveier tootmishoones|Conveyor in a production hall|Kuljetin tuotantohallissa",
"Võllita kruvikonveieri sektsioonid|Shaftless screw conveyor sections|Akselittoman ruuvikuljettimen osat",
"Konveierisektsioonid veokil|Conveyor sections ready for transport|Kuljettimen osat kuljetuksessa",
"Värvitud metallosad|Painted metal components|Maalatut metalliosat",
"Kettkonveieri sektsioon|Chain conveyor section|Ketjukuljettimen osa",
"D400 kruvikonveieri renn|D400 screw conveyor trough|D400-ruuvikuljettimen kouru",
"Kettajam lähivaates|Chain drive detail|Ketjukäyttö lähikuvassa"]
function picture(i){
return `<button class="workshot" data-work="${i}" aria-label="${tr('Suurelt|Enlarge|Suurenna')}: ${tr(workNames[i])}"><img loading="lazy" src="assets/work${i}.webp" alt="${tr(workNames[i])}"><span aria-hidden="true">＋</span></button>`
}
function story(full=false){
return `<section class="pad split story"><div>${label("Hanmet OÜ / Koonga")}<${full?'h1':'h2'}>${tr("Inseneritööst valmis tootmisliinini|From engineering to a working production line|Suunnittelusta valmiiseen tuotantolinjaan")}</${full?'h1':'h2'}>
<p>${tr("Hanmet projekteerib ja valmistab Pärnumaal Koongas seadmeid, mis liigutavad tootmises puistematerjale. Meilt saab tellida nii üksiku konveieri kui ka terve liini koos paigalduse ja hooldusega.|At our workshop in Koonga, Estonia, we design and build equipment for moving bulk materials. We supply anything from a single conveyor to a complete line, including installation and maintenance.|Suunnittelemme ja valmistamme irtomateriaalien siirtolaitteita Koongassa Virossa. Toimitamme sekä yksittäisiä kuljettimia että kokonaisia tuotantolinjoja asennuksineen ja huoltoineen.")}</p>
<p>${tr("Kui teil on joonised olemas, valmistame seadmed nende järgi. Kui alustate ideest, aitame valida lahenduse ja koostame projekti. Paigaldame ja hooldame ka teiste tootjate seadmeid.|We can manufacture from your drawings or develop a design from your initial idea. We also install and service other manufacturers’ equipment.|Valmistamme laitteet piirustustenne mukaan tai suunnittelemme ratkaisun ideastanne lähtien. Asennamme ja huollamme myös muiden valmistajien laitteita.")}</p>
${full?button("contact",nav[4]):link("company","Lähemalt ettevõttest|About Hanmet|Lisää yrityksestä","textlink",arrow())}</div>${picture(0)}</section>`
}
function sectors(){
return `<section class="pad sectors dark">${label("Hanmet OÜ")}<h2>${tr("Tööstusharud|Industries|Toimialat")}</h2><div class="sectorgrid">${[
[3,"Puidutööstus|Wood processing|Puutuoteteollisuus","Saepuru kogumiseks ja teisaldamiseks valmistame aspiratsiooniseadmeid, tigu- ja kettkonveiereid ning saepurupunkreid.|We build extraction equipment, screw and chain conveyors and sawdust bunkers to collect and move sawdust.|Valmistamme purunpoistolaitteita, ruuvi- ja ketjukuljettimia sekä purusiiloja sahanpurun keräykseen ja siirtoon."],
[2,"Energeetika|Energy|Energia","Kütuse etteandeks valmistame, paigaldame ja hooldame kraapladusid ning kett- ja tigukonveiereid.|We manufacture, install and maintain scraper storage systems and chain and screw conveyors for fuel feeding.|Valmistamme, asennamme ja huollamme polttoaineen syöttöön tarkoitettuja kolavarastoja sekä ketju- ja ruuvikuljettimia."],
[4,"Ehitusmaterjalid|Building materials|Rakennusmateriaalit","Klaasi- ja tsemenditootmises aitame leida materjali omaduste ja olemasoleva tootmisliiniga sobiva teisalduslahenduse.|For glass and cement production we match the conveying system to the material and the existing line.|Lasi- ja sementtiteollisuudessa sovitamme kuljetusratkaisun materiaalin ominaisuuksiin ja nykyiseen tuotantolinjaan."]
].map(([i,n,d])=>`<article>${picture(i)}<h3>${tr(n)}</h3><p>${tr(d)}</p></article>`).join('')}</div>${button()}</section>`
}
function album(){
return `<section class="pad muted">${label("Hanmet OÜ")}<h2>${tr("Töökojast objektile|From workshop to site|Verstaalta työmaalle")}</h2><div class="workgrid">${workNames.map((n,i)=>`<figure>${picture(i)}<figcaption>${tr(n)}</figcaption></figure>`).join('')}</div></section>`
}
function support(){
return `<aside class="funding"><div>${label("Investeeringutoetus|Investment support|Investointituki")}<h3>${tr("Hanmet OÜ – inseneribüroost täislahendusi pakkuvaks ettevõtteks|Hanmet OÜ – from engineering office to full-service provider|Hanmet OÜ – insinööritoimistosta kokonaisratkaisujen tarjoajaksi")}</h3><p>${tr("Toetuse abil soetati lehtmetalli painutuspink.|The grant funded the purchase of a sheet metal press brake.|Tuella hankittiin ohutlevyn särmäyspuristin.")}</p></div><img width="600" height="136" src="assets/leader.png" alt="${tr('LEADER Eesti ja Euroopa Maaelu Arengu Põllumajandusfond|LEADER Estonia and the European Agricultural Fund for Rural Development|LEADER Viro ja Euroopan maaseudun kehittämisen maatalousrahasto')}"></aside>`
}
document.addEventListener("click",e=>{
 const hit=e.target.closest("[data-work]")
 if(!hit)return
 let pos=Number(hit.dataset.work)
 const d=document.createElement("dialog")
 d.className="zoomphoto"
 d.innerHTML=`<button class="closepic" aria-label="${tr('Sulge|Close|Sulje')}">×</button><img><div><button aria-label="${tr('Eelmine|Previous|Edellinen')}">←</button><span></span><button aria-label="${tr('Järgmine|Next|Seuraava')}">→</button></div>`
 document.body.append(d)
 function show(k){pos=(pos+k+workNames.length)%workNames.length;const img=d.querySelector("img");img.src='assets/work'+pos+'.webp';img.alt=tr(workNames[pos]);d.querySelector("span").textContent=(pos+1)+' / '+workNames.length+' · '+img.alt}
 d.onclick=e=>{if(e.target===d||e.target.closest('.closepic'))d.close()}
 d.onclose=()=>d.remove()
 d.querySelector('div button').onclick=()=>show(-1)
 d.querySelector('div button:last-child').onclick=()=>show(1)
 d.onkeydown=e=>{if(e.key==='ArrowRight')show(1);if(e.key==='ArrowLeft')show(-1)}
 show(0);d.showModal()
})
