const repeat = (count, fn) =>
  Array.from({ length: count }, (_, index) => fn(index)).join("");
const parts = [
  [
    "Ajam|Drive|Käyttölaite",
    "Reduktoriga mootor määrab liikumiskiiruse ja pöördemomendi.|The geared motor sets speed and torque.|Vaihdemoottori määrää nopeuden ja vääntömomentin.",
  ],
  [
    "Kruvi|Screw|Ruuvi",
    "Spiraali samm ja läbimõõt mõjutavad materjali etteannet.|Spiral pitch and diameter affect feed rate.|Kierteen nousu ja halkaisija vaikuttavat syöttöön.",
  ],
  [
    "Renn|Trough|Kouru",
    "Renn suunab materjali väljalaskeni ja toetab seadme osi.|The trough guides material to discharge and supports the assembly.|Kouru ohjaa materiaalin poistoon ja tukee rakennetta.",
  ],
  [
    "Kett ja kaabitsad|Chain and flights|Ketju ja kolat",
    "Keti küljes olevad kaabitsad liigutavad materjali mööda renni.|Chain-mounted flights move material along the trough.|Ketjun kolat kuljettavat materiaalia kourua pitkin.",
  ],
];
function blueprint(chain, part) {
  let orange = "#ff682b",
    graph = "#1c2021",
    highlight = (id) => (id === part ? orange : "#d5dad9");
  return `<svg class="drawing" viewBox="0 0 760 360" fill="none" stroke="#c5cccc" stroke-width="1.25" stroke-linejoin="round" aria-hidden="true">
<g transform="translate(15 153) skewY(-11)"><path stroke-dasharray="9 5 2 5" opacity=".6" d="M0 109H729M153 0V260M657 0V260"/>
<path d="M120 38H620L708 88V206H209L120 155Z" fill="${graph}"/><path d="M120 38L207 89H708M120 42H620L708 93M620 38V155H120M620 155L708 206M130 49H620M130 60H620"/>
${repeat(4, (idx) => `<path d="M${235 + idx * 140} 190v60h38v-7h-24v-53z"/>`)}
<g stroke="${highlight(1)}">${chain ? `<path d="M155 90H665V155H155Z"/>${repeat(23, (idx) => `<g transform="translate(${156 + idx * 22} 102)"><rect width="24" height="12" rx="6" fill="${graph}"/><circle cx="6" cy="6" r="3"/>${idx % 3 ? "" : '<path d="M0 0l-38 -24v15l83 53v-16z" fill="#272d2e"/>'}</g>`)}` : `<path fill="${graph}" d="M150 96H661V123H150Z"/><path d="M150 100H661M150 117H661"/>${repeat(9, (idx) => `<g transform="translate(${167 + idx * 53} 109)"><path fill="${graph}" d="M-8-13C-26-57 5-66 32-33S76 65 45 55L36 52C64 51 38-10 10-13Z"/><path d="M-5-13C-23-55 5-61 30-31S71 62 42 54M0 13C12 39 25 52 40 53M6 13C14 32 28 46 39 47"/></g>`)}`}</g>
<g stroke="${highlight(2)}" fill="${graph}"><path d="M209 147H708V207H209L120 156V38L209 89Z"/><path d="M209 147V207M209 154H708M209 197H708M209 202H708M126 49L202 93V193L126 151Z"/>${repeat(19, (idx) => `<circle cx="${218 + idx * 26.5}" cy="151" r="1.65"/>`)}${repeat(5, (idx) => `<path d="M${222 + idx * 116} 154v43h8v-43z"/>`)}</g>
<g stroke="${highlight(0)}" fill="${graph}"><ellipse cx="160" cy="116" rx="33" ry="45" transform="rotate(-24 160 116)"/><path d="M138 84h21l22 20v43l-12 12h-38l-25-18V96Z"/><path d="M106 96h45l18 17v46M151 96l10-10M169 113l12-9"/><circle cx="151" cy="128" r="11"/><circle cx="151" cy="128" r="6"/><ellipse cx="108" cy="120" rx="17" ry="31"/><path d="M33 95h70a15 25 0 010 50H33Z"/>${repeat(10, (idx) => `<path d="M38 ${98 + idx * 4.9}h60"/>`)}<ellipse cx="34" cy="120" rx="15" ry="25"/><ellipse cx="34" cy="120" rx="11" ry="20"/>${repeat(7, (idx) => `<path d="M27 ${108 + idx * 4}h14"/>`)}<path d="M54 95V82h24l7 5v8M54 82l6-4h23l2 9"/></g></g>
${[
  [100, 249, 58, 155],
  [394, 169, 452, 50],
  [608, 211, 672, 295],
]
  .map(
    ([fromX, fromY, toX, toY], idx) =>
      `<g class="callout" data-hotspot="${idx}" stroke="${highlight(idx)}"><circle cx="${toX + 16}" cy="${toY - 9}" r="30" fill="transparent" stroke="none"/><circle cx="${fromX}" cy="${fromY}" r="26" fill="transparent" stroke="none"/><path d="M${fromX} ${fromY}L${toX} ${toY}h42"/><circle cx="${fromX}" cy="${fromY}" r="5" fill="${highlight(idx)}"/><text stroke="none" fill="${highlight(idx)}" x="${toX + 8}" y="${toY - 9}" font-family="Plex" font-size="16">0${idx + 1}</text></g>`,
  )
  .join("")}</svg>`;
}
function chamber() {
  return `<svg viewBox="0 0 640 320" class="chamber" stroke="currentColor" stroke-width="1.3" fill="none"><path d="M69 95L465 35L569 87V218L173 278L69 226Z" fill="#242829"/><path d="M69 95L173 147V278M173 147L569 87M465 35V166L69 226M465 166L569 218"/>${repeat(9, (idx) => `<path opacity=".45" d="M${109 + idx * 39} ${89 - idx * 5.91}l104 52v131"/>`)}<path id="piece" fill="#ff651e66" stroke="#ff7336" stroke-width="2"/><path stroke="#ff7336" d="M69 79V69L465 9v10M55 95H44V226h11M69 240v9l104 52v-9"/><g stroke="none" fill="white" font-size="17"><text x="240" y="34" transform="rotate(-8 240 34)">18 m</text><text x="32" y="192" transform="rotate(-90 32 192)">${tr("4,1|4.1|4,1")} m</text><text x="85" y="278" transform="rotate(26 85 278)">${tr("4,5|4.5|4,5")} m</text></g></svg>`;
}
