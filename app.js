const find = (selector) => document.querySelector(selector),
  main = find("main"),
  codes = ["et", "en", "fi"],
  routes = ["services", "projects", "production", "company", "contact"];
let page,
  sub,
  slide = 0,
  chain = 0,
  part = 1,
  choice = 0,
  dimensions = ["6", "2", "2"],
  draft = { service: 0, project: "", industry: "" };
const arrow = (direction = "") =>
  `<svg class="arrow ${direction}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>`;
try {
  const saved = sessionStorage.getItem("hanmet-draft");
  if (saved) draft = JSON.parse(saved);
} catch {}
function preserve() {
  try {
    sessionStorage.setItem("hanmet-draft", JSON.stringify(draft));
  } catch {}
}
const url = (target = "", language = lang) => `#/${codes[language]}/${target}`;
const link = (target, text, style = "", icon = "") =>
  `<a class="${style}" href="${url(target)}">${tr(text)}${icon}</a>`;
const button = (target = "quote", text = quote, style = "orange") =>
  link(target, text, "btn " + style, arrow("ne"));
const label = (text) => `<div class="label"><i></i>${tr(text)}</div>`;
const logo = (footer = false) =>
  `<a href="${url()}" class="logo loaded" aria-label="Hanmet"><img src="assets/hanmet_logo_${footer ? 'hele' : 'tume'}.png" alt="Hanmet"></a>`;
const photo = (index) => index===0 ? `<div class="photo" role="img" aria-label="${tr(projects[0][0])}" style="background-image:url(assets/d400.webp);background-size:contain;background-repeat:no-repeat;background-position:center 42%"><small>${tr("Illustratsioon|Illustration|Kuvitus")}</small></div>` :
  `<div class="photo" style="background-image:url(assets/machine${index}.webp)"><img src="${media[index]}" alt="${tr(projects[index][0])}" onload="this.parentNode.classList.add('loaded')" onerror="this.remove()"><small>${tr("Illustratsioon|Illustration|Kuvitus")}</small></div>`;
