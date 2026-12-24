let lang = 0;
const tr = (text) => text.split("|")[lang] ?? text;
const nav = [
  "Teenused|Services|Palvelut",
  "Tehtud tööd|Projects|Projektit",
  "Tootmine|Production|Tuotanto",
  "Ettevõte|Company|Yritys",
  "Kontakt|Contact|Yhteystiedot",
];
const quote = "Küsi pakkumist|Request a quote|Pyydä tarjous",
  more = "Vaata lähemalt|View details|Lue lisää",
  back = "Tagasi|Back|Takaisin";
const services = [
  [
    "Konveierid|Conveyors|Kuljettimet",
    "Valmistame kruvi- ja kettkonveiereid puistematerjali teisaldamiseks. Lähtume teie joonistest või projekteerime seadme vastavalt tootmisliinile.|We make screw and chain conveyors for bulk handling. We can work from your drawings or design a unit around your production line.|Valmistamme ruuvi- ja ketjukuljettimia irtotavaran siirtoon. Käytämme piirustuksianne tai suunnittelemme laitteen linjallenne.",
    "Valikul arvestame materjali niiskust, tüki suurust, tootlikkust ja tõusunurka. Täpsustame liitumiskohad ning hoolduseks vajaliku ruumi.|Selection depends on moisture, particle size, throughput and inclination. We check interface points and access for maintenance.|Valintaan vaikuttavat kosteus, raekoko, kapasiteetti ja nousukulma. Tarkistamme liitäntäkohdat ja huoltotilan.",
    "Materjal, tootlikkus, teekonna pikkus ja kõrguste vahe.|Material, throughput, conveying distance and elevation change.|Materiaali, kapasiteetti, siirtomatka ja korkeusero.",
  ],
  [
    "Metallitööd|Metal fabrication|Metallityöt",
    "Valmistame detaile ja keevitatud koostusid tellija jooniste järgi. Saeme, puurime ja painutame metalli CNC-painutuspingil.|We make parts and welded assemblies from customer drawings. We saw, drill and bend metal on a CNC press brake.|Valmistamme osia ja hitsattuja kokoonpanoja asiakkaan piirustuksista. Sahaamme, poraamme ja taivutamme CNC-särmäyspuristimella.",
    "Painutuspikkus kuni 3000 mm, pressimisjõud 220 t. MIG-, MAG-, TIG- või MMA-keevituse valime vastavalt materjalile ja ühendusele.|Bending length up to 3000 mm, press force 220 t. We select MIG, MAG, TIG or MMA welding to suit the material and joint.|Taivutuspituus enintään 3000 mm, puristusvoima 220 t. Valitsemme MIG-, MAG-, TIG- tai puikkohitsauksen materiaalin ja liitoksen mukaan.",
    "Joonis, materjali mark, paksus, tolerantsid ja kogus.|Drawing, material grade, thickness, tolerances and quantity.|Piirustus, materiaalilaatu, paksuus, toleranssit ja määrä.",
  ],
  [
    "Pinnatöötlus|Surface finishing|Pintakäsittely",
    "Haavelpuhastame ja märgvärvime terasdetaile ning suuri koostusid. Puhastus eemaldab rooste ja vana pinnakatte enne värvimist.|We shot blast and wet paint steel parts and large assemblies. Blasting removes rust and old coatings before painting.|Raepuhallamme ja märkämaalaamme teräsosia ja suuria kokoonpanoja. Puhallus poistaa ruosteen ja vanhan pinnoitteen.",
    "Enne töö alustamist lepime kokku pinna ettevalmistuse, värvisüsteemi, tooni ja kaitstavad pinnad. Kontrollime ka tõstmise võimalusi.|We agree on preparation, coating system, colour and masking, and check lifting requirements before work begins.|Sovimme esikäsittelystä, maalausjärjestelmästä, sävystä ja suojattavista pinnoista sekä tarkistamme nostotarpeet.",
    "Gabariidid, kaal, pinna seisukord ja soovitud viimistlus.|Overall dimensions, weight, surface condition and finish.|Ulkomitat, paino, pinnan kunto ja toivottu viimeistely.",
  ],
  [
    "Paigaldus ja hooldus|Installation & service|Asennus ja huolto",
    "Paigaldame ja hooldame nii Hanmeti kui ka teiste tootjate tööstusseadmeid.|We install and service industrial equipment from Hanmet and other manufacturers.|Asennamme ja huollamme Hanmetin ja muiden valmistajien teollisuuslaitteita.",
    "Paigaldusel täpsustame kinnitused ja ühendused olemasoleva liiniga. Hoolduseks kirjeldage kulumist, müra või muid muutusi ning ligipääsu seadmele.|For installation we review mountings and connections to your line. For service, describe wear, noise or other changes and access to the equipment.|Asennusta varten tarkistamme kiinnitykset ja liitännät linjaan. Kuvaile huoltoa varten kulumat, äänet tai muut muutokset sekä pääsy laitteelle.",
    "Seadme tüüp, asukoht, töö kirjeldus ja fotod.|Equipment type, location, scope and photos.|Laitetyyppi, sijainti, työn kuvaus ja kuvat.",
  ],
];
const projects = [
  [
    "Kruvikonveier D400|D400 screw conveyor|Ruuvikuljetin D400",
    "Pöörlev kruvi liigutab puistematerjali mööda renni etteandekohast väljalaskeni.|A rotating screw moves bulk material along a trough from inlet to discharge.|Pyörivä ruuvi kuljettaa irtotavaran kourua pitkin syötöstä poistoon.",
    "Materjal, vooluhulk ja avade vahekaugus.|Material, flow rate and distance between openings.|Materiaali, virtaus ja aukkojen välimatka.",
  ],
  [
    "D400 konveierikruvid|D400 conveyor screws|D400-kuljetinruuvit",
    "Võllile kinnitatud spiraal kannab pöördemomendi üle materjalile. Asenduskruvi peab sobima renni ja ajamiga.|The spiral on the shaft transmits torque to the material. A replacement screw must match the trough and drive.|Akseliin kiinnitetty kierre siirtää vääntömomentin materiaaliin. Vaihtoruuvin on sovittava kouruun ja käyttölaitteeseen.",
    "Läbimõõt, samm, pöörlemissuund ja võlliotste joonis.|Diameter, pitch, rotation and shaft-end drawing.|Halkaisija, nousu, pyörimissuunta ja akselin päiden piirustus.",
  ],
  [
    "Võllita kruvikonveieri sektsioonid|Shaftless screw conveyor sections|Akselittoman ruuvikuljettimen osat",
    "Keskvõllita spiraal jätab ruumi kiulisele või kleepuvale materjalile. Sektsioonid moodustavad ühtse transporditee.|A shaftless spiral leaves room for fibrous or sticky material. Sections join to form a continuous conveying path.|Akseliton kierre jättää tilaa kuituiselle tai tahmealle aineelle. Osat muodostavat yhtenäisen siirtoreitin.",
    "Materjali niiskus, sektsiooni pikkus ja ühenduste mõõdud.|Moisture, section length and connection dimensions.|Kosteus, osan pituus ja liitäntämitat.",
  ],
  [
    "Kettkonveieri sektsioon|Chain conveyor section|Ketjukuljettimen osa",
    "Keti külge kinnitatud kaabitsad veavad materjali mööda renni põhja. Sektsioon juhib ketti ja ühendab liini osi.|Flights attached to the chain drag material along the trough floor. The section guides the chain and joins the line.|Ketjuun kiinnitetyt kolat vetävät materiaalia kourun pohjaa pitkin. Osa ohjaa ketjua ja yhdistää linjan osat.",
    "Keti samm, renni laius, koormus ja liitejoonis.|Chain pitch, trough width, load and interface drawing.|Ketjujako, kourun leveys, kuorma ja liitospiirustus.",
  ],
];
const industry = [
  [
    "Puidutööstuse aspiratsioon|Wood waste extraction|Puuntyöstön purunpoisto",
    "Kaardistage väljavõtukohad ja pikimate laastude mõõt. Kettkonveier saab koguda jäätmeid mitmest punktist.|Map pickup points and the longest chips. A chain conveyor can collect waste from multiple points.|Merkitse poistokohdat ja pisimpien lastujen mitat. Ketjukuljetin voi kerätä jätettä useasta kohdasta.",
    1,
  ],
  [
    "Saepuru ladustamine|Sawdust storage|Sahanpurun varastointi",
    "Silo täitmisel ja tühjendamisel mõjutab kruvi valikut saepuru niiskus ja puistetihedus. Märkige ka tipukoormus.|For silo filling and discharge, moisture and bulk density guide screw selection. Include peak flow.|Siilon täytössä ja tyhjennyksessä kosteus ja irtotiheys vaikuttavat ruuvin valintaan. Ilmoita huippuvirtaus.",
    0,
  ],
  [
    "Kütuse etteanne|Energy & fuel feed|Polttoaineen syöttö",
    "Hakke etteandel katlamajja kirjeldage kütuse fraktsiooni, niiskust ja soovitud etteandekiirust.|For boiler fuel feed, specify chip size range, moisture and feed rate.|Ilmoita kattilaan syötettävän hakkeen palakoko, kosteus ja syöttönopeus.",
    1,
  ],
  [
    "Ehitusmaterjalid|Building materials|Rakennusmateriaalit",
    "Pulbri ja graanulite puhul täpsustage abrasiivsus ja tolmamise piirangud, et valida renni materjal ja kate.|For powders and granules, specify abrasiveness and dust limits to guide trough and cover selection.|Jauheiden ja rakeiden kuluttavuus ja pölyrajat ohjaavat kourun materiaalin ja kannen valintaa.",
    0,
  ],
];
const capability = [
  "Tootmisterritoorium|Site area|Tontti",
  "Tootmispind|Production area|Tuotantotila",
  "Viimistlus ja montaaž|Finishing and assembly|Viimeistely ja kokoonpano",
  "CNC-painutus|CNC bending|CNC-särmäys",
  "Keevitus|Welding|Hitsaus",
  "Mehaaniline töötlus|Machining|Koneistus",
];
