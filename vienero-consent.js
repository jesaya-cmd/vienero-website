/* VIENERO: voruebergehend geschlossen (seit 23.12.2026). Zum Wiedereroeffnen diesen Block entfernen. */
(function () {
  var en = (document.documentElement.lang || '').indexOf('de') !== 0;
  var st = document.createElement('style');
  st.textContent =
    '#vnBuchen,#tfRahmen,#reservieren,#vnLeiste,#vnAp,.vn-ap-merk,iframe[src*="thefork"],' +
    'a[href*="reservierung.html"],a[href*="book-a-table"],a[href*="thefork."],a[href$="/reservierung"],a[href="#reservieren"],a[href="#reserve"],#reserve{display:none!important}' +
    '#vnZu{background:#C8A76A;color:#1f2022;text-align:center;padding:22px 20px 20px;font:17px/1.55 "Josefin Sans",system-ui,sans-serif;position:sticky;top:0;z-index:9999;box-shadow:0 2px 14px rgba(0,0,0,.25)}' +
    '#vnZu b{display:block;font:400 clamp(26px,4vw,40px)/1.1 "League Gothic","Arial Narrow",sans-serif;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:6px}' +
    '#vnZu a{color:#1f2022;font-weight:600}' +
    '@media (max-width:600px){#vnZu{font-size:15px;padding:16px 14px}}';
  (document.head || document.documentElement).appendChild(st);
  function zeigen() {
    if (document.getElementById('vnZu')) return;
    var d = document.createElement('div');
    d.id = 'vnZu';
    d.innerHTML = en
      ? '<b>VIENERO is temporarily closed.</b> We are working hard to welcome you again soon. Questions about existing reservations or vouchers: <a href="mailto:Reservierung@vienero.at">Reservierung@vienero.at</a>'
      : '<b>Das VIENERO ist vorübergehend geschlossen.</b> Wir arbeiten daran, Sie bald wieder bei uns begrüßen zu dürfen. Fragen zu bestehenden Reservierungen oder Gutscheinen: <a href="mailto:Reservierung@vienero.at">Reservierung@vienero.at</a>';
    document.body.insertBefore(d, document.body.firstChild);
    var s = document.getElementById('status');
    var zuText = en ? 'Temporarily closed' : 'Vorübergehend geschlossen';
    function stat() { if (s) s.textContent = zuText; }
    stat(); setTimeout(stat, 600); setTimeout(stat, 2500);
    if (/reservierung|book-a-table/.test(location.pathname)) {
      var w = document.querySelector('.wrap');
      if (w) w.innerHTML = en
        ? '<h1>Temporarily closed</h1><p class="lead">VIENERO is temporarily closed and we are not taking reservations at the moment. We look forward to welcoming you again soon.</p><p class="lead">Questions about existing reservations or vouchers: <a href="mailto:Reservierung@vienero.at">Reservierung@vienero.at</a></p>'
        : '<h1>Vorübergehend geschlossen</h1><p class="lead">Das VIENERO ist vorübergehend geschlossen, Reservierungen sind derzeit nicht möglich. Wir freuen uns darauf, Sie bald wieder bei uns zu begrüßen.</p><p class="lead">Fragen zu bestehenden Reservierungen oder Gutscheinen: <a href="mailto:Reservierung@vienero.at">Reservierung@vienero.at</a></p>';
    }
  }
  if (document.body) zeigen(); else document.addEventListener('DOMContentLoaded', zeigen);
})();
/* VIENERO: Einwilligung fuer Google Analytics und Google Ads Messung mit Consent Mode v2. Ohne Zustimmung keine Cookies. */
(function () {
  var AW = 'AW-18506650716';
  var GA = 'G-FJ2ZZ9SF1T'; /* Google Analytics 4, Property vienero.at */
  var CONV = 'AW-18506650716/FYBXCNr-g5kdENyo1PhE'; /* Seitenaufruf Reservierung (sekundaer) */
  var CONV_TEL = 'AW-18506650716/SwAgCLLTyK8dENyo1PhE'; /* Klick auf Telefonnummer (Website), Wert 15 */
  var KEY = 'vienero_consent_v3'; /* v3 seit 25.11.2026: ChatGPT Anzeigen (OpenAI) dazu, deshalb alle neu fragen */
  var OAI = 'BBYf3SVPXrhV1dn1iDSFQd'; /* OpenAI Ads Pixel, Datenquelle vienero.at Website */
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var lg = (document.documentElement.lang || 'de').toLowerCase().slice(0,2);

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  /* Einwilligungsmodus von Google (Consent Mode v2): Standard ist "abgelehnt".
     Ohne Zustimmung setzt Google keine Cookies und bekommt nur einfache Signale ohne Kennungen. */
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
  gtag('set', 'ads_data_redaction', true);
  /* OpenAI Ads Pixel (ChatGPT Anzeigen): nur mit Zustimmung laden, Reservierung auf der Danke-Seite zaehlen */
  function openai() {
    if (window.oaiq) return;
    !function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var j=d.createElement(s);j.async=1;j.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(j,f);}(window,document,'script','https://bzrcdn.openai.com/sdk/oaiq.min.js');
    window.oaiq('init', { pixelId: OAI });
    if (/danke-reservierung/.test(location.pathname)) window.oaiq('measure', 'appointment_scheduled', { type: 'customer_action' });
  }
  function erlauben() { gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', analytics_storage: 'granted' }); openai(); }
  if (get() === 'yes') erlauben();

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + AW;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', AW);
  gtag('config', GA);
  if (/\/reservierung|\/book-a-table/.test(location.pathname)) gtag('event', 'conversion', { send_to: CONV });

  /* Datumsabhaengige Texte (z. B. neue Sonntagszeiten ab 3.1.2027) automatisch umstellen */
  function datumTexte() {
    var h;
    try { h = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Vienna' })); } catch (e) { h = new Date(); }
    var heute = h.getFullYear() + '-' + ('0' + (h.getMonth() + 1)).slice(-2) + '-' + ('0' + h.getDate()).slice(-2);
    var a = document.querySelectorAll('[data-ab]');
    for (var i = 0; i < a.length; i++) if (heute >= a[i].getAttribute('data-ab')) a[i].innerHTML = a[i].getAttribute('data-neu');
    var b = document.querySelectorAll('[data-bis]');
    for (var j = 0; j < b.length; j++) if (heute >= b[j].getAttribute('data-bis')) b[j].parentNode.removeChild(b[j]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', datumTexte); else datumTexte();

  /* Klicks auf die Telefonnummer zaehlen */
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest ? ev.target.closest('a') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) gtag('event', 'conversion', { send_to: CONV_TEL });
    /* Analytics: wichtige Klicks als eigene Ereignisse */
    if (h.indexOf('tel:') === 0) gtag('event', 'anruf_klick', { send_to: GA, seite: location.pathname });
    else if (/book\.stripe\.com/.test(h)) gtag('event', 'silvester_buchen_klick', { send_to: GA, seite: location.pathname });
    else if (/reservierung\.html|book-a-table\.html|thefork/.test(h)) gtag('event', 'reservieren_klick', { send_to: GA, seite: location.pathname });
    else if (/^mailto:/.test(h)) gtag('event', 'email_klick', { send_to: GA, seite: location.pathname });
  }, true);

  var TT = {
    en: {text: 'We use cookies and similar technologies for statistics and advertising, to improve our website and our offer. With your consent, data is shared with our partners for this purpose. The website works the same either way.', yes: 'Accept', no: 'Decline', more: 'Privacy', href: 'datenschutz.html'},
    fr: {text: "Nous utilisons des cookies et des technologies similaires à des fins de statistiques et de publicité, afin d’améliorer notre site et notre offre. Avec votre accord, des données sont transmises à nos partenaires à cette fin. Le site fonctionne de la même façon dans les deux cas.", yes: 'Accepter', no: 'Refuser', more: 'Confidentialité', href: 'datenschutz.html'},
    it: {text: 'Usiamo cookie e tecnologie simili per statistiche e pubblicità, per migliorare il sito e la nostra offerta. Con il tuo consenso, i dati vengono condivisi con i nostri partner a questo scopo. Il sito funziona allo stesso modo in entrambi i casi.', yes: 'Accetta', no: 'Rifiuta', more: 'Privacy', href: 'datenschutz.html'},
    de: {text: 'Wir verwenden Cookies und ähnliche Technologien für Statistik und Werbung, um unsere Website und unser Angebot zu verbessern. Mit deiner Zustimmung werden dafür Daten an unsere Partner übermittelt. Die Seite funktioniert in beiden Fällen genauso.', yes: 'Akzeptieren', no: 'Ablehnen', more: 'Datenschutz', href: 'datenschutz.html'}
  };
  var T = TT[lg] || TT.de;

  function banner() {
    if (document.getElementById('vnConsent')) return;
    var css = document.createElement('style');
    css.textContent =
      '#vnConsent{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
      'background:#2F3133;color:#F8F5EE;border-radius:0;padding:16px 18px;box-shadow:none;' +
      'font:14px/1.5 Josefin Sans,system-ui,sans-serif}' +
      '#vnConsent p{margin:0 0 12px}#vnConsent a{color:#C8A76A}' +
      '#vnConsent .r{display:flex;gap:10px;flex-wrap:wrap;align-items:center}' +
      '#vnConsent button{flex:1 1 120px;border:0;border-radius:0;padding:10px 16px;font:600 14px Josefin Sans,system-ui,sans-serif;cursor:pointer}' +
      '#vnConsent .y{background:#C8A76A;color:#2F3133}#vnConsent .n{background:transparent;color:#F8F5EE;border:1px solid #AEB2A0}';
    document.head.appendChild(css);
    var d = document.createElement('div');
    d.id = 'vnConsent';
    d.setAttribute('role', 'dialog');
    d.innerHTML = '<p>' + T.text + ' <a href="' + T.href + '">' + T.more + '</a></p>' +
      '<div class="r"><button class="n" type="button">' + T.no + '</button><button class="y" type="button">' + T.yes + '</button></div>';
    d.querySelector('.y').onclick = function () { set('yes'); d.remove(); erlauben(); if (window.vnOrt) window.vnOrt(); };
    d.querySelector('.n').onclick = function () { set('no'); d.remove(); };
    document.body.appendChild(d);
  }

  /* Fuer die Datenschutzseite: Auswahl neu treffen */
  window.vieneroConsentReset = function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };

  var c = get();
  if (c !== 'yes' && c !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner);
    else banner();
  }

  /* ===== Reservieren-Leiste: am Handy unten fix, am Computer als Knopf rechts unten ===== */
  function leiste() {
    var p = location.pathname;
    if (/reservierung|book-a-table|impressum|datenschutz|presse|service|aktion|preopening|jobs|karriere/.test(p)) return;
    if (document.getElementById('vnLeiste')) return;
    var LL = {
      en: {res: 'Book a table', tel: 'Call', info: '★ 4.4 on Google · more than 1,500 reviews'},
      fr: {res: 'Réserver', tel: 'Appeler', info: '★ 4,4 sur Google · plus de 1 500 avis'},
      it: {res: 'Prenota', tel: 'Chiama', info: '★ 4,4 su Google · oltre 1.500 recensioni'},
      de: {res: 'Tisch reservieren', tel: 'Anrufen', info: '★ 4,4 auf Google · über 1.500 Bewertungen'}
    };
    var L = LL[lg] || LL.de;
    /* Text nach Wiener Uhrzeit: tagsueber fuer heute Abend, spaet abends fuer morgen, donnerstags fuers Wochenende */
    var ZT = {
      de: {abend: 'Heute Abend reservieren', morgen: 'Morgen reservieren', we: 'Wochenende reservieren'},
      en: {abend: 'Book for tonight', morgen: 'Book for tomorrow', we: 'Book for the weekend'},
      fr: {abend: 'Réserver pour ce soir', morgen: 'Réserver pour demain', we: 'Réserver pour le week-end'},
      it: {abend: 'Prenota per stasera', morgen: 'Prenota per domani', we: 'Prenota per il weekend'}
    };
    var Z = ZT[lg] || ZT.de, vorwahl = '';
    try {
      var w = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Vienna' }));
      var st = w.getHours(), wt = w.getDay();
      if (wt === 4 && st >= 9 && st < 18) { L.res = Z.we; }
      else if (st >= 9 && st < 18) { L.res = Z.abend; vorwahl = 'heute'; }
      else if (st >= 21) { L.res = Z.morgen; vorwahl = 'morgen'; }
    } catch (e) {}
    /* Auf Feier- und Firmenseiten fuehrt die Leiste zum Anfrageformular statt zur Tischreservierung */
    var anfrageBox = document.getElementById('vnAnfrage');
    if (anfrageBox && /veranstaltungen|weihnachtsfeier|firmenfeier|corporate-events|catering|group-dining|gruppen-restaurant/.test(p)) {
      L.res = lg === 'de' ? 'Angebot anfragen' : 'Request an offer';
      L.info = lg === 'de' ? 'Unverbindliches Angebot innerhalb von 24 Stunden' : 'Tailored offer within 24 hours, no obligation';
      vorwahl = '';
    }
    var css = document.createElement('style');
    css.textContent =
      '#vnLeiste{position:fixed;left:0;right:0;bottom:0;z-index:9000;background:rgba(47,49,51,.97);color:#F8F5EE;' +
      'padding:8px 12px calc(10px + env(safe-area-inset-bottom));box-shadow:none;' +
      'font:12px/1.4 Josefin Sans,system-ui,sans-serif;transform:translateY(110%);transition:transform .35s ease}' +
      '#vnLeiste.zeigen{transform:none}' +
      '#vnLeiste .i{text-align:center;color:#C8A76A;font-size:11.5px;letter-spacing:.3px;margin-bottom:7px}' +
      '#vnLeiste .r{display:flex;gap:8px;max-width:520px;margin:0 auto}' +
      '#vnLeiste a{flex:1;display:block;text-align:center;text-decoration:none;border-radius:0;padding:12px 10px;' +
      'font:600 13px Josefin Sans,system-ui,sans-serif;letter-spacing:.4px}' +
      '#vnLeiste .y{background:#C8A76A;color:#2F3133;flex:1.6}' +
      '#vnLeiste .n{border:1px solid #AEB2A0;color:#F8F5EE}' +
      'body.vnPlatz{padding-bottom:96px}' +
      /* Computer: schmale Karte rechts unten im freien Rand, damit sie keine Inhalte (z. B. Preise im Menu) verdeckt.
         Zwischen 761 und 1199 Pixel ist der Rand zu schmal, dort bleibt die Leiste wie am Handy unten. */
      '@media (min-width:1200px){#vnLeiste{left:auto;right:18px;bottom:18px;border-radius:0;padding:12px;width:214px}' +
      '#vnLeiste .i{font-size:10.5px;margin-bottom:8px}' +
      '#vnLeiste .r{flex-direction:column;gap:6px}' +
      '#vnLeiste a{padding:11px 10px;font-size:13px;white-space:nowrap}' +
      'body.vnPlatz{padding-bottom:0}}';
    document.head.appendChild(css);
    var anker = (anfrageBox && vorwahl === '' && /Angebot|offer/.test(L.res)) ? anfrageBox : (document.getElementById('reservieren') || document.getElementById('reserve') || document.getElementById('reserver') || document.getElementById('prenota'));
    if (anker && anker === anfrageBox && !anker.id) anker = null;
    var ziel = anker ? '#' + anker.id : (lg === 'en' ? 'book-a-table.html' : 'reservierung.html') + (vorwahl ? '?tag=' + vorwahl : '');
    var d = document.createElement('div');
    d.id = 'vnLeiste';
    d.innerHTML = '<div class="i">' + L.info + '</div><div class="r">' +
      '<a class="y" href="' + ziel + '">' + L.res + '</a>' +
      '<a class="n" href="tel:+4319137005">' + L.tel + '</a></div>';
    document.body.appendChild(d);
    document.body.classList.add('vnPlatz');
    /* Springt die Leiste nur zur Box auf derselben Seite, dort gleich den passenden Tag waehlen */
    if (anker && vorwahl) d.querySelector('.y').addEventListener('click', function () {
      var k = document.querySelectorAll('#vnBuchen [data-gruppe="tag"] button')[vorwahl === 'heute' ? 0 : 1];
      if (k && k.getAttribute('aria-pressed') !== 'true') setTimeout(function () { k.click(); }, 450);
    });
    var breit = window.innerWidth > 760;
    var start = (p === '/' || /index\.html$|\/en\.html$/.test(p)) ? (breit ? 260 : window.innerHeight * 0.7) : (breit ? 0 : 160);
    function pruefen() {
      var bannerOffen = !!document.getElementById('vnConsent');
      var y = Math.max(window.scrollY || 0, document.body.scrollTop || 0, document.documentElement.scrollTop || 0);
      if (y > start && !bannerOffen) d.classList.add('zeigen');
      else d.classList.remove('zeigen');
    }
    document.addEventListener('scroll', pruefen, { passive: true, capture: true });
    document.addEventListener('click', function () { setTimeout(pruefen, 50); });
    pruefen();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', leiste);
  else leiste();
})();

