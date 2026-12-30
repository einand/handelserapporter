---
title: "Retain24 / Awardit – cyberangrepp mot presentkortssystem"
date: 2026-12-30
description: "Verifierat händelseförlopp om dataintrånget, presentkortens tillgänglighet, berörda verksamheter och återställningen."
---

# Cyberangrepp mot Retain24 / Awardit

**Rapportversion 1.00 · 30 december 2026**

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

Retain24:s bedömning, återgiven av kunder, är att kortens värde ska vara bevarat. GoGift uppger att ersättningskoden ska ha samma återstående värde och giltighet. En översikt över faktiska felaktiga inlösen, total försäljningsförlust, incidentkostnad eller ekonomisk skada saknas. Nordstan och Granit anger att de förlänger giltigheten för berörda kort; kontrollera respektive handlares aktuella villkor.

Den som berörs bör spara kortet eller det ursprungliga digitala utskicket och invänta instruktioner från utfärdaren. Med anledning av personuppgiftsexponeringen bör kunder vara uppmärksamma på vilseledande meddelanden om kodbyte. [Jula](https://www.jula.se/kundservice/796-information-om-sakerhetsincident-hos-julas-presentkortsleverantor/), [Nordstan](https://www.nordstan.se/sv/artikel/uppdatering-nordstans-presentkort), [Granit](https://help.granit.com/sv-SE/support/solutions/articles/103000005483-viktig-information-om-presentkort), [GoGift](https://support.gogift.com/sv/article/3d2e73-retain24-awardit-driftstatus).

## Samlad bedömning

Den separata återstarten av utgivning och bytet av äldre koder visar att återställningen inte är begränsad till att starta om infrastrukturen. Ny miljö, spärrade äldre koder och utbytesprocess är dokumenterade säkerhetsåtgärder. Exakt varför kodbytet krävs utöver den uppgivna förebyggande säkerhetsåtgärden är fortfarande okänt. Uppgifterna utgör inte belägg för stulna saldon, fullständig databasexfiltration eller ransomware.

Full återställning är inte bekräftad. Kundspecifika besked måste hållas isär från leverantörens övergripande driftstatus.
