const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const css = fs.readFileSync('static/css/site.css','utf8');
const js = fs.readFileSync('static/js/report-tables.js','utf8');
const fixture = `<!doctype html><html lang="sv"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>${css}</style><main class="wrap"><div class="document-layout">
<aside class="sidebar"><details class="mobile-toc"><summary>Innehåll på sidan</summary><nav>Innehåll</nav></details><div class="desktop-toc">Innehållsförteckning</div></aside>
<article class="document prose"><h2>Individuell kundtabell</h2>
<table id="customers"><thead><tr><th>Verksamhet / varumärke</th><th>GoGift-marknader</th><th>Källnivå och kundbeskedets land</th><th>Senast belagda funktion / prognos</th><th>Personuppgifter / anmälan</th><th>Belopp / kostnad</th><th>Källa</th></tr></thead><tbody>
<tr><td>Bokus</td><td>SE</td><td>M · SE</td><td>Köp och användning av presentkort stoppade vid kontroll 9/12.</td><td>Okänt</td><td>Okänt</td><td><a href="#source">Medieuppgift</a>; <a href="#source">GoGift</a></td></tr>
<tr><td>Burlöv Center</td><td>–</td><td>K · SE</td><td>Preliminärt återupptagen försäljning 5/1 2027, betalning i butik 15/1; saldokontroll utan datum. Beroende av tester.</td><td>Okänt</td><td>Okänt</td><td><a href="#source">Kundbesked</a></td></tr>
<tr><td>Akademibokhandeln</td><td>SE</td><td>K · SE</td><td>Kundbesked: nya kort säljs endast online; kort från före december spärrade i butik och online.</td><td>Okänt</td><td>Okänt</td><td><a href="#source">Kundbesked</a></td></tr>
</tbody></table>
<h2>Teknisk status</h2><table id="small"><thead><tr><th>Fråga</th><th>Status</th></tr></thead><tbody><tr><td>Intrångspunkt</td><td>Okänt.</td></tr></tbody></table>
<div id="organisationstabell" style="overflow-x:auto;max-width:100%"><table><thead><tr><th>Nr</th><th>Organisation eller webbplatsgrupp</th><th>Domäner</th></tr></thead><tbody><tr><td>1</td><td>Organisation</td><td><code>very-long-example-domain-for-test.example.com</code></td></tr></tbody></table></div>
<p id="source">Källa</p></article></div></main><script>${js}</script></html>`;

(async () => {
  const browser = await chromium.launch({args:['--no-sandbox']});
  try {
    const page = await browser.newPage();
    await page.route('https://**', route => route.abort());
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const width of [320,390,600,601,768,970,1024,1194,1250,1366,1440]) {
      await page.setViewportSize({width,height:900});
      await page.setContent(fixture);
      await page.waitForFunction(() => document.querySelector('#customers').parentElement.classList.contains('table-scroll'));
      const s = await page.evaluate(() => {
        const table = document.querySelector('#customers');
        const wrapper = table.parentElement;
        const row = table.tBodies[0].rows[0];
        const first = row.cells[0];
        const initialX = first.getBoundingClientRect().x;
        wrapper.scrollLeft = 250;
        return {
          pageWidth:document.documentElement.scrollWidth,
          viewport:innerWidth,
          mobileToc:getComputedStyle(document.querySelector('.mobile-toc')).display,
          desktopToc:getComputedStyle(document.querySelector('.desktop-toc')).display,
          wrapperWidth:wrapper.clientWidth,
          scrollWidth:wrapper.scrollWidth,
          scrollLeft:wrapper.scrollLeft,
          stickyDelta:first.getBoundingClientRect().x-initialX,
          rowHeight:row.getBoundingClientRect().height,
          cellWidths:Array.from(row.cells,cell=>cell.getBoundingClientRect().width),
          card:getComputedStyle(row).display==='block',
          labelCount:Array.from(row.querySelectorAll('.table-label')).filter(label=>getComputedStyle(label).display!=='none').length,
          links:row.querySelectorAll('a').length,
          hint:!wrapper.previousElementSibling.hidden,
          keyboard:wrapper.tabIndex===0,
          smallCards:document.querySelector('#small').classList.contains('wide-table'),
          rawWrapper:document.querySelector('#organisationstabell').classList.contains('table-scroll')
        };
      });
      console.log(width,JSON.stringify(s));
      assert(s.pageWidth <= width+1, 'Whole page must not overflow');
      assert.equal(s.links,2,'Source links preserved');
      assert(!s.smallCards && s.rawWrapper,'Narrow tables and existing HTML wrapper remain usable');
      if(width<=1250) assert(s.mobileToc!=='none' && s.desktopToc==='none','Tablet and phone use collapsible TOC');
      if(width<=600){
        assert(s.card && s.labelCount===6,'All fields shown with headings on phones');
        assert(s.scrollWidth<=s.wrapperWidth+1 && !s.hint,'Cards must fit without sideways scrolling');
      }else{
        assert(!s.card && s.cellWidths.every(w=>w>=110),'Readable physical column widths');
        assert(s.scrollWidth>s.wrapperWidth && s.scrollLeft>0 && s.hint && s.keyboard,'Scrollable table and accessible hint');
        assert(Math.abs(s.stickyDelta)<2,'First column remains pinned');
        assert(s.rowHeight<150,'Short customer row does not wrap character by character');
      }
    }
    assert.deepEqual(errors,[],'No browser script errors');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