/* VIENERO Aperitivo Einladung: nur fuer Besucher, die gerade gehen wollen, ohne zu reservieren.
   Am Computer, wenn die Maus nach oben aus dem Fenster geht; am Handy nach einer Weile auf der Seite,
   aber nie, solange jemand im Buchungskalender tippt. Pro Besucher hoechstens einmal in 30 Tagen.
   Der Gast traegt APERITIVO bei TheFork unter Sonderwuensche ein, so steht es im TheFork Manager. */
(function () {
  try {
    var p = location.pathname;
    /* Wer gebucht hat, bekommt die Einladung danach nicht mehr */
    if (/danke-reservierung/.test(p)) { try { localStorage.setItem('vn_aperitivo', 'gebucht|' + Date.now()); } catch (e) {} return; }
    if (/impressum|datenschutz|presse|service|aktion|preopening|freunde|jobs|karriere/.test(p)) return;
    /* Auf Feier- und Firmenseiten keine Prosecco-Einladung: dort geht es um Angebote, nicht um einen Tisch */
    if (/veranstaltungen|weihnachtsfeier|firmenfeier|corporate-events|catering|group-dining|gruppen-restaurant/.test(p)) return;
    var lg = (document.documentElement.lang || 'de').slice(0, 2).toLowerCase() === 'de' ? 'de' : 'en';
    var T = {
      de: {kick: 'Kleine Einladung', titel: 'Ein Glas Prosecco zur Begrüßung',
           text: 'Reservier jetzt deinen Tisch und füg im letzten Schritt diesen Code bei Sonderwünsche ein. Wir begrüßen dich dann mit einem Glas Prosecco pro Person.',
           klein: 'Gilt für Reservierungen über vienero.at.',
           ja: 'Tisch reservieren', nein: 'Nein danke',
           kopie: 'Code kopieren', kopiert: 'Kopiert ✓',
           uhr: function (n) { return 'Diese Einladung gilt noch ' + n + ' Sekunden'; },
           merk: 'Nicht vergessen: im letzten Schritt <b>APERITIVO</b> bei Sonderwünsche einfügen, dann wartet ein Glas Prosecco auf dich.',
           seite: 'reservierung.html'},
      en: {kick: 'A little invitation', titel: 'A glass of Prosecco to welcome you',
           text: 'Book your table now and paste this code into the special requests field at the last step. We will welcome you with a glass of Prosecco per person.',
           klein: 'Valid for bookings made on vienero.at.',
           ja: 'Book a table', nein: 'No thanks',
           kopie: 'Copy code', kopiert: 'Copied ✓',
           uhr: function (n) { return 'This invitation is valid for ' + n + ' more seconds'; },
           merk: 'Remember: paste <b>APERITIVO</b> into special requests at the last step and a glass of Prosecco is waiting for you.',
           seite: 'book-a-table.html'}
    }[lg];
    var KEY = 'vn_aperitivo';
    function lies() { try { return (localStorage.getItem(KEY) || '').split('|'); } catch (e) { return ['x']; } }
    function merke(v) { try { localStorage.setItem(KEY, v + '|' + Date.now()); } catch (e) {} }
    function ga(a) { try { window.gtag('event', 'aperitivo_einladung', { aktion: a }); } catch (e) {} }
    var st = lies(), art = st[0], zeit = +st[1] || 0;
    function kopieren(knopf) {
      var fertig = function () { knopf.textContent = T.kopiert; };
      try {
        if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText('APERITIVO').then(fertig, alt); return; }
      } catch (e) {}
      alt();
      function alt() {
        try {
          var f = document.createElement('textarea');
          f.value = 'APERITIVO'; f.setAttribute('readonly', ''); f.style.cssText = 'position:fixed;top:-100px;opacity:0';
          document.body.appendChild(f); f.select(); document.execCommand('copy'); f.remove(); fertig();
        } catch (e) {}
      }
    }

    function erinnern() {
      var n = 0;
      (function warte() {
        var box = document.querySelector('#vnBuchen .vnb') || document.querySelector('.vnb');
        if (!box) { if (++n < 30) setTimeout(warte, 300); return; }
        if (box.querySelector('.vn-ap-merk')) return;
        var m = document.createElement('p');
        m.className = 'vn-ap-merk';
        m.innerHTML = T.merk + ' <button type="button" style="margin-left:4px;background:#C8A76A;color:#2F3133;border:0;border-radius:0;padding:4px 10px;font:600 12px Josefin Sans,system-ui,sans-serif;cursor:pointer">' + T.kopie + '</button>';
        m.style.cssText = 'margin:0 0 14px;padding:10px 12px;border-radius:0;background:#2F3133;color:#F8F5EE;font:13px/1.5 Josefin Sans,system-ui,sans-serif';
        m.querySelector('button').addEventListener('click', function () { kopieren(this); });
        box.insertBefore(m, box.firstChild);
      })();
    }
    if (art === 'ja' && Date.now() - zeit < 3 * 864e5) {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', erinnern); else erinnern();
    }
    if (art === 'x' || (art && Date.now() - zeit < 30 * 864e5)) return;

    var offen = false, imKalender = false, startZeit = Date.now();
    /* Tippt jemand im TheFork Kalender, wird die Seite unscharf: dann nie per Zeit stoeren */
    window.addEventListener('blur', function () {
      setTimeout(function () { if (document.activeElement && document.activeElement.tagName === 'IFRAME') imKalender = true; }, 0);
    });

    function zeigen(grund) {
      if (offen || document.getElementById('vnConsent') || document.hidden) return;
      offen = true; merke('gesehen'); ga('gezeigt_' + grund);
      var css = document.createElement('style');
      css.textContent =
        '#vnAp{position:fixed;inset:0;z-index:9500;background:rgba(30,31,33,.55);display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .25s}' +
        '#vnAp.da{opacity:1}' +
        '#vnAp .k{position:relative;max-width:400px;width:100%;background:#F8F5EE;color:#2F3133;border-radius:0;padding:30px 26px 24px;text-align:center;box-shadow:none;font:15px/1.55 Josefin Sans,system-ui,sans-serif}' +
        '#vnAp .kk{font:600 11px/1 Josefin Sans,system-ui,sans-serif;letter-spacing:2.4px;text-transform:uppercase;color:#8E7134;margin:0 0 12px}' +
        '#vnAp h2{font:400 26px/1.2 VIENERO Serif,Arial Narrow,sans-serif;margin:0 0 12px}' +
        '#vnAp p{margin:0 0 12px}' +
        '#vnAp b{font-weight:700;letter-spacing:1px;color:#8E7134}' +
        '#vnAp .kl{font-size:11.5px;color:rgba(47,49,51,.6);margin:0 0 14px}' +
        '#vnAp .code{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1.5px dashed #C8A76A;border-radius:0;padding:8px 8px 8px 16px;margin:0 0 10px;background:#fff}' +
        '#vnAp .code span{font:700 18px/1 Josefin Sans,system-ui,sans-serif;letter-spacing:3px;color:#8E7134}' +
        '#vnAp .code button{background:#2F3133;color:#F8F5EE;border:0;border-radius:0;padding:9px 14px;font:600 12.5px Josefin Sans,system-ui,sans-serif;cursor:pointer;white-space:nowrap}' +
        '#vnAp .uhr{font-size:11.5px;color:rgba(47,49,51,.6);margin:0 0 6px}' +
        '#vnAp .balken{height:3px;background:#EFE8DA;border-radius:0;overflow:hidden;margin:0 0 16px}' +
        '#vnAp .balken i{display:block;height:100%;width:100%;background:#C8A76A;transform-origin:left;transition:transform 1s linear}' +
        '#vnAp a,#vnAp button.n{display:block;width:100%;box-sizing:border-box;border-radius:0;padding:14px;font:600 14px Josefin Sans,system-ui,sans-serif;letter-spacing:.4px;text-decoration:none;cursor:pointer}' +
        '#vnAp a{background:#C8A76A;color:#2F3133;border:0;margin-bottom:8px;outline:none}' +
        '#vnAp a:focus-visible{box-shadow:0 0 0 3px #2F3133}' +
        '#vnAp button.n{background:none;border:0;color:rgba(47,49,51,.65);padding:8px}' +
        '#vnAp .x{position:absolute;top:10px;right:12px;background:none;border:0;font-size:24px;line-height:1;color:rgba(47,49,51,.5);cursor:pointer;padding:6px}' +
        '@media (max-width:560px){#vnAp{align-items:flex-end;padding:0}#vnAp .k{border-radius:0;padding:28px 22px calc(18px + env(safe-area-inset-bottom))}}';
      document.head.appendChild(css);
      var hier = document.getElementById('vnBuchen');
      var d = document.createElement('div');
      d.id = 'vnAp';
      d.setAttribute('role', 'dialog');
      d.setAttribute('aria-modal', 'true');
      d.setAttribute('aria-label', T.titel);
      d.innerHTML = '<div class="k"><button class="x" type="button" aria-label="' + T.nein + '">×</button>' +
        '<p class="kk">' + T.kick + '</p><h2>' + T.titel + '</h2><p>' + T.text + '</p>' +
        '<div class="code"><span>APERITIVO</span><button type="button" class="kp">' + T.kopie + '</button></div>' +
        '<p class="kl">' + T.klein + '</p>' +
        '<p class="uhr" aria-hidden="true">' + T.uhr(30) + '</p><div class="balken" aria-hidden="true"><i></i></div>' +
        '<a href="' + (hier ? '#vnBuchen' : T.seite) + '">' + T.ja + '</a>' +
        '<button class="n" type="button">' + T.nein + '</button></div>';
      document.body.appendChild(d);
      requestAnimationFrame(function () { d.classList.add('da'); });
      try { d.querySelector('.k').setAttribute('tabindex', '-1'); d.querySelector('.k').style.outline = 'none'; d.querySelector('.k').focus({ preventScroll: true }); } catch (e) {}
      /* Echter Countdown: laeuft er ab, schliesst sich das Fenster und kommt 30 Tage nicht wieder.
         Er laeuft nur, solange die Seite sichtbar ist. Wer den Code kopiert oder auf Reservieren tippt, hat angenommen. */
      var rest = 30, uhr = d.querySelector('.uhr'), balken = d.querySelector('.balken i');
      var takt = setInterval(function () {
        if (document.hidden) return;
        rest--;
        uhr.textContent = T.uhr(rest);
        balken.style.transform = 'scaleX(' + (rest / 30) + ')';
        if (rest <= 0) { clearInterval(takt); merke('abgelaufen'); ga('abgelaufen'); zu(); }
      }, 1000);
      var angenommen = false;
      function nein() { if (!angenommen) merke('nein'); zu(); }
      function annehmen() {
        angenommen = true;
        if (takt) { clearInterval(takt); takt = null; }
        uhr.style.visibility = 'hidden'; d.querySelector('.balken').style.visibility = 'hidden';
        merke('ja');
      }
      d.querySelector('.kp').addEventListener('click', function () { annehmen(); ga('kopiert'); kopieren(this); });
      function zu() { if (takt) { clearInterval(takt); takt = null; } d.classList.remove('da'); setTimeout(function () { d.remove(); }, 260); document.removeEventListener('keydown', esc); }
      function esc(e) { if (e.key === 'Escape') nein(); }
      document.addEventListener('keydown', esc);
      d.querySelector('a').addEventListener('click', function (e) {
        annehmen(); ga('angenommen');
        if (hier) { e.preventDefault(); zu(); hier.scrollIntoView({ behavior: 'smooth', block: 'start' }); erinnern(); }
      });
      d.querySelector('button.n').addEventListener('click', nein);
      d.querySelector('.x').addEventListener('click', nein);
      d.addEventListener('click', function (e) { if (e.target === d) nein(); });
    }

    var feinZeiger = window.matchMedia && window.matchMedia('(pointer:fine)').matches;
    if (feinZeiger) {
      /* Computer: Maus verlaesst das Fenster nach oben (Richtung Tab schliessen oder Adressleiste) */
      document.addEventListener('mouseout', function (e) {
        if (!e.relatedTarget && e.clientY <= 0 && Date.now() - startZeit > 6000) zeigen('maus');
      });
    } else {
      /* Handy: auf der Reservierungsseite nach 35 Sekunden, sonst nach 50 Sekunden, nur wenn noch nicht im Kalender getippt */
      var buchSeite = /reservierung|book-a-table/.test(p);
      setTimeout(function () { if (!imKalender) zeigen('zeit'); }, buchSeite ? 35000 : 50000);
    }
    /* Ueberall: Wer kurz weg war (z. B. andere Restaurants verglichen) und zurueckkommt, ist unentschlossen */
    var wegSeit = 0;
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { wegSeit = Date.now(); return; }
      if (wegSeit && Date.now() - wegSeit > 5000 && Date.now() - startZeit > 10000 && !imKalender) setTimeout(function () { zeigen('zurueck'); }, 600);
      wegSeit = 0;
    });
  } catch (e) {}
})();