function header() {
  return `${logo()}<nav id="nav">${nav.map((text, idx) => link(routes[idx], text, page === routes[idx] ? "active" : "")).join("")}</nav><div class="tools"><details><summary aria-label="${tr("Keel|Language|Kieli")}"><svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.4"><circle cx="10" cy="10" r="8.7"/><ellipse cx="10" cy="10" rx="4" ry="8.7"/><path d="M1 10h18"/></svg>${codes[lang].toUpperCase()}<b></b></summary><div>${codes.map((code, idx) => `<a lang="${code}" href="${url([page, sub].filter(Boolean).join("/"), idx)}">${["Eesti", "English", "Suomi"][idx]}</a>`).join("")}</div></details>${button("quote", quote, "black")}<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="${tr("Menüü|Menu|Valikko")}"><span></span></button></div>`;
}
function slider() {
  return `${photo(slide)}<div class="slidebar"><div><div class="counter">0${slide + 1}<span style="--progress:${25 * (slide + 1)}%"></span>04</div>${link("projects/" + slide, projects[slide][0], "", arrow("ne"))}</div>${[-1, 1].map((num, idx) => `<button class="round" data-slide="${num}" aria-label="${tr(idx ? "Järgmine|Next|Seuraava" : "Eelmine|Previous|Edellinen")}">${arrow(idx ? "" : "left")}</button>`).join("")}</div>`;
}
function home() {
  return `<section class="hero"><div class="intro">${label("Hanmet OÜ &nbsp; / &nbsp; Pärnumaa, Eesti|Hanmet OÜ &nbsp; / &nbsp; Pärnumaa, Estonia|Hanmet OÜ &nbsp; / &nbsp; Pärnumaa, Viro")}<h1>${tr("Konveierid ja<br>tööstusseadmed|Conveyors and<br>industrial equipment|Kuljettimet ja<br>teollisuuslaitteet")}<em>.</em></h1><p>${tr("Teie joonistest või meie projektist kuni valmistamise, paigalduse ja hoolduseni.|From your drawings or our design through to manufacturing, installation and service.|Teidän piirustuksistanne tai meidän suunnitelmastamme valmistukseen, asennukseen ja huoltoon.")}</p><div class="actions">${button()}${link("projects", "Tutvu töödega|Explore projects|Katso projektit", "btn outline", arrow())}</div><button class="scroll" data-scroll>${arrow("down")}${tr("Keri alla|Scroll down|Vieritä alas")}</button></div><div class="slider" aria-live="polite">${slider()}</div></section>${technical()}${serviceList()}${applications()}${gallery(2)}`;
}
function technical() {
  return `<section class="technical dark"><div>${label("Tehniline vaade|Technical view|Tekninen näkymä")}<h2>${tr(chain ? "Kettkonveier|Chain conveyor|Ketjukuljetin" : "Kruvikonveier|Screw conveyor|Ruuvikuljetin")}</h2><div class="switches">${["Kruvikonveier|Screw conveyor|Ruuvikuljetin", "Kettkonveier|Chain conveyor|Ketjukuljetin"].map((name, idx) => `<button data-chain="${idx}" aria-pressed="${idx === chain}">${tr(name)}</button>`).join("")}</div><div class="parts">${[0, chain ? 3 : 1, 2].map((num, idx) => `<button data-part="${idx}" aria-pressed="${idx === part}">0${idx + 1} &nbsp;${tr(parts[num][0])}</button>`).join("")}</div><p aria-live="polite">${tr(parts[part === 1 && chain ? 3 : part][1])}</p>${link("projects/" + (chain ? 3 : 0), more, "textlink", arrow("ne"))}</div><div class="model"><img src="assets/${chain?'chain':'screw'}.webp" alt="${tr(chain?'Kettkonveier|Chain conveyor|Ketjukuljetin':'Kruvikonveier|Screw conveyor|Ruuvikuljetin')}"><div class="orbit"><span>3D · ${tr("Lohista pööramiseks|Drag to rotate|Kierrä vetämällä")}</span><button value="-0.25" aria-label="${tr('Vähenda|Zoom out|Loitonna')}">−</button><button value="0" aria-label="${tr('Taasta vaade|Reset view|Palauta näkymä')}">↺</button><button value="0.25" aria-label="${tr('Suurenda|Zoom in|Lähennä')}">+</button></div></div></section>`;
}
function serviceList() {
  return `<section class="pad">${label("Hanmet OÜ")}<h2>${tr(nav[0])}</h2>${services.map(([name, desc], idx) => `<a class="row" href="${url("services/" + idx)}"><small>0${idx + 1}</small><h3>${tr(name)}</h3><p>${tr(desc)}</p>${arrow("ne")}</a>`).join("")}</section>`;
}
function applications() {
  return `<section class="pad split muted"><div>${label("Kasutusalad|Applications|Käyttökohteet")}<h2>${tr("Mida teisaldate?|What do you move?|Mitä siirrätte?")}</h2>${industry.map(([name], idx) => `<button class="option" data-choice="${idx}" aria-pressed="${choice === idx}">${tr(name)}${arrow()}</button>`).join("")}</div><div class="use">${modelStill(industry[choice][2])}<h3>${tr(industry[choice][0])}</h3><p>${tr(industry[choice][1])}</p>${button("quote/use" + choice)}</div></section>`;
}
function gallery(count = 4) {
  return `<section class="pad">${label("Hanmet OÜ")}<div class="spread"><h2>${tr(nav[1])}</h2>${count === 2 ? link("projects", "Kõik tööd|All projects|Kaikki projektit", "textlink", arrow()) : ""}</div><div class="gallery">${projects
    .slice(0, count)
    .map(
      ([name], idx) =>
        `<a href="${url("projects/" + idx)}">${photo(idx)}<h3>${tr(name)}${arrow("ne")}</h3></a>`,
    )
    .join("")}</div></section>`;
}
const instructions = "Pakkumiseks vajalik|What to provide|Tarjousta varten";
function detail(project) {
  let idx = Number(sub),
    data = (project ? projects : services)[idx];
  return `<section class="pad split detail"><div>${link(page, nav[project ? 1 : 0], "textlink", arrow("left"))}<h1>${tr(data[0])}</h1><p>${tr(data[1])}</p>${project ? "" : `<p>${tr(data[2])}</p>`}<h3>${tr(instructions)}</h3><p>${tr(data.at(-1))}</p>${button("quote/" + (project ? "p" : "s") + idx, project ? "Küsi sarnast lahendust|Request a similar solution|Pyydä vastaavaa ratkaisua" : quote)}</div>${project ? photo(idx) : `<div class="panel dark">${idx === 2 ? chamber() : modelStill(idx === 3)}${link(idx === 2 ? "production" : "projects", idx === 2 ? "Kontrolli mõõte|Check dimensions|Tarkista mitat" : nav[1], "textlink", arrow())}</div>`}</section>${project ? gallery() : [technical() + applications(), stats(), check(), contact()][idx]}`;
}
function stats() {
  return `<section class="pad muted">${label(nav[2])}<h2>${tr("Tootmisvõimekus|Capabilities|Tuotantokyky")}</h2><div class="stats">${["4000 m²", "530 m²", "570 m²", "3000 mm / 220 t", "MIG · MAG · TIG · MMA", tr("Saagimine ja puurimine|Sawing and drilling|Sahaus ja poraus")].map((value, idx) => `<div><p>${tr(capability[idx])}</p><h3>${value}</h3></div>`).join("")}</div></section>`;
}
const dims = [
  "Pikkus|Length|Pituus",
  "Laius|Width|Leveys",
  "Kõrgus|Height|Korkeus",
];
function check() {
  return `<section class="pad split dark fit"><div>${label(nav[2])}<h2>${tr("Haavelpuhastus ja märgvärvimine|Shot blasting and wet painting|Raepuhallus ja märkämaalaus")}</h2><h3>${tr("Kamber 18 × 4,5 × 4,1 m|Chamber 18 × 4.5 × 4.1 m|Kammio 18 × 4,5 × 4,1 m")}</h3><p>${tr("Sisestage detaili mõõdud meetrites.|Enter item dimensions in metres.|Syötä kappaleen mitat metreinä.")}</p><div class="fields">${dims.map((key, idx) => `<label>${tr(key)} (m)<input inputmode="decimal" data-dim="${idx}" value="${escapeText(dimensions[idx])}"></label>`).join("")}</div><p role="status"></p><p>${tr("Kontroll on ligikaudne. Tööks ja tõstmiseks vajalik vaba ruum tuleb eraldi kinnitada.|Indicative only. Working and lifting clearance must be confirmed separately.|Tarkistus on suuntaa antava. Työ- ja nostovara on vahvistettava erikseen.")}</p>${button("quote/fit")}</div>${chamber()}</section>`;
}
function measure() {
  let values = dimensions.map((value) => Number(value.replace(",", "."))),
    ratios = values.map((value, idx) => value / [18, 4.5, 4.1][idx]),
    valid = values.every((value) => Number.isFinite(value) && value > 0);
  find(".fit [role=status]").textContent = tr(
    !valid
      ? "Sisestage positiivsed mõõdud.|Enter positive dimensions.|Syötä positiiviset mitat."
      : Math.max(...ratios) > 1
        ? "Detail ületab kambri mõõte.|Item exceeds chamber dimensions.|Kappale ylittää kammion mitat."
        : "Detail jääb kambri mõõtude piiresse.|Within nominal chamber dimensions.|Kappale on kammion nimellismittojen sisällä.",
  );
  let [length, width, height] = ratios.map((value) => Math.min(1, value));
  let long = `${396 * length} ${-60 * length}`,
    wide = `${104 * width} ${52 * width}`,
    rise = `0 ${-131 * height}`;
  find(".fit #piece").setAttribute(
    "d",
    valid
      ? `M69 226l${wide} ${long} ${rise} ${-104 * width} ${-52 * width} ${-396 * length} ${60 * length}Z M69 226l${rise} ${wide} ${long}m${-396 * length} ${60 * length}v${131 * height}`
      : "",
  );
}
function company() {
  return `<section class="pad split"><div>${label("Hanmet OÜ")}<h1>${tr(nav[3])}</h1><p>${tr("Hanmet OÜ on Koongas tootmist korraldav Eesti tööstusseadmete tootja. Valmistame materjalikäitlusseadmeid ja metallkonstruktsioone, alates üksikdetailidest kuni terviklike konveieriteni.|Hanmet OÜ is an Estonian industrial equipment manufacturer with production in Koonga. We build material handling equipment and steel structures, from individual parts to complete conveyors.|Hanmet OÜ on Koongassa toimiva virolainen teollisuuslaitteiden valmistaja. Valmistamme materiaalinkäsittelylaitteita ja teräsrakenteita yksittäisosista kokonaisiin kuljettimiin.")}</p>${button("contact", nav[4])}</div><div class="grant"><h3>${tr("Investeeringutoetus|Investment support|Investointituki")}</h3><p>${tr("„Hanmet OÜ – inseneribüroost täislahendusi pakkuvaks ettevõtteks“. Toetuse abil soetati lehtmetalli painutuspink.|“Hanmet OÜ – from engineering office to full-service provider.” The grant funded the purchase of a sheet metal press brake.|”Hanmet OÜ – insinööritoimistosta kokonaisratkaisujen tarjoajaksi.” Tuella hankittiin ohutlevyn särmäyspuristin.")}</p></div></section>${stats()}`;
}
const phone = '<a href="tel:+37253841481">+372 5384 1481</a>',
  mail = (name) => `<a href="mailto:${name}@hanmet.ee">${name}@hanmet.ee</a>`,
  map =
    '<a href="https://maps.app.goo.gl/4wC2FaugqJkq3g5A9">Jänesselja tn 22, Sauga,<br>85008 Pärnu maakond ' +
    arrow("ne") +
    "</a>",
  linkedin =
    '<a href="https://www.linkedin.com/company/hanmet-o%C3%BC/about/">LinkedIn ' +
    arrow("ne") +
    "</a>";
