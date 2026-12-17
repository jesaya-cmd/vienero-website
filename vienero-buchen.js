/* VIENERO: Schnell reservieren.
   Einbinden mit <div id="vnBuchen" data-lang="de"></div> und <script src="vienero-buchen.js" defer></script>.
   Der Gast tippt Personen und Tag an, der TheFork-Kalender springt direkt zur Uhrzeit.
   Gibt es auf der Seite schon einen Rahmen mit id="tfRahmen", steuert die Box diesen Rahmen,
   sonst legt sie einen eigenen an. */
(function () {
  var TF = 'https://widget.thefork.com/';
  var ID = '6e88e8a8-0065-4b84-8680-2a07b443a63c';
  var TX = {
    de: { titel: 'Tisch in einer Minute reservieren', sub: 'Kostenlos, ohne Anmeldung, Bestätigung sofort per Mail.',
      pers: 'Personen', tag: 'Wann?', heute: 'Heute', morgen: 'Morgen', anders: 'Anderer Tag',
      wt: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'], lade: 'Der Kalender lädt ein paar Sekunden. Lieber anrufen?',
      tel: '01 913 70 05', gross: 'Gruppen bis 20 Personen buchst du direkt hier. Mehr Gäste oder ein eigenes Menu? <a href="gruppen-restaurant-wien.html#vnAnfrage">Gruppenanfrage</a>',
      mehr: 'Mehr Personen', ueber: 'über 20', gruppeUrl: 'gruppen-restaurant-wien.html#vnAnfrage',
      anlass: '<b>Geburtstag, Jahrestag oder Geschäftsessen?</b> Schreib es bei der Reservierung dazu, wir bereiten etwas vor.',
      presse: 'Bekannt aus Falstaff, KURIER freizeit und WIENERIN', quelle: 'Google Bewertung',
      zitate: [['Hervorragendes Essen, tolle Qualität und ein unglaublich schneller und aufmerksamer Service.', 'Karolina H.'],
               ['Wer rundum perfekten Genuss erleben will, geht ins Vienero.', 'Peter K.'],
               ['Ich habe hier einen rundum gelungenen Abend verbracht.', 'Maria D.']] },
    en: { titel: 'Book your table in one minute', sub: 'Free of charge, no account needed, instant confirmation by email.',
      pers: 'Guests', tag: 'When?', heute: 'Today', morgen: 'Tomorrow', anders: 'Other date',
      wt: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], lade: 'The calendar takes a few seconds to load. Prefer to call?',
      tel: '+43 1 913 70 05', gross: 'Groups of up to 20 can book right here. More guests or a set menu? <a href="group-dining-vienna.html#book">Group request</a>',
      mehr: 'More guests', ueber: 'over 20', gruppeUrl: 'group-dining-vienna.html#book',
      anlass: '<b>Birthday, anniversary or business dinner?</b> Mention it when you book and we will prepare something.',
      presse: 'As featured in Falstaff, KURIER freizeit and WIENERIN', quelle: 'Google review, translated from German',
      zitate: [['Excellent food, great quality and incredibly fast, attentive service.', 'Karolina H.'],
               ['Anyone who wants all round perfect enjoyment goes to Vienero.', 'Peter K.'],
               ['I spent a thoroughly successful evening here.', 'Maria D.']] }
  };

  function zwei(n) { return ('0' + n).slice(-2); }
  function iso(d) { return d.getFullYear() + '-' + zwei(d.getMonth() + 1) + '-' + zwei(d.getDate()); }
  function wien() {
    try { return new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Vienna' })); } catch (e) { return new Date(); }
  }

  function init() {
    var box = document.getElementById('vnBuchen');
    if (!box) return;
    var lang = box.getAttribute('data-lang') === 'en' ? 'en' : 'de';
    var t = TX[lang];

    var css = document.createElement('style');
    css.textContent =
      '.vnb{background:#fff;border:1px solid rgba(142,113,52,.3);border-radius:0;padding:22px 18px;text-align:left;color:#2F3133;font-family:Josefin Sans,Arial,sans-serif}' +
      '.vnb h2{font-family:VIENERO Serif,Arial Narrow,sans-serif;font-weight:400;font-size:clamp(22px,4.5vw,28px);line-height:1.2;margin:0 0 4px}' +
      '.vnb .vnb-sub{font-size:13.5px;color:rgba(47,49,51,.68);margin:0 0 16px}' +
      '.vnb .vnb-l{display:block;font:600 10.5px/1.4 Josefin Sans,Arial,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:#8E7134;margin:0 0 7px}' +
      '.vnb .vnb-reihe{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}' +
      '.vnb button{border:1px solid #E4DFD4;background:#FDFBF7;color:#2F3133;border-radius:0;padding:10px 15px;font:500 14px Josefin Sans,Arial,sans-serif;cursor:pointer;min-width:46px}' +
      '.vnb button[aria-pressed="true"]{background:#C8A76A;border-color:#C8A76A;color:#2F3133;font-weight:600}' +
      '.vnb button:focus-visible{outline:2px solid #C8A76A;outline-offset:2px}' +
      '.vnb select.vnb-mehr{-webkit-appearance:none;appearance:none;border:1px solid #E4DFD4;background:#FDFBF7;color:#2F3133;border-radius:0;padding:10px 26px 10px 14px;font:500 14px Josefin Sans,Arial,sans-serif;cursor:pointer;width:72px;background-image:linear-gradient(45deg,transparent 50%,#8E7134 50%),linear-gradient(135deg,#8E7134 50%,transparent 50%);background-position:calc(100% - 14px) 52%,calc(100% - 9px) 52%;background-size:5px 5px;background-repeat:no-repeat}' +
      '.vnb select.vnb-mehr.an{background-color:#C8A76A;border-color:#C8A76A;font-weight:600}' +
      '.vnb select.vnb-mehr:focus-visible{outline:2px solid #C8A76A;outline-offset:2px}' +
      '.vnb .vnb-klein a{color:#2F3133;text-decoration:none;border-bottom:1px solid #C8A76A;white-space:nowrap}' +
      '.vnb .vnb-hinweis{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:center;font-size:12.5px;color:rgba(47,49,51,.7);background:#FBF8F1;border:1px solid #EFE8DA;border-radius:0;padding:9px 12px;margin:4px 0 10px;text-align:center}' +
      '.vnb .vnb-hinweis a{color:#2F3133;text-decoration:none;border-bottom:1px solid #C8A76A;white-space:nowrap}' +
      '.vnb iframe{display:block;width:100%;height:700px;border:0;border-radius:0;background:#fff}' +
      '.vnb .vnb-klein{font-size:12px;color:rgba(47,49,51,.6);margin:10px 0 0;text-align:center}' +
      '.vnb .vnb-anlass{font-size:13px;line-height:1.5;color:rgba(47,49,51,.78);background:#FBF8F1;border-left:3px solid #C8A76A;border-radius:0;padding:9px 12px;margin:0 0 10px}' +
      '.vnb .vnb-anlass b{color:#2F3133;font-weight:600}' +
      '.vnb .vnb-vertrauen{margin:14px 0 0;padding-top:12px;border-top:1px solid #EFE8DA;text-align:center}' +
      '.vnb .vnb-zitat{font-family:VIENERO Serif,Arial Narrow,sans-serif;font-size:15px;line-height:1.45;color:#2F3133;margin:0 0 4px}' +
      '.vnb .vnb-wer{font-size:11.5px;color:rgba(47,49,51,.6);margin:0 0 8px}' +
      '.vnb .vnb-presse{display:inline-block;font:600 10.5px/1.4 Josefin Sans,Arial,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:#8E7134;text-decoration:none}' +
      '@media (max-width:560px){.vnb{padding:18px 14px}.vnb iframe{height:660px}}';
    document.head.appendChild(css);

    /* Tage: heute, morgen und die naechsten Freitag und Samstag */
    var h = wien();
    var tage = [{ d: h, n: t.heute }];
    var m = new Date(h.getTime()); m.setDate(m.getDate() + 1);
    tage.push({ d: m, n: t.morgen });
    for (var i = 2; i <= 7 && tage.length < 4; i++) {
      var x = new Date(h.getTime()); x.setDate(x.getDate() + i);
      if (x.getDay() === 5 || x.getDay() === 6) tage.push({ d: x, n: t.wt[x.getDay()] + ' ' + x.getDate() + '.' + (x.getMonth() + 1) + '.' });
    }

    var ohneTitel = box.hasAttribute('data-ohne-titel');
    var html = (ohneTitel ? '' : '<h2>' + t.titel + '</h2><p class="vnb-sub">' + t.sub + '</p>') +
      '<span class="vnb-l">' + t.pers + '</span><div class="vnb-reihe" data-gruppe="pax">';
    for (var p = 1; p <= 8; p++) html += '<button type="button" data-pax="' + p + '" aria-pressed="' + (p === 2) + '">' + p + '</button>';
    /* Groessere Gruppen: 9 bis 20 direkt buchbar, darueber zur Gruppenanfrage */
    html += '<select class="vnb-mehr" aria-label="' + t.mehr + '"><option value="">9+</option>';
    for (var q = 9; q <= 20; q++) html += '<option value="' + q + '">' + q + '</option>';
    html += '<option value="gruppe">' + t.ueber + '</option></select>';
    html += '</div><span class="vnb-l">' + t.tag + '</span><div class="vnb-reihe" data-gruppe="tag">';
    for (var k = 0; k < tage.length; k++) html += '<button type="button" data-tag="' + iso(tage[k].d) + '" aria-pressed="false">' + tage[k].n + '</button>';
    html += '<button type="button" data-tag="" aria-pressed="false">' + t.anders + '</button></div>' +
      '<p class="vnb-anlass">' + t.anlass + '</p>' +
      '<p class="vnb-hinweis">' + t.lade + ' <a href="tel:+4319137005">' + t.tel + '</a></p>';
    /* Echte Google Bewertungen (wortgetreu gekuerzt), jeden Tag eine andere */
    var z = t.zitate[Math.floor(Date.now() / 864e5) % t.zitate.length];
    var vertrauen = '<div class="vnb-vertrauen"><p class="vnb-zitat">' + (lang === 'en' ? '“' : '„') + z[0] + (lang === 'en' ? '”' : '“') + '</p>' +
      '<p class="vnb-wer">' + z[1] + ' · ★★★★★ ' + t.quelle + '</p>' +
      '<a class="vnb-presse" href="' + (lang === 'en' ? 'in-the-press.html' : 'bekannt-aus.html') + '">' + t.presse + '</a></div>';

    var eigenerRahmen = document.getElementById('tfRahmen');
    var div = document.createElement('div');
    div.className = 'vnb';
    div.innerHTML = html + (eigenerRahmen ? '' : '<iframe title="' + t.titel + '" loading="lazy"></iframe>') +
      '<p class="vnb-klein">' + t.gross + '</p>' + vertrauen;
    box.appendChild(div);
    var rahmen = eigenerRahmen || div.querySelector('iframe');

    var pax = 2, tag = null;
    function laden() {
      var url = TF + lang + '/' + ID;
      if (tag) url += '?step=hour&date=' + tag + '&pax=' + pax;
      else if (tag === '') url += '?step=date&pax=' + pax;
      rahmen.src = url;
    }
    function waehlen(gruppe, knopf) {
      [].slice.call(div.querySelectorAll('[data-gruppe="' + gruppe + '"] button')).forEach(function (b) {
        b.setAttribute('aria-pressed', b === knopf ? 'true' : 'false');
      });
    }
    /* Nach der Wahl des Tages zum Kalender scrollen, damit der Gast die freien Uhrzeiten sofort sieht */
    function zeigen() {
      try {
        var r = rahmen.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.45 || r.top < 0) {
          var y = (window.scrollY || window.pageYOffset) + r.top - 12;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      } catch (e) {}
    }
    var mehr = div.querySelector('.vnb-mehr');
    mehr.addEventListener('change', function () {
      var v = mehr.value;
      if (v === 'gruppe') { location.href = t.gruppeUrl; return; }
      if (!v) return;
      pax = +v; waehlen('pax', null); mehr.className = 'vnb-mehr an';
      if (tag !== null) laden();
      if (window.vnKlick) window.vnKlick('reservieren');
    });
    div.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('button') : null;
      if (!b) return;
      if (b.hasAttribute('data-pax')) { pax = +b.getAttribute('data-pax'); waehlen('pax', b); mehr.value = ''; mehr.className = 'vnb-mehr'; if (tag !== null) laden(); }
      if (b.hasAttribute('data-tag')) { tag = b.getAttribute('data-tag'); waehlen('tag', b); laden(); zeigen(); }
      if (window.vnKlick) window.vnKlick('reservieren');
    });

    /* Kommt der Gast ueber die Leiste "Tisch fuer heute Abend" (?tag=heute oder ?tag=morgen), ist der Tag schon gewaehlt */
    try {
      var vor = new URLSearchParams(location.search).get('tag');
      var idx = vor === 'heute' ? 0 : (vor === 'morgen' ? 1 : -1);
      if (idx >= 0) {
        var vk = div.querySelectorAll('[data-gruppe="tag"] button')[idx];
        if (vk) { tag = vk.getAttribute('data-tag'); waehlen('tag', vk); laden(); setTimeout(zeigen, 400); }
      }
    } catch (e) {}

    /* Ohne eigenen Rahmen: Kalender laden, sobald die Box in Sicht kommt */
    if (!eigenerRahmen) {
      var start = function () { if (!rahmen.src) laden(); };
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { start(); io.disconnect(); } }, { rootMargin: '300px' });
        io.observe(div);
      } else start();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
