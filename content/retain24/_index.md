---
title: "Retain24 / Awardit – cyberangrepp mot presentkortssystem"
date: 2026-12-30
description: "Verifierat händelseförlopp om dataintrånget, presentkortens tillgänglighet, berörda verksamheter och återställningen."
---

# Cyberangrepp mot Retain24 / Awardit

**Rapportversion 1.01 · 30 december 2026**

## Sammanfattning

Retain24, som tillhandahåller presentkortssystem inom Awardit, drabbades av ett dataintrång i slutet av november 2026. Sedan den 1 december har köp, inlösen och saldokontroller för många presentkort varit störda. Den 30 december har störningen pågått i cirka 29 dygn räknat från den första dokumenterade driftstörningen. Delar av systemet fungerar åter, men många tidigare utfärdade kort måste få nya koder innan de kan användas.

Omkring 130 butikskedjor uppges använda Retain24. Detta beskriver leverantörens uppgivna kundbas, inte ett självständigt verifierat antal drabbade kedjor eller dataintrång hos varje kund. Händelsen har påverkat julhandeln i flera länder. [Aftonbladet, 3 december](https://www.aftonbladet.se/minekonomi/a/pMAKqo/presentkort-oanvandbara-efter-hackerattack), [Sveriges Radio, Ekot](https://www.sverigesradio.se/artikel/presentkort-fortsatt-obrukbara-efter-it-attack), [Cash IT](https://status.cash-it.se/).

**Driftstatus:** delvis återställd. Nordstan anger preliminärt januari 2027 för sin presentkortstjänst. Dormy uppger den 30 december att en utbytestjänst planeras att lanseras stegvis i början av januari. Inget exakt datum för full återställning är känt.

## Händelseförlopp

| Datum (svensk tid) | Belagd händelse | Källa |
|---|---|---|
| Slutet av november 2026 | Dataintrång enligt efterföljande rapportering; exakt tidpunkt okänd. | [Ekot](https://www.sverigesradio.se/artikel/presentkort-fortsatt-obrukbara-efter-it-attack) |
| 1 december, 14.48 | Cash IT registrerar driftstörning hos Awardit/Retain24. | [Cash IT](https://status.cash-it.se/) |
| 3 december | Retain24:s vd Peder Ålenius bekräftar obehörig åtkomst till presentkortsinformation. | [Aftonbladet](https://www.aftonbladet.se/minekonomi/a/pMAKqo/presentkort-oanvandbara-efter-hackerattack) |
| 4 december, 08.19 | Cash IT anger att försäljning och inlösen av kort är otillgängliga. | [Cash IT](https://status.cash-it.se/) |
| 11 december | Gränsdatum för återupptagen utgivning av fungerande kort hos flera handlare. Jernia hade angett detta som preliminärt återstartsmål för mValue. | [Jernia](https://www.jernia.no/info-om-gavekort), [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| 15 december | Granit informerar om nya fungerande digitala kort men fortsatt spärr för äldre kort. | [Granit](https://help.granit.com/sv-SE/support/solutions/articles/103000005483-viktig-information-om-presentkort) |
| 17 december | Nordstan flyttar den preliminära återstarten till januari 2027. | [Nordstan](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort) |
| 21 december | GoGift publicerar uppdaterad information om kodbyte för berörda varumärken i fem länder. | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| 30 december | Dormy anger stegvis lansering av växlingstjänsten i början av januari. | [Dormy](https://www.dormy.com/sv/information-om-presentkort-pa-dormy) |

## Teknisk status och rotorsak

| Fråga | Status |
|---|---|
| Obehörig åtkomst | Bekräftad av Retain24:s vd. |
| Tidigare miljö | Enligt Nordstan och Blomsterlandet har berörd miljö isolerats. |
| Ny produktionsmiljö | Har etablerats enligt företagens kundinformation; övervakning och säkerhetskontroller har förstärkts. |
| Tidigare utfärdade presentkort | Berörda koder ska ersättas med nya, som säkerhetsåtgärd. Exakt omfattning varierar mellan handlare. |
| Utbytestjänst | Under utveckling. Dormy beskriver BankID-baserat kodbyte av fysiska kort och stegvis lansering i början av januari. |
| Intrångspunkt, sårbarhet, CVE och angripare | Okänt. |
| Exfiltration av full databas eller presentkortskoder | Okänt; kravet på kodbyte är inte i sig bevis på att koder kopierats. |
| Manipulerade saldon eller inlösta kort av obehöriga | Okänt. |
| Ransomware, utpressning, lösensumma | Okänt; ingen verifierad uppgift hittad. |

Källor: [Aftonbladet](https://www.aftonbladet.se/minekonomi/a/pMAKqo/presentkort-oanvandbara-efter-hackerattack), [Nordstan](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort), [Blomsterlandet](https://www.blomsterlandet.se/presentkort/Aktuell-information), [Dormy](https://www.dormy.com/sv/information-om-presentkort-pa-dormy), [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus).

## Personuppgifter och myndighetsanmälningar

Jula uppger att obehöriga fått tillgång till personuppgifter för presentkortsköp, inklusive namn, telefonnummer, e-postadresser och hälsningar. Företaget har underrättat identifierade berörda kunder och anmält händelsen till IMY. Betalningsuppgifter uppges inte vara berörda. Blomsterlandet anger att kontaktuppgifter och i vissa fall hälsningar berörs. Antal berörda personer, mängd kopierad information och eventuellt missbruk är okänt. Något publicerat IMY-beslut har inte verifierats.

Källor: [Jula](https://www.jula.se/kundservice/796-information-om-sakerhetsincident-hos-julas-presentkortsleverantor/), [Blomsterlandet](https://www.blomsterlandet.se/presentkort/Aktuell-information).

## Berörda verksamheter och återställning

| Verksamhet | Bekräftad påverkan / senaste kända besked | Källa |
|---|---|---|
| Nordstan | Köp, inlösen och saldokontroll av köpcentrumets gemensamma kort stoppade; preliminär återstart i januari. | [Kundinformation](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort) |
| Dormy | Nya digitala kort tillgängliga; kort före 11 december behöver ny kod. Utbytestjänsten planeras börja lanseras i januari. | [Kundinformation](https://www.dormy.com/sv/information-om-presentkort-pa-dormy) |
| Blomsterlandet | Nya fysiska kort från 11 december och nya digitala kort från 21 december går enligt bolaget att använda i butik; tidigare kort behöver ny kod. | [Kundinformation](https://www.blomsterlandet.se/presentkort/Aktuell-information) |
| Granit | Nya digitala kort fungerar enligt besked 15 december; äldre kort otillgängliga och fysisk försäljning då pausad. | [Kundinformation](https://help.granit.com/sv-SE/support/solutions/articles/103000005483-viktig-information-om-presentkort) |
| Jula | Presentkortstjänsten har stängts som säkerhetsåtgärd; personuppgiftsexponering bekräftad. | [Kundinformation](https://www.jula.se/kundservice/796-information-om-sakerhetsincident-hos-julas-presentkortsleverantor/) |
| Jernia (Norge) | Presentkortsfunktioner pausade; ny miljö etablerad enligt företaget. | [Kundinformation](https://www.jernia.no/info-om-gavekort) |
| Coop | Fortsatta problem enligt presschef efter jul. | [Ekot](https://www.sverigesradio.se/artikel/presentkort-fortsatt-obrukbara-efter-it-attack) |
| GoGift | Berörda äldre presentkort från utvalda varumärken behöver bytas. Digitala kort före 1 december och fysiska före 11 december anges som berörda i beskedet 21 december. | [Driftstatus](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |

### Varumärken i GoGifts driftbesked

GoGift namnger följande varumärken (granskad 30 december, besked daterat 21 december). Listan är en källbelagd förteckning över berörda presentkort i GoGifts sortiment, inte över separata dataintrång hos varumärkenas interna system.

- **Sverige:** Akademibokhandeln, Albrekts Guld, Bik Bok, Bokus, Carlings, Cervera, Clas Ohlson, Coolstuff, Cubus, Designtorget, Din Sko, Dressmann, EM Home, Gateau, Gekås Ullared, Glitter, Granngården, Guldfynd, Hallbergs Guld, Interflora, Jula, Junkyard, K-Bygg, Levi's, McDonald's, Mio, My Fashion, Naturkompaniet, Panduro Hobby, Plantagen, RoyalDesign, Skopunkten, Smycka, Stadium, Stadium Outlet, Stjärnurmakarna, Svenska Spahotell, Team Sportia, Ticket, TUI, Volt, XL-BYGG, ZOO.se.
- **Norge:** Bik Bok, Carlings, Cervera, Clas Ohlson, Coolstuff, Cubus, Din Sko, Dressmann, Gekås Ullared, GetInspired, Glitter, Jernia, Jula, Junkyard, Levi's, McDonald's, My Fashion, Panduro Hobby, Plantasjen, RoyalDesign, Skopunkten, Stadium Outlet, Ticket, TUI, Volt.
- **Finland:** Bik Bok, Carlings, Clas Ohlson, Coolstuff, Cubus, Dressmann, Glitter, Junkyard, Levi's, McDonald's, My Fashion, Partioaitta, RoyalDesign, Stadium, Stadium Outlet, TUI, Volt.
- **Danmark:** Coolstuff, Glitter, McDonald's, Panduro Hobby, RoyalDesign, TUI.
- **Tyskland:** Coolstuff.

Källa: [GoGifts driftstatus](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus).

## Ekonomisk påverkan och konsumenter

### Offentliggjorda uppgifter och historiska jämförelsebelopp

| Mått | Belopp | Avgränsning |
|---|---:|---|
| Retain 24 Sverige AB, nettoomsättning 2025 | 26,007 mnkr | Juridiska personen, inte värdet på presentkorten. |
| Retain 24 Sverige AB, total omsättning 2025 | 26,040 mnkr | Inklusive 0,033 mnkr övrig omsättning. |
| Retain 24 Sverige AB, rörelseresultat 2025 | 12,692 mnkr | Före finansnetto; före intrånget. |
| Retain 24 Sverige AB, årets resultat 2025 | 0,861 mnkr | Efter bokslutsdispositioner och skatt; före intrånget. |
| Awardit, Giftcard-segmentets nettoomsättning 2024 | 334,137 mnkr | Hela koncernsegmentet, inte bara Retain24. |
| Awardit, Giftcard-segmentets EBITA 2024 | 26,568 mnkr | Hela koncernsegmentet. |
| Awardit, kortfristiga presentkortsskulder 31 december 2024 | 200,621 mnkr | Koncernens redovisade skuld, inte totalvärdet på alla kort som Retain24 tekniskt administrerar; inte dagens saldo. |
| Awardit, kortfristiga presentkortsskulder 31 december 2023 | 169,926 mnkr | Historisk jämförelse för koncernen. |
| Awardits köpeskilling för Retain24 vid tillträdet 2019 | 42 mnkr | Historiskt förvärvspris, inte dagens bolagsvärde eller incidentkostnad. |
| Svensk Handels prognos för svenska julklappsköp 2026 | 25 500 mnkr | Hela julklappsmarknaden, alla slags julklappar; prognos, inte utfallet. |

Källor: [Retain 24 Sverige AB:s bokslut, Allabolag](https://www.allabolag.se/bokslut/retain-24-sverige-ab/johanneshov/datautveckling-systemutveckling-programutveckling/2K22BEKI5YDOJ), [Awardits årsredovisning 2024, not 4, s. 39](https://awardit.com/wp-content/uploads/2025/04/Awardit-Group-AR-2024.pdf#page=40), [Awardits förvärvsmeddelande 1 oktober 2019](https://view.news.eu.nasdaq.com/view?id=b23208a5a7c7fb4853345d4817d390d2e&lang=sv), [Svensk Handels julrapport 2026](https://www.svenskhandel.se/rapporter/hogtider/julrapport-2026/).

Gekås vd uppgav den 16 december att varuhusets normala presentkortsförsäljning i december ligger på miljonbelopp. Någon precis siffra, verifierad förlust eller uppgift om hur stor del som kan tas igen har inte offentliggjorts i den granskade källan. SvD rapporterar den 30 december att Naturkompaniet och Panduro upplevt negativ försäljningspåverkan, men anger inte belopp. [Aftonbladet, 16 december](https://www.aftonbladet.se/nyheter/a/Vx111r/ullareds-vd-om-presentkortskaoset-efter-hackerattacken-mot-retain24), [SvD, 30 december](https://www.svd.se/a/QrxeWR/problem-med-presentkort-efter-it-attack-drar-ut-pa-tiden).

### Modellberäkningar – uttryckligen inte uppmätta skador

**Faktiskt spärrat saldo, missad försäljningsvolym och slutlig incidentkostnad är okända.** Följande räkneexempel visar vad olika antaganden skulle innebära i kronor. Låg/mitten/hög betyder tre valda scenarier, inte statistiska konfidensgränser, verifierade minimi- eller maxbelopp eller en bedömning av vilket utfall som är mest sannolikt. Parametrarna uppdateras när källbelagda data tillkommer.

#### 1. Värde på befintliga presentkort som tillfälligt inte går att använda

| Antagande | Låg | Mitten | Hög |
|---|---:|---:|---:|
| Antal berörda kort med kvarstående saldo (antaget) | 100 000 | 500 000 | 1 000 000 |
| Genomsnittligt kvarstående saldo (antaget) | 300 kr | 500 kr | 700 kr |
| Beräknat tillfälligt otillgängligt värde | **30 mnkr** | **250 mnkr** | **700 mnkr** |

Formel: antal spärrade kort × genomsnittligt kvarstående saldo. Antal och genomsnitt är valda för känslighetsanalysen och saknar offentlig mätning. Awardits historiska koncernskuld på 200,6 mnkr är bara en jämförelsepunkt; den används inte som en uppskattning av Retain24:s spärrade saldo. Enligt [Awardits produktinformation](https://awardit.com/presentkort/) går intäkterna från handlarens egen presentkortsförsäljning till handlaren medan plattformen administrerar värde och skuld. Spärrat saldo är inte en stöld, ny kostnad eller förlust för konsumenten om värdet bevaras.

#### 2. Störd försäljning av nya presentkort under julhandeln – svensk marknad

Utgångspunkt: Svensk Handels prognos om 25 500 mnkr för svenska julklappsköp 2026. De övriga procentsatserna är **egna illustrativa antaganden**, inte uppmätta marknadsandelar, säsongsdata eller faktisk avbrottsgrad. Modellen omfattar endast julklappsköp i Sverige; annan försäljning och övriga länder ingår inte.

| Antagande eller beräkning | Låg | Mitten | Hög |
|---|---:|---:|---:|
| Andel av julklappsbudgeten som annars skulle bli presentkort | 3 % | 5 % | 8 % |
| Retain24:s andel av denna kortvolym | 10 % | 20 % | 30 % |
| Andel av planerad kortvolym som hindras av störningen | 40 % | 65 % | 85 % |
| Hindrad presentkortsförsäljning | **30,6 mnkr** | **165,8 mnkr** | **520,2 mnkr** |
| Andel som antas bli permanent utebliven försäljning av varor/tjänster hos de berörda handlarna, i stället för förskjutning eller annat betalmedel | 10 % | 25 % | 40 % |
| Antagen täckningsgrad på denna försäljning | 20 % | 30 % | 40 % |
| Illustrativt uteblivet täckningsbidrag | **0,6 mnkr** | **12,4 mnkr** | **83,2 mnkr** |

Formler: 25 500 mnkr × presentkortsandel × Retain24-andel × hinderandel; därefter hindrad kortvolym × permanent utebliven försäljningsandel × täckningsgrad. Försäljning av ett kort är ett betalflöde, inte automatiskt omedelbar varuomsättning eller vinst. Kunder kan ha valt andra betalmedel, handlat andra produkter eller återkomma efter återstarten. Försäljningspåverkan kan också uppstå när tidigare kort inte löses in; den ingår inte i denna beräkning och ska inte utan vidare adderas. Faktiska omsättnings- och marginaleffekter för handlarna är okända.

#### 3. Leverantörens intäktsexponering och kostnader för återställning

Retain24:s nettoomsättning 2025 på 26,007 mnkr motsvarar i ett rent linjärt räkneexempel cirka 71 252 kr per kalenderdag, eller cirka 2,07 mnkr under 29 dygn (26,007 × 29/365). Det är ett historiskt jämförelsevärde, **inte** verifierat intäktsbortfall: licens- och andra avtalsintäkter kan löpa vidare, transaktionsvolymen kan vara säsongsberoende och 2026 års omsättning och ersättningsvillkor är okända. Om 20 %, 50 % respektive 80 % av det linjära jämförelsevärdet skulle utebli motsvarar det cirka 0,41, 1,03 respektive 1,65 mnkr. Detta är inte en avgränsning av koncernens möjliga skada.

| Illustrativt kostnadsscenario för arbete under cirka en månad | Låg | Mitten | Hög |
|---|---:|---:|---:|
| Leverantör: interna/externa tekniska, forensiska, projekt- och säkerhetsresurser | 6 × 120 h × 1 000 kr/h | 15 × 160 h × 1 400 kr/h | 30 × 200 h × 1 800 kr/h |
| Beräknat värde på leverantörens arbete | **0,72 mnkr** | **3,36 mnkr** | **10,8 mnkr** |
| Handlare: berörda verksamheter × extra kundservice-/administrationstimmar per verksamhet × kostnad/timme | 50 × 100 h × 400 kr | 80 × 300 h × 500 kr | 110 × 600 h × 600 kr |
| Beräknat värde på handlarnas arbete | **2,0 mnkr** | **12,0 mnkr** | **39,6 mnkr** |
| Sammanlagt illustrativt resursvärde, om arbetet inte överlappar | **2,72 mnkr** | **15,36 mnkr** | **50,4 mnkr** |

Antal resurser, arbetstimmar, verksamheter och timkostnader är egna antaganden och ska inte läsas som uppmätta bemanningsuppgifter eller konsultfakturor. Leverantörens resurser kan omfatta koncernpersonal och externa specialister, inte enbart anställda i det juridiska bolaget Retain 24 Sverige AB. Redan anställd personals arbetstid kan vara omprioriterad snarare än en extra kassakostnad.

Utbytesportalen kan därutöver medföra kostnader för identitetsverifiering, utskick och hantering av ersättningskoder. Räkneexempel: varje 100 000 utbyten kostar 0,5–3 mnkr vid antagen marginalkostnad 5–30 kr per utbyte. Det antagna priset är inte en uppgift om BankID:s faktiska pris. Detta får inte adderas till arbetskostnader om samma hantering redan ingår.

#### 4. Vad är fortfarande ekonomiskt okänt?

Det finns inga verifierade belopp i de granskade källorna för faktisk stöld, bedrägerier, inlösen av äldre koder av obehöriga, kundkompensation, försäkringsersättning, avtalsviten, juridiska kostnader, myndighetssanktioner eller slutlig återställningskostnad. Inte heller antal spärrade kort, verkligt kvarstående saldo, 2026 års transaktionsvolym eller berörda handlares faktiska decemberförsäljning är känt. Inget av scenarierna kan därför användas som en fastställd totalskada. De olika måtten (spärrat saldo, hindrad försäljning, uteblivet täckningsbidrag, intäktsbortfall och resursvärde) får inte summeras till en skadesiffra.

### Konsumenter och kortens värde

Retain24:s bedömning, återgiven av kunder, är att kortens värde ska vara bevarat. GoGift uppger att ersättningskoden ska ha samma återstående värde och giltighet. Nordstan och Granit anger att de förlänger giltigheten för berörda kort; kontrollera respektive handlares aktuella villkor.

Den som berörs bör spara kortet eller det ursprungliga digitala utskicket och invänta instruktioner från utfärdaren. Med anledning av personuppgiftsexponeringen bör kunder vara uppmärksamma på vilseledande meddelanden om kodbyte. [Jula](https://www.jula.se/kundservice/796-information-om-sakerhetsincident-hos-julas-presentkortsleverantor/), [Nordstan](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort), [Granit](https://help.granit.com/sv-SE/support/solutions/articles/103000005483-viktig-information-om-presentkort), [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus).

## Samlad bedömning

Den separata återstarten av utgivning och bytet av äldre koder visar att återställningen inte är begränsad till att starta om infrastrukturen. Ny miljö, spärrade äldre koder och utbytesprocess är dokumenterade säkerhetsåtgärder. Exakt varför kodbytet krävs utöver den uppgivna förebyggande säkerhetsåtgärden är fortfarande okänt. Uppgifterna utgör inte belägg för stulna saldon, fullständig databasexfiltration eller ransomware.

Full återställning är inte bekräftad. Kundspecifika besked måste hållas isär från leverantörens övergripande driftstatus.