/* VIENERO Besucherzaehler: zaehlt Seitenaufrufe anonym in der eigenen Google Tabelle.
   Keine Cookies, kein Speicher im Browser, keine IP, keine Kennung. Gespeichert werden nur
   Seite, Herkunft (z. B. google.com), Geraetetyp und Browsersprache.
   Firmenerkennung (seit 02.12.2026): Beim ersten Aufruf eines Besuchs und auf jeder Feier-Seite
   fragt die Seite bei ipapi.is (Berlin, Deutschland) ab, wem das Netz gehoert und wie der
   Anschluss heisst (Reverse DNS). Nur wenn es eine Firma, Behoerde, Bank oder Hochschule ist,
   geht deren Name bzw. Domain mit. Privatanschluesse,
   Mobilfunk und Internetanbieter ergeben nichts. Die IP-Adresse wird nie gespeichert. */
(function () {
  try {
    var ua = navigator.userAgent || '';
    if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(ua)) return;
    var host = location.hostname;
    if (host !== 'vienero.at' && host !== 'www.vienero.at') return;
    var ref = '', neu = 1;
    try { if (document.referrer) ref = new URL(document.referrer).hostname.replace(/^www\./, ''); } catch (e) {}
    if (ref === 'vienero.at') { neu = 0; ref = ''; }
    /* Neu laden, Zurueck-Taste und die Danke-Seite nach einer Buchung sind kein neuer Besuch */
    try {
      var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      if (nav && (nav.type === 'reload' || nav.type === 'back_forward')) neu = 0;
    } catch (e) {}
    if (/danke-reservierung/.test(location.pathname)) neu = 0;
    var zone = '';
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var q = new URLSearchParams(location.search);
    var herkunft = q.get('gclid') || q.get('gbraid') || q.get('wbraid') ? 'Google Anzeige'
                 : (q.get('utm_source') || ref || 'direkt');
    if (!neu) herkunft = '';
    var geraet = /iPad|Tablet/i.test(ua) ? 'Tablet' : (/Mobi|Android|iPhone/i.test(ua) ? 'Handy' : 'Computer');
    var body = JSON.stringify({ typ: 'besuch', seite: location.pathname, herkunft: herkunft,
      geraet: geraet, sprache: (navigator.language || '').slice(0, 2), neu: neu, zone: zone });
    var ziel = 'https://script.google.com/macros/s/AKfycbx4_5Qh1dGi-EBwv_Fz3uUpVO4S-TRnhfEq2SbcNCjtyJXAkBORKECpc1W3AW6Rqy3H/exec';
    var zugestimmt = false;
    try { zugestimmt = localStorage.getItem('vienero_consent_v3') === 'yes'; } catch (e) {}
    /* Feier-Seiten: hier wird jeder Aufruf auf die Firma geprueft, nicht nur der erste des Besuchs */
    var feier = /veranstaltungen|weihnachtsfeier|firmenfeier|corporate-events|catering|group-dining|gruppen-restaurant/.test(location.pathname);
    /* ipapi.is ohne Schluessel liefert nur den Namen des Netzinhabers. Internetanbieter, Mobilfunk,
       Rechenzentren und Cloud werden hier ausgefiltert, uebrig bleiben Firmen, Behoerden, Banken, Hochschulen. */
    var ANBIETER = /(\b(a1|telekom|t-mobile|magenta|hutchison|drei|upc|liwest|kabelplus|kabel|cable|vodafone|swisscom|sunrise|salt mobile|orange|telefonica|o2|1&1|versatel|netcologne|ewe tel|starlink|cloudflare|google|amazon|aws|microsoft|azure|akamai|fastly|apple|meta|facebook|ovh|hetzner|ionos|strato|world4you|digitalocean|linode|vultr|contabo|leaseweb|m247|datacamp|zscaler|nordvpn|proton|mullvad|private internet|isp|broadband|breitband|glasfaser|fiber|fibre|mobile|mobil|wireless|telecom|telecommunication|telekommunikation|communications|internet|hosting|host|datacenter|data center|rechenzentrum|cloud|server|colocation|vpn|proxy|liberty global)\b)|^as\d+/i;
    /* Reverse DNS: Viele Firmen mit fester IP haben einen Namen wie mail.kanzlei-huber.at.
       Daraus wird nur die Domain der Firma genommen. Anschluesse von Internetanbietern
       (z. B. 91-115-1-1.adsl.highway.telekom.at) und Cloud-Dienste ergeben nichts. */
    var ANBIETER_DOMAINS = /(^|\.)(a1\.net|aon\.at|a1\.at|telekom\.at|magenta\.at|t-mobile\.at|upc\.at|chello\.at|drei\.at|3\.at|hutchison\.at|tele2\.at|liwest\.at|kabelplus\.at|salzburg-ag\.at|cablelink\.at|kabsi\.at|inode\.at|utanet\.at|sil\.at|t-ipconnect\.de|telekom\.de|dtag\.de|vodafone\.de|vodafone\.\w+|kabel-deutschland\.de|unitymedia\.de|versatel\.de|1und1\.de|ewe-ip-backbone\.de|netcologne\.de|o2online\.de|m-online\.net|swisscom\.ch|bluewin\.ch|sunrise\.ch|cablecom\.ch|upc\.ch|amazonaws\.com|googleusercontent\.com|1e100\.net|cloudfront\.net|akamaitechnologies\.com|cloudflare\.com|your-server\.de|hetzner\.\w+|ovh\.\w+|linode\.com|digitalocean\.com|starlinkisp\.net|comcast\.net|verizon\.net|btcentralplus\.com|bt\.com|sky\.com|virginm\.net|orange\.fr|wanadoo\.fr|free\.fr|proxad\.net|sfr\.net|bbox\.fr|telecomitalia\.it|tim\.it|fastwebnet\.it|kpn\.net|ziggo\.nl|telefonica\.\w+|rima-tde\.net|otenet\.gr|ttnet\.com\.tr|superonline\.net|t-com\.hr|t-home\.hu|upcbroadband\.cz|chello\.\w+)$/i;
    function firmenDomain(host) {
      host = String(host || '').toLowerCase().replace(/\.$/, '');
      if (!host || host.indexOf('.') < 0) return '';
      if (/\d{1,3}[-.]\d{1,3}[-.]\d{1,3}/.test(host)) return '';          /* IP steckt im Namen: Privatanschluss */
      if (/(^|[.-])(dyn|dynamic|dsl|adsl|vdsl|cable|kabel|pool|dial|dialup|ppp|mobile|mobil|lte|5g|fttx|ftth|cust|customer|client|broadband|res|residential|home|static-ip)([.-]|\d|$)/.test(host)) return '';
      var teile = host.split('.');
      var n = /^(co|or|ac|gv|com|net|org)\.[a-z]{2}$/.test(teile.slice(-2).join('.')) ? 3 : 2;
      var dom = teile.slice(-n).join('.');
      if (ANBIETER_DOMAINS.test(dom) || ANBIETER.test(dom.replace(/\.[a-z.]+$/, ''))) {
        /* Feste IP beim Anbieter, z. B. huber-gmbh.static.a1.net: der vordere Name ist oft die Firma */
        var vorne = teile[0];
        if (teile.length >= 4 && /^[a-z][a-z-]{4,40}$/.test(vorne) &&
            !/^(static|dynamic|router|gateway|gw|mail|smtp|mx|vpn|host|server|cpe|pool|nat|cgnat|proxy|firewall|fw|core|edge|border|bras|bng|unknown|unassigned|reverse|business|kunde|customer|client|office|www)$/.test(vorne)) {
          return (vorne + ' (Anschluss ' + dom + ')').slice(0, 80);
        }
        return '';
      }
      return dom.slice(0, 80);
    }
    /* Abfrage bei ipapi.is: der Firmenname geht immer mit, Ort und Netz nur mit Zustimmung. Die IP-Adresse selbst wird nicht gespeichert. */
    function ortHolen(fertig) {
      var erledigt = false;
      var ende = function (o) { if (!erledigt) { erledigt = true; fertig(o || {}); } };
      setTimeout(function () { ende(); }, 2500);
      try {
        fetch('https://api.ipapi.is/').then(function (r) { return r.json(); }).then(function (j) {
          if (!j || j.error) return ende();
          var txt = function (v) { return typeof v === 'string' ? v : (v && (v.name || v.org)) || ''; };
          var name = txt(j.company).trim();
          var asn = txt(j.asn).replace(/^AS\d+\s*/i, '').trim();
          var o = {};
          if (name && name.length > 2 && !ANBIETER.test(name)) o.firma = name.slice(0, 100);
          var dom = firmenDomain(j.hostname);
          if (dom) { o.domain = dom; if (!o.firma) o.firma = dom; }
          o.ort = [j.city, j.region && j.region !== j.city ? j.region : ''].filter(Boolean).join(', ').slice(0, 60);
          o.land = String(j.country || '').slice(0, 40);
          o.netz = (name || asn).slice(0, 80);
          ende(o);
        }).catch(function () { ende(); });
      } catch (e) { ende(); }
    }
    /* Erkannte Firma als eigener Eintrag (typ 'firma', Blatt "Firmen"); zaehlt nicht als Besuch */
    function firmaSenden(o) {
      if (!o.firma) return;
      senden(JSON.stringify({ typ: 'firma', firma: o.firma, domain: o.domain || '',
        seite: location.pathname, herkunft: herkunft, geraet: geraet, sprache: (navigator.language || '').slice(0, 2) }));
    }
    function senden(b) {
      if (navigator.sendBeacon) navigator.sendBeacon(ziel, new Blob([b], { type: 'text/plain;charset=utf-8' }));
      else fetch(ziel, { method: 'POST', body: b, keepalive: true, mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
    }
    if (zugestimmt && neu) {
      /* wie bisher: mit Zustimmung Besuch samt Ort, dazu die Firma */
      ortHolen(function (o) {
        var d = JSON.parse(body); d.ort = o.ort || ''; d.land = o.land || ''; d.netz = o.netz || '';
        senden(JSON.stringify(d));
        firmaSenden(o);
      });
    } else {
      /* Besuch sofort zaehlen, die Firmenabfrage laeuft danach und kann den Besuch nicht verlieren */
      senden(body);
      if (neu || feier) ortHolen(firmaSenden);
    }

    /* Wer im Hinweis zustimmt, wird einmal mit Ort nachgetragen (zaehlt nicht als neuer Besuch) */
    window.vnOrt = function () {
      zugestimmt = true;
      ortHolen(function (o) {
        if (!o.land) return;
        senden(JSON.stringify({ typ: 'besuch', seite: '/ort ' + location.pathname, herkunft: '', geraet: geraet,
          sprache: (navigator.language || '').slice(0, 2), neu: 0, zone: zone, ort: o.ort, land: o.land, netz: o.netz }));
      });
    };

    /* Klicks auf Reservieren und Anrufen mitzaehlen (als Eintrag "/klick/..." mit der Seite, von der geklickt wurde) */
    var gezaehlt = {};
    window.vnKlick = function (was) {
      var k = was + location.pathname;
      if (gezaehlt[k]) return;
      gezaehlt[k] = 1;
      senden(JSON.stringify({ typ: 'besuch', seite: '/klick/' + was + ' von ' + location.pathname, herkunft: '',
        geraet: geraet, sprache: (navigator.language || '').slice(0, 2), neu: 0 }));
    };
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
      if (!a) return;
      var h = a.getAttribute('href') || '';
      if (/^tel:/.test(h)) window.vnKlick('anrufen');
      else if (/book\.stripe\.com/.test(h)) window.vnKlick('silvester-buchen');
      else if (/reservierung\.html|book-a-table\.html|#reservieren|#reserve|#reserver|thefork/.test(h)) window.vnKlick('reservieren');
    }, true);
  } catch (e) {}
})();