function contact() {
  return `<section class="pad split"><div>${label("Hanmet OÜ")}<h1>${tr(nav[4])}</h1><h3>Hannes Jürivete</h3><div class="contact">${phone}${mail("hannes")}${mail("info")}</div>${button()}</div><div class="grant contact">${label("Kontaktaadress|Contact address|Yhteysosoite")}${map}${linkedin}</div></section>`;
}
const escapeText = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const fields = [
  {
    material: "Materjal|Material|Materiaali",
    flow: "Tootlikkus (m³/h)|Throughput (m³/h)|Kapasiteetti (m³/h)",
    distance: "Siirdeteekond (m)|Conveying distance (m)|Siirtomatka (m)",
  },
  {
    grade: "Materjal ja paksus|Grade and thickness|Laatu ja paksuus",
    count: "Kogus|Quantity|Määrä",
  },
  {
    size: "P × L × K (m)|L × W × H (m)|P × L × K (m)",
    weight: "Mass (kg)|Weight (kg)|Paino (kg)",
    finish: "Viimistlus / RAL|Finish / RAL|Viimeistely / RAL",
  },
  {
    device: "Seade ja tootja|Equipment and maker|Laite ja valmistaja",
    location: "Asukoht|Location|Sijainti",
  },
];
function formFields() {
  return {
    ...fields[draft.service],
    notes: "Töö kirjeldus|Scope of work|Työn kuvaus",
    name: "Nimi / ettevõte|Name / company|Nimi / yritys",
    contact: "E-post või telefon|Email or phone|Sähköposti tai puhelin",
  };
}
function summaryText() {
  return [
    tr("Palun pakkumist|Please quote for|Pyydän tarjousta") +
      ": " +
      tr(services[draft.service][0]),
    ...(!draft.service
      ? [
          draft.project !== "" ? tr(projects[draft.project][0]) : "",
          draft.industry !== "" ? tr(industry[draft.industry][0]) : "",
        ]
      : []),
    ...Object.entries(formFields()).map(([key, title]) =>
      draft[key] ? tr(title) + ": " + draft[key] : "",
    ),
  ]
    .filter(Boolean)
    .join("\n");
}
function rfq() {
  let review = sub === "review";
  const select = (key, title, list) =>
    `<label>${tr(title)}<select name="${key}">${key === "service" ? "" : `<option value="">—</option>`}${list.map(([name], idx) => `<option value="${idx}" ${String(draft[key]) === String(idx) ? "selected" : ""}>${tr(name)}</option>`).join("")}</select></label>`;
  return `<section class="pad split rfq"><div>${label(review ? "02 / 02" : "01 / 02")}<h1>${tr(review ? "Kontrolli päringut|Review request|Tarkista pyyntö" : quote)}</h1><p>${tr(review ? "Ava mustand oma e-posti rakenduses ning lisa enne saatmist joonised ja fotod. Veebileht ei saada kirja.|Open the draft in your email app and attach drawings and photos before sending. This website does not send email.|Avaa luonnos sähköpostissasi ja liitä piirustukset ja kuvat ennen lähettämistä. Sivusto ei lähetä viestiä." : "Täitke teadaolevad väljad. Järgmisena saate päringu üle vaadata ja avada e-kirja mustandi.|Fill in what you know. Next, review your request and open an email draft.|Täytä tiedossasi olevat kohdat. Seuraavaksi voit tarkistaa pyynnön ja avata sähköpostiluonnoksen.")}</p><h3>Hannes Jürivete</h3>${phone}<br>${mail("hannes")}</div>${
    review
      ? `<div><pre>${escapeText(summaryText())}</pre><div class="actions"><a class="btn orange" href="mailto:hannes@hanmet.ee?subject=${encodeURIComponent(tr(quote) + " — " + tr(services[draft.service][0]))}&body=${encodeURIComponent(summaryText())}">${tr("Ava e-kirja mustand|Open email draft|Avaa sähköpostiluonnos")}${arrow("ne")}</a><button class="btn outline" data-copy>${tr("Kopeeri|Copy|Kopioi")}</button></div>${link("quote/edit", "Muuda päringut|Edit request|Muokkaa pyyntöä", "textlink", arrow("left"))}</div>`
      : `<form>${select("service", "Teenus|Service|Palvelu", services)}<p>${tr(services[draft.service][3])}</p>${draft.service === 0 ? select("project", "Näidisprojekt|Reference project|Esimerkkiprojekti", projects) + select("industry", "Kasutusala|Application|Käyttökohde", industry) : ""}${Object.entries(
          formFields(),
        )
          .map(
            ([key, title]) =>
              `<label>${tr(title)}${key === "notes" ? `<textarea name="notes">${escapeText(draft.notes)}</textarea>` : `<input name="${key}" value="${escapeText(draft[key])}">`}</label>`,
          )
          .join(
            "",
          )}<button class="btn orange">${tr("Vaata päring üle|Review request|Tarkista pyyntö")}${arrow()}</button></form>`
  }</section>`;
}
function render() {
  let [, code, target = "", item = ""] = location.hash.split("/"),
    previous = page,
    oldSub = sub;
  lang = Math.max(0, codes.indexOf(code));
  page = target;
  sub = item;
  let same = previous === page && oldSub === sub;
  let position = scrollY;
  if (page === "quote" && !same) {
    if (/^p[0-3]$/.test(sub))
      Object.assign(draft, { service: 0, project: +sub[1], industry: "" });
    if (/^s[0-3]$/.test(sub)) draft.service = +sub[1];
    if (/^use[0-3]$/.test(sub))
      Object.assign(draft, { service: 0, industry: +sub[3], project: "" });
    if (sub === "fit")
      Object.assign(draft, { service: 2, size: dimensions.join(" × ") });
    preserve();
    if (sub !== "review" && sub !== "edit") {
      sub = "edit";
      history.replaceState(null, "", url("quote/edit"));
    }
  }
  document.documentElement.lang = codes[lang];
  document.title =
    "Hanmet OÜ — " +
    tr(
      nav[routes.indexOf(page)] ||
        (page === "quote"
          ? quote
          : "Konveierid ja tööstusseadmed|Conveyors and industrial equipment|Kuljettimet ja teollisuuslaitteet"),
    );
  find("header").innerHTML = header();
  main.innerHTML =
    page === "services"
      ? /^[0-3]$/.test(sub)
        ? detail(false)
        : serviceList() + technical() + applications()
      : page === "projects"
        ? /^[0-3]$/.test(sub)
          ? detail(true)
          : gallery()
        : page === "production"
          ? check() +
            stats() +
            `<section class="pad">${link("services/1", services[1][0], "textlink", arrow())}</section>`
          : page === "company"
            ? company()
            : page === "contact"
              ? contact()
              : page === "quote"
                ? rfq()
                : home();
  find("footer").innerHTML =
    `${logo(true)}<div>${phone}${mail("info")}</div>${map}${linkedin}`;
  if (find(".fit")) measure();
  main.focus({ preventScroll: true });
  scrollTo(0, same ? position : 0);
}
function refresh(selector, markup, focus) {
  find(selector).outerHTML = markup;
  find(focus)?.focus({ preventScroll: true });
}
document.addEventListener("click", async (event) => {
  const control = event.target.closest("button");
  if (!event.target.closest("details")) find("details").open = false;
  if (event.target.closest("a")) {
    find("nav").classList.remove("open");
    find("#menu").setAttribute("aria-expanded", "false");
    find("details").open = false;
  }
  const spot = event.target.closest(".technical [data-hotspot]");
  if (spot) find('[data-part="' + spot.dataset.hotspot + '"]').click();
  if (!control) return;
  let data = control.dataset;
  if (control.id === "menu")
    control.setAttribute("aria-expanded", find("nav").classList.toggle("open"));
  if (data.scroll !== undefined)
    find(".technical").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  if (data.slide) {
    slide = (slide + Number(data.slide) + 4) % 4;
    find(".slider").innerHTML = slider();
    find(`[data-slide="${data.slide}"]`).focus({ preventScroll: true });
  }
  if (data.chain || data.part) {
    if (data.chain) chain = +data.chain;
    else part = +data.part;
    refresh(
      ".technical",
      technical(),
      data.chain ? `[data-chain="${chain}"]` : `[data-part="${part}"]`,
    );
  }
  if (data.choice) {
    choice = +data.choice;
    refresh(".muted.split", applications(), `[data-choice="${choice}"]`);
  }
  if (data.copy !== undefined) {
    try {
      await navigator.clipboard.writeText(summaryText());
      control.textContent = tr("Kopeeritud|Copied|Kopioitu");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(find("pre"));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      control.textContent = tr("Kopeeri valik|Copy selection|Kopioi valinta");
    }
  }
});
document.addEventListener("input", ({ target }) => {
  if (target.dataset.dim) {
    dimensions[target.dataset.dim] = target.value;
    measure();
  }
  if (target.form) {
    draft[target.name] =
      target.name === "service" ? +target.value : target.value;
    preserve();
    if (target.name === "service") refresh(".rfq", rfq(), "[name=service]");
  }
});
document.addEventListener("submit", (event) => {
  event.preventDefault();
  location.hash = url("quote/review");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (find("details").open) find("summary").focus();
    find("details").open = false;
    if (find("#menu").getAttribute("aria-expanded") === "true") {
      find("nav").classList.remove("open");
      find("#menu").setAttribute("aria-expanded", false);
      find("#menu").focus();
    }
  }
});
window.addEventListener("hashchange", render);
render();

function modelStill(isChain) {
  const name = isChain ? "Kettkonveier|Chain conveyor|Ketjukuljetin" : "Kruvikonveier|Screw conveyor|Ruuvikuljetin";
  return `<img class="machine-render" src="assets/${isChain ? 'chain' : 'screw'}.webp" alt="${tr(name)} · 3D" width="1102" height="656">`;
}
