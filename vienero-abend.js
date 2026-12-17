/* VIENERO "Dein Abend": Gaeste merken sich im Menu Gerichte ("Merken"), die sie probieren wollen.
   Die Auswahl bleibt nur in diesem Browser gespeichert (keine Daten an uns).
   Gestaltung bewusst wie eine gedruckte Menukarte: Schrift Jost und Fraunces, feine Linien, echtes Logo. */
(function () {
  try {
    var KEY = 'vn_mein_abend';
    function lies() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
    function schreib(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
    function ga(a, w) { try { window.gtag('event', 'mein_abend', { aktion: a, gericht: w || '' }); } catch (e) {} }
    function preis(t) { var m = String(t || '').replace(/\./g, '').match(/(\d+),(\d{2})/); return m ? parseFloat(m[1] + '.' + m[2]) : null; }
    function euro(z) { return z.toFixed(2).replace('.', ',') + ' €'; }

    var css = document.createElement('style');
    css.textContent =
      '.vn-merk{display:inline-block;margin-top:6px;padding:0 0 1px;border:0;border-bottom:1px solid rgba(142,113,52,.45);background:none;cursor:pointer;font:italic 300 15px/1.5 VIENERO Serif,Arial Narrow,sans-serif;letter-spacing:0;color:#8E7134}' +
      '.vn-merk[aria-pressed="true"]{color:#2F3133;border-bottom-color:#2F3133}' +
      '.vn-merk:focus-visible{outline:1px solid #8E7134;outline-offset:3px}' +
      '#vnAbendLasche{position:fixed;left:0;bottom:118px;z-index:9100;display:none;background:#F8F5EE;color:#2F3133;border:1px solid #C8A76A;border-left:0;padding:10px 16px 10px 14px;cursor:pointer;font:500 11px/1.3 Josefin Sans,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-align:left}' +
      '#vnAbendLasche i{display:block;font:italic 300 15px/1.2 VIENERO Serif,Arial Narrow,sans-serif;letter-spacing:0;text-transform:none;color:#8E7134;margin-top:2px}' +
      '#vnAbendLasche.da{display:block}' +
      '@media (min-width:761px){#vnAbendLasche{bottom:40px}}' +
      '#vnAbend{position:fixed;inset:0;z-index:9600;background:rgba(30,31,33,.45);display:none;align-items:center;justify-content:center;padding:16px}' +
      '#vnAbend.da{display:flex}' +
      '#vnAbend .k{position:relative;width:100%;max-width:440px;max-height:88vh;overflow:auto;background:#F8F5EE;color:#2F3133;padding:34px 30px 26px;font:15px/1.5 Josefin Sans,Arial,sans-serif;text-align:center}' +
      '#vnAbend .k::before{content:"";position:absolute;inset:8px;border:1px solid rgba(142,113,52,.35);pointer-events:none}' +
      '#vnAbend .logo{display:block;width:120px;height:auto;margin:0 auto 18px}' +
      '#vnAbend h2{font:italic 300 24px/1.2 VIENERO Serif,Arial Narrow,sans-serif;margin:0 0 18px;color:#8E7134}' +
      '#vnAbend ul{list-style:none;margin:0 0 8px;padding:0;text-align:left}' +
      '#vnAbend li{display:flex;align-items:baseline;gap:8px;padding:7px 0}' +
      '#vnAbend li .n{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:500}' +
      '#vnAbend li .punkte{flex:1;min-width:12px;border-bottom:1px dotted rgba(47,49,51,.35);transform:translateY(-4px)}' +
      '#vnAbend li .p{font-size:13px;color:rgba(47,49,51,.7);white-space:nowrap}' +
      '#vnAbend li button{border:0;background:none;color:rgba(47,49,51,.45);font:400 13px Josefin Sans,Arial,sans-serif;cursor:pointer;padding:0 0 0 6px}' +
      '#vnAbend .summe{display:flex;justify-content:space-between;border-top:1px solid rgba(142,113,52,.35);padding-top:10px;margin:6px 0 4px;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase}' +
      '#vnAbend .hinw{font:italic 300 14px/1.45 VIENERO Serif,Arial Narrow,sans-serif;color:rgba(47,49,51,.6);margin:4px 0 20px;text-align:left}' +
      '#vnAbend a.j{display:inline-block;padding:14px 32px;border-radius:0;background:#C8A76A;color:#2F3133;text-decoration:none;font:500 11.5px Josefin Sans,Arial,sans-serif;letter-spacing:2px;text-transform:uppercase}' +
      '#vnAbend button.zu{display:block;margin:14px auto 0;border:0;background:none;cursor:pointer;font:500 10.5px Josefin Sans,Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:rgba(47,49,51,.6)}';
    document.head.appendChild(css);

    var wahl = lies();
    var knoepfe = [];

    /* "Merken" unter jedes Gericht */
    var eintraege = document.querySelectorAll('.m-sek li');
    for (var i = 0; i < eintraege.length; i++) (function (li) {
      var kopf = li.querySelector('.m-kopf'), h = kopf && kopf.querySelector('h3'), p = kopf && kopf.querySelector('span');
      if (!h) return;
      var name = h.textContent.trim(), pr = p ? p.textContent.trim() : '';
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'vn-merk';
      b.setAttribute('data-name', name);
      b.setAttribute('aria-label', 'Für meinen Abend merken: ' + name);
      li.appendChild(b);
      knoepfe.push(b);
      b.addEventListener('click', function () {
        var idx = -1;
        for (var j = 0; j < wahl.length; j++) if (wahl[j].n === name) idx = j;
        if (idx >= 0) { wahl.splice(idx, 1); ga('entfernt', name); }
        else { wahl.push({ n: name, p: pr }); ga('dazu', name); }
        schreib(wahl); zeigen();
      });
    })(eintraege[i]);
    if (!knoepfe.length) return;

    var lasche = document.createElement('button');
    lasche.type = 'button'; lasche.id = 'vnAbendLasche';
    document.body.appendChild(lasche);

    var d = document.createElement('div');
    d.id = 'vnAbend'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Dein Abend');
    document.body.appendChild(d);

    function zeigen() {
      for (var i = 0; i < knoepfe.length; i++) {
        var an = false;
        for (var j = 0; j < wahl.length; j++) if (wahl[j].n === knoepfe[i].getAttribute('data-name')) an = true;
        knoepfe[i].setAttribute('aria-pressed', an ? 'true' : 'false');
        knoepfe[i].textContent = an ? 'gemerkt für deinen Abend' : 'merken';
      }
      lasche.innerHTML = 'Dein Abend<i>' + wahl.length + (wahl.length === 1 ? ' Gericht' : ' Gerichte') + '</i>';
      lasche.classList.toggle('da', wahl.length > 0);
    }

    function blatt() {
      var summe = 0, offen = false, li = '';
      for (var i = 0; i < wahl.length; i++) {
        var z = preis(wahl[i].p);
        if (z === null) offen = true; else summe += z;
        li += '<li><span class="n">' + wahl[i].n + '</span><span class="punkte"></span><span class="p">' + (wahl[i].p || '') + '</span><button type="button" data-weg="' + i + '" aria-label="Entfernen: ' + wahl[i].n + '">×</button></li>';
      }
      d.innerHTML = '<div class="k"><img class="logo" src="VIENERO-Logo-transparent.png" width="811" height="219" alt="VIENERO">' +
        '<h2>Dein Abend</h2><ul>' + li + '</ul>' +
        '<div class="summe"><span>Zusammen</span><span>' + euro(summe) + '</span></div>' +
        '<p class="hinw">' + (offen ? 'Ohne Gerichte zum Tagespreis. ' : '') + 'Deine Auswahl bleibt auf diesem Gerät gespeichert.</p>' +
        '<a class="j" href="#vnBuchen">Tisch reservieren</a>' +
        '<button class="zu" type="button">Zurück zum Menu</button></div>';
      d.classList.add('da');
      var weg = d.querySelectorAll('[data-weg]');
      for (var k = 0; k < weg.length; k++) weg[k].addEventListener('click', function () {
        wahl.splice(+this.getAttribute('data-weg'), 1); schreib(wahl); zeigen();
        if (wahl.length) blatt(); else zu();
      });
      d.querySelector('button.zu').addEventListener('click', zu);
      d.querySelector('a.j').addEventListener('click', function (e) {
        ga('reservieren'); zu();
        var z = document.getElementById('vnBuchen');
        if (z) { e.preventDefault(); z.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    }
    function zu() { d.classList.remove('da'); }
    d.addEventListener('click', function (e) { if (e.target === d) zu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zu(); });
    lasche.addEventListener('click', function () { ga('angesehen'); blatt(); });
    zeigen();
  } catch (e) {}
})();
