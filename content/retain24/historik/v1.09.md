---
title: "Retain24 / Awardit – cyberangrepp mot presentkortssystem"
date: 2027-01-01
description: "Verifierat händelseförlopp om dataintrånget, presentkortens tillgänglighet, berörda verksamheter och återställningen."
---

# Cyberangrepp mot Retain24 / Awardit

**Rapportversion 1.09 · 1 januari 2027**

## Sammanfattning

Retain24, som tillhandahåller presentkortssystem inom Awardit, drabbades av ett dataintrång i slutet av november 2026. Sedan den 1 december har köp, inlösen och saldokontroller för många presentkort varit störda. Den 1 januari har störningen pågått i cirka 31 dygn räknat från den första dokumenterade driftstörningen. Delar av systemet fungerar åter, men många tidigare utfärdade kort måste få nya koder innan de kan användas.

Omkring 130 butikskedjor uppges använda Retain24. Detta beskriver leverantörens uppgivna kundbas, inte ett självständigt verifierat antal drabbade kedjor eller dataintrång hos varje kund. Händelsen har påverkat julhandeln i flera länder. [Aftonbladet, 3 december](https://www.aftonbladet.se/minekonomi/a/pMAKqo/presentkort-oanvandbara-efter-hackerattack), [Sveriges Radio, Ekot](https://www.sverigesradio.se/artikel/presentkort-fortsatt-obrukbara-efter-it-attack), [Cash IT](https://status.cash-it.se/).

**Driftstatus:** delvis återställd. Nordstan anger preliminärt januari 2027 för sin presentkortstjänst. Dormy uppger den 30 december att en utbytestjänst planeras att lanseras stegvis i början av januari. Burlöv Center anger preliminärt försäljning den 5 januari och betalning i butik den 15 januari, beroende på tester. GoGift anger sedan 30 december januari 2027 för kodbyte, jämfört med december i beskedet 21 december. Cash IT klassificerar fortfarande sin Retain24-integration som Major Outage den 1 januari. Inget exakt datum för full återställning av hela leverantörens system är känt.

## Händelseförlopp

| Datum (svensk tid) | Belagd händelse | Källa |
|---|---|---|
| Slutet av november 2026 | Dataintrång enligt efterföljande rapportering; exakt tidpunkt okänd. | [Ekot](https://www.sverigesradio.se/artikel/presentkort-fortsatt-obrukbara-efter-it-attack) |
| 1 december, 14.48 | Cash IT registrerar driftstörning hos Awardit/Retain24. | [Cash IT](https://status.cash-it.se/) |
| 3 december | Retain24:s vd Peder Ålenius bekräftar obehörig åtkomst till presentkortsinformation. | [Aftonbladet](https://www.aftonbladet.se/minekonomi/a/pMAKqo/presentkort-oanvandbara-efter-hackerattack) |
| 4 december, 08.19 | Cash IT anger att försäljning och inlösen av kort är otillgängliga. | [Cash IT](https://status.cash-it.se/) |
| 11 december | Gränsdatum för återupptagen utgivning av fungerande kort hos flera handlare. Jernia hade angett detta som preliminärt återstartsmål för mValue. | [Jernia](https://www.jernia.no/info-om-gavekort), [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| 15 december | Granit informerar om nya fungerande digitala kort men fortsatt spärr för äldre kort. | [Granit](https://help.granit.com/sv-SE/support/solutions/articles/103000005483-viktig-information-om-presentkort) |
| 14 december | Norli uppger att normal decemberförsäljning av presentkort är 5–10 mn NOK; digital försäljning återupptogs kortvarigt men pausades igen. | [Aftenposten](https://www.aftenposten.no/okonomi/i/g30Pp1/ti-dager-til-jul-gavekorttroebbelet-fortsetter) |
| 17 december | Nordstan flyttar den preliminära återstarten till januari 2027. | [Nordstan](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort) |
| 21 december | GoGift publicerar uppdaterad information om kodbyte för berörda varumärken i fem länder. | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| 30 december | Dormy anger stegvis lansering av växlingstjänsten i början av januari. | [Dormy](https://www.dormy.com/sv/information-om-presentkort-pa-dormy) |
| 30 december | GoGift flyttar prognosen för kodbyte från december till januari 2027. Panduro uppskattar minskad presentkortsförsäljning till cirka 85 procent. | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus), [SvD](https://www.svd.se/a/QrxeWR/problem-med-presentkort-efter-it-attack-drar-ut-pa-tiden) |

| 22 december | Globetrotter meddelar återstart för digital försäljning och inlösen av kort köpta från 12/12; äldre kort fortsatt spärrade. | [Globetrotter](https://support.globetrotter.de/hc/de/articles/41296559119506--Was-aktuell-m%C3%B6glich-ist-und-was-nicht) |

## Teknisk status och rotorsak

| Fråga | Status |
|---|---|
| Obehörig åtkomst | Bekräftad av Retain24:s vd. |
| Tidigare miljö | Enligt Nordstan och Blomsterlandet har berörd miljö isolerats. |
| Ny produktionsmiljö | Har etablerats enligt företagens kundinformation; övervakning och säkerhetskontroller har förstärkts. |
| Tidigare utfärdade presentkort | Berörda koder ska ersättas med nya, som säkerhetsåtgärd. Exakt omfattning varierar mellan handlare. |
| Utbytestjänst | Under utveckling. Dormy beskriver BankID-baserat kodbyte av fysiska kort och stegvis lansering i början av januari. Den 30/12 meddelade Dormy att planerat automatiskt byte av digitala koder vecka 51 inte genomförts; även dessa ska bytas via portalen. |
| Verifiering vid kodbyte | Blomsterlandet beskriver BankID eller annan stödd e-legitimation, befintlig kod och eventuell PIN samt i vissa fall foto eller kvitto. Tillgång till ursprunglig kontaktkanal kan underlätta digital verifiering. Externa säkerhetsexperter medverkar i kontrollerna enligt företaget. Tjänsten är ännu inte bekräftat öppnad. [Kundbesked](https://www.blomsterlandet.se/presentkort/Aktuell-information) |
| Intrångspunkt, sårbarhet, CVE och angripare | Okänt. |
| Exfiltration av full databas eller presentkortskoder | Okänt; kravet på kodbyte är inte i sig bevis på att koder kopierats. |
| Manipulerade saldon eller inlösta kort av obehöriga | Okänt. |
| Ransomware, utpressning, lösensumma | Okänt; ingen verifierad uppgift hittad. |

Källor: [Aftonbladet](https://www.aftonbladet.se/minekonomi/a/pMAKqo/presentkort-oanvandbara-efter-hackerattack), [Nordstan](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort), [Blomsterlandet](https://www.blomsterlandet.se/presentkort/Aktuell-information), [Dormy](https://www.dormy.com/sv/information-om-presentkort-pa-dormy), [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus).

## Personuppgifter och myndighetsanmälningar

Jula uppger att obehöriga fått tillgång till personuppgifter för presentkortsköp, inklusive namn, telefonnummer, e-postadresser och hälsningar. Företaget har underrättat identifierade berörda kunder och anmält händelsen till IMY. Betalningsuppgifter uppges inte vara berörda. Blomsterlandet anger att kontaktuppgifter och i vissa fall hälsningar berörs. Interflora har enligt sitt eget besked underrättat berörda kunder den 16 december. Finska Partioaitta uppger att e-postadresser, telefonnummer och hälsningar kan ha exponerats och att ärendet anmälts till finsk tillsynsmyndighet. [Interflora](https://www.interflora.se/presentkort-nedstangt), [Partioaitta](https://www.partioaitta.fi/asiakaspalvelu/lahjakortti/specialhairiotiedote/). Granit bekräftar att vissa e-postadresser berörs och uppger att anmälan till IMY gjorts; telefonnummer och hälsningar kan också ha berörts. [Granit](https://help.granit.com/sv-SE/support/solutions/articles/103000005483-viktig-information-om-presentkort). Globetrotter uppger att mottagares e-postadresser, telefonnummer och personliga hälsningar kan ha berörts. Företaget uppger att behöriga myndigheter underrättats, utan oberoende myndighetsbekräftelse. Inga indikationer på berörda betalningsuppgifter eller kundkonton och lösenord enligt företaget. [Globetrotter](https://support.globetrotter.de/hc/de/articles/41296559119506--Was-aktuell-m%C3%B6glich-ist-und-was-nicht). Antal berörda personer, mängd kopierad information och eventuellt missbruk är okänt. Något publicerat IMY-beslut har inte verifierats. Jernia uppger separat att ett intrång i egna system upptäcktes 10 december och att omkring 114 000 kontaktposter från kundklubben kopierats (namn, e-post och postadress). Företaget uppger anmälan till Datatilsynet. Samband med Retain24 är inte belagt och antalet ska inte räknas in i Retain24:s exponering. [Jernias besked 16 december](https://www.jernia.no/viktig-informasjon-om-datainnbrudd-hos-jernia).

Källor: [Jula](https://www.jula.se/kundservice/796-information-om-sakerhetsincident-hos-julas-presentkortsleverantor/), [Blomsterlandet](https://www.blomsterlandet.se/presentkort/Aktuell-information).

## Berörda verksamheter och återställning – kundregister

**70 namngivna verksamheter eller varumärken med belagd presentkortspåverkan:** 28 med egen kundinformation (K), 25 med individuellt belagd medieuppgift (M), 17 endast via distributörens lista (G). Därtill 46 historiska och 2 övriga Awardit-kundreferenser som bevakas separat. En rad motsvarar ett namn, inte nödvändigtvis en självständig juridisk kund; exempelvis kan flera varumärken tillhöra samma koncern. Plantagen/Plantasjen redovisas under respektive listat namn, inte som två bevisat oberoende kunder. GoGift är en distributör och räknas inte som en extra kedja. Tabellen är en öppen inventering, inte ett komplett verifierat register över de cirka 130 uppgivna kunderna.

**Källnivåer:** K = egen kundinformation; M = individuellt namngiven påverkan i media; G = kort i GoGifts sortiment omfattas. Marknader i kolumnen GoGift avser distributörens landlista, inte en verifiering av att samtliga butiker eller kort i landet är drabbade. Kundbeskedets land anges separat. Avsaknad av ny information är inte bevis på att stopp kvarstår. Datum är senaste belagda uppgift där datum finns; odaterade webbsidor granskade 30/12 2026.

**GoGifts besked 30/12 (uppdaterat från 21/12):** Utbytestjänsten väntas öppna i januari 2027, tidigare prognos december 2026 ([tidigare besked](https://gogift.dixa.help/sv/article/3d2e73-retain24-awardit-driftstatus)). digitala kort utgivna före 1/12 och fysiska före 11/12 enligt distributörens definition behöver ersättas. Nya kort från 11/12 anges normalt fungera. Kundernas egna spärrdatum och kanaler kan avvika. Källa: [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus). Detta visar inte att handlarens interna system utsatts för intrång.

### Individuell kundtabell

| Verksamhet / varumärke | GoGift-marknader | Källnivå och kundbeskedets land | Senast belagda funktion / prognos | Personuppgifter / anmälan | Belopp / kostnad | Källa |
|---|---|---|---|---|---|---|
| Akademibokhandeln | SE | K · SE | Kundbesked granskat 31/12: nya kort säljs endast online; kort från före december spärrade i butik och online. Fysiska kort ska verifieras och ersättas digitalt; digitala koder skickas successivt via e-post eller sms utan kundåtgärd. Utgångna kort under stoppet ersätts; saldo och giltighet kan inte kontrolleras. | Okänt | Okänt | [Kundbesked](https://help.akademibokhandeln.se/support/solutions/articles/101000604466-information-om-presentkort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Albrekts Guld | SE | M · SE | Presentkortssidan gav fel vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| ARK | – | M · NO | Fortfarande presentkortsproblem enligt norska medier 17/12. | Okänt | Okänt | [Medieuppgift](https://www.vg.no/nyheter/i/ezPMwR/fortsatt-gavekorttroebbel) |
| Arken Zoo | – | M · SE | Presentkortshantering på nätet pausad vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/) |
| Bengans | – | M · SE | Nätköp blockerade vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/) |
| Bik Bok | SE, NO, FI | M · NO; SE | Varner uppgav 14/12 att fysisk försäljning och inlösen återupptagits, men nätproblem kvarstod i Norge. Störning observerad i Sverige 9/12. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/g30Pp1/ti-dager-til-jul-gavekorttroebbelet-fortsetter); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Blomsterlandet | – | K · SE | Nya fysiska kort från 11/12 och digitala från 21/12 kan användas i butik; äldre kort behöver ny kod; saldo för spärrade kort och nätbetalning otillgängliga. Kodbyte planeras i januari, utan kundspecifikt datum. | Kontaktuppgifter och i vissa fall hälsningar berörs. | Okänt | [Kundbesked](https://www.blomsterlandet.se/presentkort/Aktuell-information) |
| Bokus | SE | M · SE | Köp och användning av presentkort stoppade vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Burlöv Center | – | K · SE | Preliminärt återupptagen försäljning 5/1 2027, betalning i butik 15/1; saldokontroll utan datum. Beroende av tester. | Okänt | Okänt | [Kundbesked](https://www.burlovcenter.se/) |
| Bygghemma | – | M · SE | Presentkortshantering på nätet pausad vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/) |
| Carlings | SE, NO, FI | M · SE; NO | Berörd enligt svenska och norska medier 8–9/12; aktuell individuell återställning okänd. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/1vB9JB/gavekortleverandoer-er-rammet-av-hackerangrep-paavirker-hele-skandinavia); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Cervera | SE, NO | M · SE | Fördröjd leverans av presentkort vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Clas Ohlson | SE, NO, FI | M · SE; NO | Presentkortshantering pausad 9/12 i SE; enligt norska medier fortsatt stopp 17/12 i NO. | Okänt | Okänt | [Medieuppgift](https://www.vg.no/nyheter/i/ezPMwR/fortsatt-gavekorttroebbel); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Coolstuff | SE, NO, FI, DK, DE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Coop | – | M · SE | Fortsatta problem enligt presschef efter jul. | Okänt | Okänt | [Medieuppgift](https://www.sverigesradio.se/artikel/presentkort-fortsatt-obrukbara-efter-it-attack) |
| Cubus | SE, NO, FI | M · NO; SE | Varner uppgav 14/12 att fysisk försäljning och inlösen återupptagits, men nätproblem kvarstod i Norge. Störning observerad i Sverige 9/12. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/g30Pp1/ti-dager-til-jul-gavekorttroebbelet-fortsetter); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Designtorget | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Din Sko | SE, NO | M · SE | Köp av presentkort på nätet blockerat vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Dormy | – | K · SE | Nya digitala kort tillgängliga; kort före 11/12 behöver ny kod. Stegvis kodbyte i början av januari enligt besked 30/12; automatiskt digitalt kodbyte vecka 51 uteblev, även digitala kort ska bytas via portalen. Nya digitala kort säljs i butik och online; berörda kort får två månaders förlängning. | Okänt | Okänt | [Kundbesked](https://www.dormy.com/sv/information-om-presentkort-pa-dormy) |
| Dressmann | SE, NO, FI | M · NO; SE | Varner uppgav 14/12 att fysisk försäljning och inlösen återupptagits, men nätproblem kvarstod i Norge. Störning observerad i Sverige 9/12. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/g30Pp1/ti-dager-til-jul-gavekorttroebbelet-fortsetter); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| EM Home | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Gateau | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Gekås Ullared | SE, NO | M · SE | VD bekräftade påverkan 16/12. Senare uppgift om återupptagen funktion i varuhuset behöver verifieras mot kundinformation; omfattning och status för äldre kort okända. | Okänt | Normalt miljonbelopp i december; exakt belopp/förlust okänt. | [Medieuppgift](https://www.aftonbladet.se/nyheter/a/Vx111r/ullareds-vd-om-presentkortskaoset-efter-hackerattacken-mot-retain24); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| GetInspired | NO | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Glitter | SE, NO, FI, DK | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Globetrotter | – | K · DE | Besked 22/12: digitala kort åter till försäljning; kort köpta från 12/12 kan lösas in. Äldre kort spärrade, lösning väntas tidigast 2027; saldokontroll kan vara begränsad. | Mottagares e-post, telefon och hälsningar kan beröras; myndighetsanmälan enligt företaget. | Okänt | [Globetrotter](https://support.globetrotter.de/hc/de/articles/41296559119506--Was-aktuell-m%C3%B6glich-ist-und-was-nicht) |
| Granit | – | K · SE | Nya digitala kort fungerar enligt besked 15/12; äldre kort spärrade, fysisk försäljning då pausad. | Vissa e-postadresser berörs; IMY-anmälan enligt Granit. | Okänt | [Kundbesked](https://help.granit.com/sv-SE/support/solutions/articles/103000005483-viktig-information-om-presentkort) |
| Granngården | SE | M · SE | Köp, inlösen och saldo stoppade vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Guldfynd | SE | K · SE | Traditionella kort kan inte köpas på nätet enligt kundservice; digitala kort anges tillgängliga i butik. Status för gamla kort okänd. | Okänt | Okänt | [Kundbesked](https://www.guldfynd.se/kundtjanst/information-om-vara-produkter/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Hallbergs Guld | SE | M · SE | Presentkortssidan gav fel vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Interflora | SE | K · SE | Köp och inlösen stoppade sedan 1/12 enligt egen information, även anslutna butiker. | Berörda kunder underrättades 16/12; antal okänt. | Okänt | [Kundbesked](https://www.interflora.se/presentkort-nedstangt); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Jaktia | – | K · SE | Besked 17/12: äldre kort före 11/12 ej användbara; nya kort via Zupergift från återstarten kring 11/12 fungerar. | Okänt | Ordinarie nominellt kortvärde 50–5 000 kr; faktisk skada okänd. | [Kundbesked](https://www.jaktia.se/presentkort) |
| Jernia | NO | K · NO | Presentkortsproblem och ny miljö enligt företagets besked; tidigare mål 11/12 är inte bekräftad full återställning. | Kontaktuppgifter kan ha berörts enligt företaget. Separat eget intrång upptäckt 10/12: cirka 114 000 kundklubbsposter kopierade; samband med Retain24 ej belagt. | Okänt | [Separat intrång](https://www.jernia.no/viktig-informasjon-om-datainnbrudd-hos-jernia); [Kundbesked](https://www.jernia.no/info-om-gavekort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Jula | SE, NO | K · SE | Kundbesked granskat 31/12: nya kort erbjuds via GoGift; kort utfärdade före 11/12 kan inte användas. Kvarvarande värde och giltighet ska bevaras; full återställning ej verifierad. [Presentkort](https://www.jula.se/presentkort/) | Obehörig åtkomst till personuppgifter; IMY-anmälan enligt Jula. | Okänt | [Kundbesked](https://www.jula.se/kundservice/796-information-om-sakerhetsincident-hos-julas-presentkortsleverantor/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Junkyard | SE, NO, FI | M · NO | Berörd enligt norska medier 8/12; individuell återställning okänd. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/1vB9JB/gavekortleverandoer-er-rammet-av-hackerangrep-paavirker-hele-skandinavia); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| K-Bygg | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Lekia | – | M · SE | Nätköp och inlösen blockerade vid kontroll 9/12. | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/) |
| Levi's | SE, NO, FI | M · NO | Berörd enligt norska medier 8/12; individuell återställning okänd. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/1vB9JB/gavekortleverandoer-er-rammet-av-hackerangrep-paavirker-hele-skandinavia); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| McDonald's | SE, NO, FI, DK | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Mio | SE | K · SE | Köp och inlösen påverkade enligt egen presentkortsinformation. | Okänt | Okänt | [Kundbesked](https://www.mio.se/presentkort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| My Fashion | SE, NO, FI | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Naturkompaniet | SE | K · SE | Kort utfärdade före 14/12 spärrade för användning i nät- och fysisk butik enligt egen kundservice. | Okänt | Negativ försäljningspåverkan enligt SvD 30/12; belopp okänt. | [Kundbesked](https://support.naturkompaniet.se/hc/sv/articles/360017583119-Delbetala-med-presentkort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| NetOnNet | – | K · SE | Kundbesked granskat 1/1: digitala kort säljs online, men betalning och saldokontroll är otillgängliga även för nyköpta kort. Vissa äldre kort kan behöva ny kod. | Personuppgiftshändelse hos leverantören; berörda informeras via e-post enligt företaget. | Okänt | [Kundbesked](https://www.netonnet.se/content/customerservice/betalsatt) |
| Nordstan | – | K · SE | Köp, inlösen och saldokontroll av köpcentrumkort stoppade; preliminär återstart januari 2027, enligt besked 17/12. | Okänt | Okänt | [Kundbesked](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort) |
| Norli | – | M · NO | Digital försäljning återupptogs kortvarigt men stängdes igen enligt uppgift 14/12. | Okänt | Normal decemberförsäljning 5–10 mn NOK enligt företagets marknadschef; faktisk förlust okänd. | [Medieuppgift](https://www.aftenposten.no/okonomi/i/g30Pp1/ti-dager-til-jul-gavekorttroebbelet-fortsetter) |
| Outland | – | M · NO | Berörd enligt norsk mediebevakning 8/12; individuell återställning okänd. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/1vB9JB/gavekortleverandoer-er-rammet-av-hackerangrep-paavirker-hele-skandinavia) |
| Panduro Hobby | SE, NO, DK | K · SE | Nya digitala kort kan säljas; inlösen i fysisk butik. Äldre kort före 11/12 fortsatt blockerade enligt kundservice. | Okänt | Cirka 85 % minskad presentkortsförsäljning enligt SvD 30/12; belopp okänt. | [Kundbesked](https://panduro.com/sv-se/customer-service/presentkort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Partioaitta | FI | K · FI | Eget störningsbesked; saldokontroll beskriven som tillgänglig. | Möjligt exponerade e-postadresser, telefonnummer och meddelanden; anmälan till finsk tillsyn enligt företaget. | Okänt | [Kundbesked](https://www.partioaitta.fi/asiakaspalvelu/lahjakortti/specialhairiotiedote/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Plantagen | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Plantasjen | NO | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| RoyalDesign | SE, NO, FI, DK | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Rusta | – | M · SE | Köp och inlösen på nätet och i butik stoppade vid kontroll 9/12 i Sverige; även Finland namnges av [Yle](https://yle.fi/a/74-20261628). | Okänt | Okänt | [Medieuppgift](https://ehandel.dk/gavekortsstop-hos-svenske-e-handlere-efter-retain24-angreb/) |
| Scandinavian Photo | – | K · SE | Köp och inlösen i fysisk butik fungerar enligt kundservice, nätfunktioner blockerade. | Okänt | Okänt | [Kundbesked](https://www.scandinavianphoto.se/kundservice) |
| Siba-huset | – | K · SE | Försäljning, användning och förlängning spärrade enligt kundbesked; tidigare måldatum 18/12 ej verifierat som uppnått. | Okänt | Okänt | [Kundbesked](https://www.sibahuset.se/blank) |
| SkiStar | – | K · SE | Besked 29/12: nyförsäljning pausad; digitala kort ersätts via kontakt med kundservice, fysiska i SkiStarshop eller Concept Store (utgångna via kundservice). Ersättningskort fungerar online och på plats med ursprunglig giltighetstid. | Okänt | Okänt | [Kundbesked](https://www.skistar.com/sv/inspiration/presentkort/aktuell-information/) |
| Skopunkten | SE, NO | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Smycka | SE | K · SE | Inlösenproblem enligt kedjans egen webbplats. | Okänt | Okänt | [Kundbesked](https://www.smycka.se/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Stadium | SE, FI | K · SE | Besked 29/12: nya kort kan köpas på nätet; fysisk försäljning ännu inte återställd. Nya kort från återstarten kan användas i butik; kodbyte för äldre kort planeras i början av januari. | Okänt | Okänt | [Kundbesked](https://www.stadium.se/om-stadium/presentkort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Stadium Outlet | SE, NO, FI | K · SE | Besked 29/12: nya kort kan köpas på nätet; fysisk försäljning ännu inte återställd. Nya kort från återstarten kan användas i butik; kodbyte för äldre kort planeras i början av januari. | Okänt | Okänt | [Kundbesked](https://www.stadiumoutlet.se/om-stadium-outlet/presentkort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Stjärnurmakarna | SE | K · SE | Kundservice uppger stopp för köp och inlösen på nätet; köp i butik möjligt. Utbytesportal planeras. | Okänt | Okänt | [Kundbesked](https://www.stjarnurmakarna.se/kundservice); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Svenska Spahotell | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Systembolaget | – | K · SE | Presentkortstjänsten stoppad från 1/12; ingen återställningsprognos i kundbesked. | Okänt | Okänt | [Kundbesked](https://www.systembolaget.se/presentkort/) |
| Team Sportia | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Ticket | SE, NO | K · SE | Presentkort utfärdade före 17/12 kan inte användas enligt egen kundinformation. | Okänt | Okänt | [Kundbesked](https://www.ticket.se/presentkort); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Tjäreborg | – | M · FI | Yle rapporterade i december att försäljning och betalning med resepresentkort stoppats; landschefen uppgav att betalningsfristen kan förlängas eller att kunden kan betala på annat sätt och få kortvärdet återbetalat senare. Aktuell återställning okänd. | Okänt | Försäljningspåverkan bekräftad, belopp okänt. | [Yle](https://yle.fi/a/74-20261628) |
| TUI | SE, NO, FI, DK | K · SE | Inlösen stoppad för berörda kort; ersättning av berättigat saldo planeras automatiskt enligt kundinformation. | Okänt | Okänt | [Kundbesked](https://www.tui.se/resor/viktig-information/); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Volt | SE, NO, FI | M · NO | Berörd enligt norska medier 8/12; individuell återställning okänd. | Okänt | Okänt | [Medieuppgift](https://www.aftenposten.no/okonomi/i/1vB9JB/gavekortleverandoer-er-rammet-av-hackerangrep-paavirker-hele-skandinavia); [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| XL-BYGG | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| ZOO.se | SE | G | Äldre kort listade 21/12; individuell aktuell status okänd. | Okänt | Okänt | [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus) |
| Östermalmshallen | – | K · SE | Köp, inlösen och saldokontroll stoppade enligt egen presentkortssida. | Okänt | Ordinarie kort kan laddas med 100–5 000 kr; inget uppmätt spärrat saldo. | [Kundbesked](https://ostermalmshallen.se/presentkort/) |

Källor till Panduros och Naturkompaniets försäljningspåverkan: [SvD 30/12](https://www.svd.se/a/QrxeWR/problem-med-presentkort-efter-it-attack-drar-ut-pa-tiden). Beloppen i tabellen är inte summerbara förlustbelopp. Där belagd individuell försäljningsvolym, kortsaldo eller kostnad saknas anges okänt. För modellberäkningar, se ekonomiskt avsnitt.
 
### Övriga kundreferenser – ännu inte bekräftade som drabbade

Följande namn är sökspår, **inte** fastställda drabbade kunder. Den historiska Retain24-listan är en äldre, ofullständigt tillgänglig sida; kundrelationerna kan ha upphört. Även koncernnamn och varumärken kan överlappa med huvudtabellen. Awardits kundcase innebär inte automatiskt att Retain24:s berörda miljö används.

| Verksamhet / varumärke | Kundreferens | Påverkan, dataexponering och ekonomi |
|---|---|---|
| Accent | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Apollo | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Apoteket | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Beijer | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| BoGrönt | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Brothers | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Cassels | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Circle K | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Departments & Stores | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Designforevig | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Djurmagasinet | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Dollarstore | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Ecco | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Eko Stormarknad | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Electrolux | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Elon | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Experium | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Filippa K | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Fotografiska | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Fredrik & Louisa | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Golf Plaisir | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Gustavsvik | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Gärdin & Persson | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Iduna | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Indiska | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| JB Gruppen | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Jeansbolaget | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Jerns | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Klockmaster | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Life | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Loco | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Make-Up Store | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Mind the Body | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Morris | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Møbelringen | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Nilson Group | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Nilson Shoes | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Nordic Hotels & Resorts | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Nordiska Galleriet | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Preem | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Rizzo | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Rosegarden | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Slottsträdgården Ulriksdal | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Spies | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Sportson | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Svenskt Tenn | [Historisk Retain24-referens](https://retain24.com/clients-and-partners/) | Okänt |
| Kids Brand Store | [Awardit-kundcase](https://awardit.com/case/kids-brand-store/) | Okänt; samband med Retain24 ej fastställt |
| Ving | [Awardit-kundcase](https://awardit.com/case/ving/) | Okänt; samband med Retain24 ej fastställt |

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

Gekås vd uppgav den 16 december att varuhusets normala presentkortsförsäljning i december ligger på miljonbelopp. Någon precis siffra, verifierad förlust eller uppgift om hur stor del som kan tas igen har inte offentliggjorts i den granskade källan. SvD rapporterar den 30 december att Naturkompaniet upplevt negativ försäljningspåverkan och att Panduro uppskattar minskningen av presentkortsförsäljningen till cirka 85 procent. Kronbelopp, jämförelseperiodens exakta avgränsning och slutlig förlust är okända. [Aftonbladet, 16 december](https://www.aftonbladet.se/nyheter/a/Vx111r/ullareds-vd-om-presentkortskaoset-efter-hackerattacken-mot-retain24), [SvD, 30 december](https://www.svd.se/a/QrxeWR/problem-med-presentkort-efter-it-attack-drar-ut-pa-tiden).

Norska bokhandelskedjan Norli uppgav den 14 december att normal presentkortsförsäljning under december ligger på 5–10 mn NOK. Digital försäljning återupptogs kortvarigt men togs därefter åter ned. Detta är ett konkret historiskt jämförelsebelopp från företaget, **inte en rapporterad skada**. [Aftenposten, 14 december](https://www.aftenposten.no/okonomi/i/g30Pp1/ti-dager-til-jul-gavekorttroebbelet-fortsetter).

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

**Kundspecifikt räkneexempel – Norli (Norge):** Om 25 %, 50 % eller 75 % av den normala presentkortsförsäljningen i december skulle hindras, motsvarar det 1,25–2,50, 2,50–5,00 respektive 3,75–7,50 mn NOK (5–10 mn NOK × antagen hinderandel). Procentsatserna är egna antaganden; ingen faktisk avbrottsandel eller förlust är känd. Hindrad kortförsäljning är inte samma sak som permanent utebliven försäljning eller vinstförlust. Beloppet ska inte adderas till den svenska modellen som uppmätt skada.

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
