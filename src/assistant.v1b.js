/* Dream For You — petit assistant (v1b : contrôle régulier de la place de la bulle). Aucune IA : des réponses écrites à l'avance, tirées du contenu du site
   (expériences, tarifs, réservation, horaires, adresse), choisies par des mots-clés. Si rien ne correspond, il
   propose d'écrire sur WhatsApp. Au bureau, le QR code ouvre la même conversation WhatsApp depuis le téléphone.
   Aucune requête externe, aucun traceur. La langue suit celle du site (html[lang] : fr, en, de, es). */
(function () {
  'use strict';
  var WA = 'https://wa.me/33749400675';
  var SETMORE = 'https://dreamforyou.setmore.com/';
  var MAPS = 'https://www.google.com/maps/search/?api=1&query=Dream+For+You%2C+191+route+d%27Ingersheim%2C+68000+Colmar';
  var QR = 'M2 2.5h7m1 0h2m2 0h2m2 0h1m1 0h7m-25 1h1m5 0h1m3 0h1m3 0h1m1 0h1m1 0h1m5 0h1m-25 1h1m1 0h3m1 0h1m1 0h7m3 0h1m1 0h3m1 0h1m-25 1h1m1 0h3m1 0h1m2 0h1m1 0h1m1 0h1m2 0h1m1 0h1m1 0h3m1 0h1m-25 1h1m1 0h3m1 0h1m3 0h2m4 0h1m1 0h1m1 0h3m1 0h1m-25 1h1m5 0h1m1 0h1m1 0h3m3 0h1m1 0h1m5 0h1m-25 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-13 1h1m1 0h2m-16 1h1m1 0h1m3 0h2m1 0h3m2 0h2m3 0h1m2 0h1m1 0h1m-25 1h1m1 0h2m5 0h1m1 0h2m1 0h2m2 0h2m1 0h1m1 0h2m-25 1h2m1 0h1m1 0h2m3 0h1m1 0h2m1 0h1m1 0h2m2 0h2m1 0h1m-24 1h1m2 0h2m2 0h1m3 0h1m2 0h1m1 0h1m1 0h1m1 0h1m-21 1h1m1 0h2m1 0h1m1 0h3m1 0h1m1 0h2m1 0h2m5 0h1m-24 1h2m2 0h1m4 0h1m3 0h2m2 0h2m3 0h2m-25 1h2m2 0h1m1 0h1m2 0h7m5 0h2m1 0h1m-20 1h1m2 0h1m6 0h2m1 0h4m-22 1h2m1 0h2m1 0h2m1 0h4m1 0h1m1 0h5m2 0h1m-16 1h2m4 0h1m1 0h1m3 0h1m3 0h1m-25 1h7m1 0h1m2 0h1m1 0h2m1 0h1m1 0h1m1 0h1m3 0h1m-25 1h1m5 0h1m2 0h2m1 0h1m3 0h1m3 0h1m2 0h1m-24 1h1m1 0h3m1 0h1m3 0h2m2 0h7m2 0h1m-24 1h1m1 0h3m1 0h1m4 0h1m2 0h2m1 0h1m2 0h1m1 0h2m-24 1h1m1 0h3m1 0h1m1 0h1m1 0h2m4 0h2m1 0h3m1 0h2m-25 1h1m5 0h1m3 0h3m3 0h5m-21 1h7m1 0h4m2 0h1m1 0h1m1 0h1m2 0h1m2 0h1'; // QR de https://wa.me/33749400675 (segno, correction M, décodé et vérifié)

  var T = {
    fr: {
      open: 'Une question ?', sub: 'Réponses immédiates · Colmar', close: 'Fermer', ph: 'Votre question…', send: 'Envoyer',
      hello: 'Bonjour ! Je réponds aux questions les plus fréquentes : expériences, tarifs, réservation, horaires. Choisissez une question ou écrivez la vôtre.',
      nf: 'Je n’ai pas de réponse toute prête à cette question. Écrivez-nous sur WhatsApp : l’équipe vous répond directement.',
      wa: 'Écrire sur WhatsApp', qr: 'Ou scannez avec votre téléphone', book: 'Réserver sur Setmore', maps: 'Voir l’itinéraire',
      pre: 'Bonjour, j’ai une question : ', pre0: 'Bonjour, j’ai une question sur vos expériences.',
      chips: { exp: 'Quelles expériences ?', prix: 'Les tarifs', resa: 'Comment réserver ?', horaires: 'Les horaires', adresse: 'Où êtes-vous ?', debutant: 'Accessible aux débutants ?' },
      a: {
        exp: 'Six expériences autour de Colmar : excursions en quad dans les Vosges et le vignoble, vol en hélicoptère au-dessus de Colmar, balade à cheval, spa privatisé (sauna, hammam, balnéo), balade en vélo électrique, et dégustation de produits du terroir alsacien.',
        prix: 'Quad : 2 h, 100 € · 4 h, 180 € (1 ou 2 personnes)\nHélicoptère : vol de 40 minutes, 200 €\nCheval : promenade de 2 h, 45 €\nSpa privatisé 2 h : 85 € (2 personnes) · 155 € (4 personnes) · spa + massage 1 h 30, 120 € (2 personnes) · massage en duo 1 h, 80 € par personne\nVélo électrique : location 4 h, 30 €\nDégustation : formule et tarif sur demande',
        resa: 'En ligne sur Setmore : vous choisissez l’activité et la date, vous indiquez vos coordonnées, puis vous validez. Le paiement est sécurisé, et l’équipe vous confirme ensuite chaque détail.',
        horaires: 'Tous les jours, de 9 h à 19 h.',
        adresse: '191 route d’Ingersheim, 68000 Colmar.',
        equip: 'Pour le quad, le casque, les gants et la charlotte sont fournis. Chaque activité est encadrée par des professionnels, dans un cadre sécurisé.',
        debutant: 'Oui : les circuits en quad sont accessibles à tous, la balade à cheval convient aux débutants comme aux cavaliers confirmés, et la balade en vélo électrique est accessible à tous.',
        cadeau: 'Oui : chaque expérience peut être adaptée à vos envies, pour offrir un cadeau original ou organiser une surprise. Précisez vos demandes lors de la réservation, ou écrivez-nous sur WhatsApp.',
        contact: 'Par téléphone ou WhatsApp au +33 7 49 40 06 75, ou par e-mail à dreamforyoucolmar@gmail.com.'
      }
    },
    en: {
      open: 'Any questions?', sub: 'Instant answers · Colmar', close: 'Close', ph: 'Your question…', send: 'Send',
      hello: 'Hello! I answer the most frequent questions: experiences, prices, booking, opening hours. Pick a question or type your own.',
      nf: 'I don’t have a ready answer to that question. Message us on WhatsApp: the team will reply to you directly.',
      wa: 'Message us on WhatsApp', qr: 'Or scan with your phone', book: 'Book on Setmore', maps: 'Get directions',
      pre: 'Hello, I have a question: ', pre0: 'Hello, I have a question about your experiences.',
      chips: { exp: 'Which experiences?', prix: 'Prices', resa: 'How to book?', horaires: 'Opening hours', adresse: 'Where are you?', debutant: 'Beginner-friendly?' },
      a: {
        exp: 'Six experiences around Colmar: quad tours in the Vosges and the vineyards, a helicopter flight over Colmar, horseback riding, a private spa (sauna, hammam, balneo), an e-bike ride, and a tasting of Alsatian local produce.',
        prix: 'Quad: 2 h, €100 · 4 h, €180 (1 or 2 people)\nHelicopter: 40-minute flight, €200\nHorse riding: 2-hour ride, €45\nPrivate spa, 2 h: €85 (2 people) · €155 (4 people) · spa + massage 1 h 30, €120 (2 people) · duo massage 1 h, €80 per person\nE-bike: 4-hour rental, €30\nTasting: format and price on request',
        resa: 'Online on Setmore: choose the activity and the date, enter your details and confirm. Payment is secure, then the team confirms every detail with you.',
        horaires: 'Every day, from 9 am to 7 pm.',
        adresse: '191 route d’Ingersheim, 68000 Colmar, France.',
        equip: 'For the quad, a helmet, gloves and a helmet liner are provided. Every activity is supervised by professionals, in a safe setting.',
        debutant: 'Yes: the quad trails are open to everyone, the horse ride suits beginners and experienced riders alike, and the e-bike ride is accessible to all.',
        cadeau: 'Yes: every experience can be tailored to you, to offer an original gift or plan a surprise. Mention your requests when booking, or message us on WhatsApp.',
        contact: 'By phone or WhatsApp at +33 7 49 40 06 75, or by email at dreamforyoucolmar@gmail.com.'
      }
    },
    de: {
      open: 'Eine Frage?', sub: 'Sofortige Antworten · Colmar', close: 'Schließen', ph: 'Ihre Frage…', send: 'Senden',
      hello: 'Hallo! Ich beantworte die häufigsten Fragen: Erlebnisse, Preise, Buchung, Öffnungszeiten. Wählen Sie eine Frage oder schreiben Sie Ihre eigene.',
      nf: 'Auf diese Frage habe ich keine fertige Antwort. Schreiben Sie uns auf WhatsApp: Das Team antwortet Ihnen direkt.',
      wa: 'Auf WhatsApp schreiben', qr: 'Oder mit dem Handy scannen', book: 'Auf Setmore buchen', maps: 'Route anzeigen',
      pre: 'Hallo, ich habe eine Frage: ', pre0: 'Hallo, ich habe eine Frage zu Ihren Erlebnissen.',
      chips: { exp: 'Welche Erlebnisse?', prix: 'Preise', resa: 'Wie buchen?', horaires: 'Öffnungszeiten', adresse: 'Wo sind Sie?', debutant: 'Für Anfänger?' },
      a: {
        exp: 'Sechs Erlebnisse rund um Colmar: Quad-Touren in den Vogesen und durch die Weinberge, ein Hubschrauberflug über Colmar, ein Ausritt, ein privater Spa (Sauna, Hammam, Balneo), eine E-Bike-Tour und eine Verkostung regionaler Spezialitäten aus dem Elsass.',
        prix: 'Quad: 2 Std. 100 € · 4 Std. 180 € (1 oder 2 Personen)\nHubschrauber: 40-minütiger Flug, 200 €\nReiten: 2-stündiger Ausritt, 45 €\nPrivater Spa, 2 Std.: 85 € (2 Personen) · 155 € (4 Personen) · Spa + Massage 1 Std. 30, 120 € (2 Personen) · Duo-Massage 1 Std., 80 € pro Person\nE-Bike: Miete 4 Std., 30 €\nVerkostung: Angebot und Preis auf Anfrage',
        resa: 'Online über Setmore: Aktivität und Datum wählen, Ihre Daten eingeben und bestätigen. Die Zahlung ist sicher, danach bestätigt Ihnen das Team jedes Detail.',
        horaires: 'Täglich von 9 bis 19 Uhr.',
        adresse: '191 route d’Ingersheim, 68000 Colmar, Frankreich.',
        equip: 'Beim Quad werden Helm, Handschuhe und Sturmhaube gestellt. Jede Aktivität wird von Profis in einem sicheren Rahmen begleitet.',
        debutant: 'Ja: Die Quad-Strecken sind für alle geeignet, der Ausritt passt für Anfänger wie für erfahrene Reiter, und die E-Bike-Tour ist für alle zugänglich.',
        cadeau: 'Ja: Jedes Erlebnis lässt sich nach Ihren Wünschen anpassen, als originelles Geschenk oder als Überraschung. Geben Sie Ihre Wünsche bei der Buchung an oder schreiben Sie uns auf WhatsApp.',
        contact: 'Telefonisch oder per WhatsApp unter +33 7 49 40 06 75 oder per E-Mail an dreamforyoucolmar@gmail.com.'
      }
    },
    es: {
      open: '¿Una pregunta?', sub: 'Respuestas inmediatas · Colmar', close: 'Cerrar', ph: 'Su pregunta…', send: 'Enviar',
      hello: '¡Hola! Respondo a las preguntas más frecuentes: experiencias, precios, reservas, horarios. Elija una pregunta o escriba la suya.',
      nf: 'No tengo una respuesta preparada para esa pregunta. Escríbanos por WhatsApp: el equipo le responderá directamente.',
      wa: 'Escribir por WhatsApp', qr: 'O escanee con su teléfono', book: 'Reservar en Setmore', maps: 'Ver el itinerario',
      pre: 'Hola, tengo una pregunta: ', pre0: 'Hola, tengo una pregunta sobre sus experiencias.',
      chips: { exp: '¿Qué experiencias?', prix: 'Precios', resa: '¿Cómo reservar?', horaires: 'Horarios', adresse: '¿Dónde están?', debutant: '¿Para principiantes?' },
      a: {
        exp: 'Seis experiencias alrededor de Colmar: excursiones en quad por los Vosgos y los viñedos, un vuelo en helicóptero sobre Colmar, un paseo a caballo, un spa privado (sauna, hammam, balneario), un paseo en bicicleta eléctrica y una degustación de productos locales de Alsacia.',
        prix: 'Quad: 2 h, 100 € · 4 h, 180 € (1 o 2 personas)\nHelicóptero: vuelo de 40 minutos, 200 €\nCaballo: paseo de 2 h, 45 €\nSpa privado, 2 h: 85 € (2 personas) · 155 € (4 personas) · spa + masaje 1 h 30, 120 € (2 personas) · masaje en pareja 1 h, 80 € por persona\nBicicleta eléctrica: alquiler 4 h, 30 €\nDegustación: fórmula y precio a consultar',
        resa: 'En línea en Setmore: elija la actividad y la fecha, introduzca sus datos y confirme. El pago es seguro y después el equipo le confirma cada detalle.',
        horaires: 'Todos los días, de 9 a 19 h.',
        adresse: '191 route d’Ingersheim, 68000 Colmar, Francia.',
        equip: 'Para el quad, se proporcionan casco, guantes y sotocasco. Cada actividad está guiada por profesionales, en un entorno seguro.',
        debutant: 'Sí: los circuitos en quad son accesibles para todos, el paseo a caballo es apto tanto para principiantes como para jinetes con experiencia, y la bicicleta eléctrica es accesible para todos.',
        cadeau: 'Sí: cada experiencia se puede adaptar a sus deseos, para hacer un regalo original u organizar una sorpresa. Indique sus peticiones al reservar o escríbanos por WhatsApp.',
        contact: 'Por teléfono o WhatsApp al +33 7 49 40 06 75, o por correo a dreamforyoucolmar@gmail.com.'
      }
    }
  };

  // mots-clés sans accents, toutes langues confondues ; la réponse qui en compte le plus l'emporte
  var K = {
    prix: ['prix', 'tarif', 'cout', 'combien', 'cher', 'euro', '€', 'price', 'cost', 'how much', 'preis', 'kost', 'wie viel', 'precio', 'cuesta', 'cuanto', 'quad', 'helico', 'cheval', 'spa', 'hammam', 'sauna', 'massage', 'masaje', 'velo', 'bike', 'degust', 'tasting', 'pferd', 'reiten', 'fahrrad', 'caballo', 'bicicleta', 'hubschrauber', 'verkost'],
    exp: ['experience', 'activite', 'propos', 'que faire', 'activity', 'activities', 'what can', 'erlebnis', 'aktivitat', 'angebot', 'actividad', 'experiencia', 'ofrec'],
    resa: ['reserv', 'book', 'buch', 'setmore', 'dispon', 'availab', 'verfugbar', 'creneau', 'paiement', 'payer', 'payment', 'zahl', 'pago'],
    horaires: ['horaire', 'heure', 'ouvert', 'ferme', 'quand', 'hours', 'open', 'when', 'offnung', 'uhr', 'wann', 'horario', 'abierto', 'cuando'],
    adresse: ['adresse', 'ou etes', 'ou se trouve', 'situe', 'venir', 'itineraire', 'parking', 'gps', 'address', 'where', 'location', 'direction', 'wo sind', 'wo ist', 'anfahrt', 'direccion', 'donde', 'ubicacion'],
    equip: ['equip', 'casque', 'gant', 'charlotte', 'prevoir', 'apporter', 'tenue', 'vetement', 'bring', 'wear', 'helmet', 'ausrust', 'helm', 'mitbring', 'equipo', 'casco', 'llevar', 'ropa'],
    debutant: ['debut', 'novice', 'premiere fois', 'accessible', 'facile', 'beginner', 'first time', 'easy', 'anfanger', 'einfach', 'principiante', 'facil'],
    cadeau: ['cadeau', 'offrir', 'surprise', 'anniversaire', 'personnalis', 'sur mesure', 'adapt', 'gift', 'voucher', 'birthday', 'custom', 'geschenk', 'gutschein', 'uberrasch', 'regalo', 'sorpresa', 'personaliz'],
    contact: ['contact', 'telephone', 'appeler', 'mail', 'numero', 'joindre', 'phone', 'call', 'telefon', 'anruf', 'llamar', 'correo']
  };
  var CHIPS = ['exp', 'prix', 'resa', 'horaires', 'adresse', 'debutant'];

  function norm(s) { return ' ' + String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9€ ]+/g, ' ').replace(/\s+/g, ' ') + ' '; }
  function match(q) {
    var n = norm(q), best = null, top = 0;
    Object.keys(K).forEach(function (id) {
      var s = 0;
      K[id].forEach(function (k) { if (n.indexOf(k) !== -1) s++; });
      if (s > top) { top = s; best = id; }
    });
    return best;
  }
  function lang() { var l = (document.documentElement.lang || 'fr').slice(0, 2); return T[l] ? l : 'fr'; }
  function L() { return T[lang()]; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function waLink(text) { return WA + '?text=' + encodeURIComponent(text); }

  var css = ''
    + '.dfa-btn{position:fixed;z-index:44;right:max(16px,env(safe-area-inset-right,0px));bottom:calc(env(safe-area-inset-bottom,0px) + 16px);display:flex;align-items:center;gap:10px;min-width:56px;height:56px;padding:0 18px 0 16px;border:0;border-radius:28px;background:var(--forest,#233A2C);color:#fff;font:500 .95rem/1 var(--f-body,system-ui,sans-serif);box-shadow:0 10px 30px -10px rgba(13,20,26,.55);cursor:pointer;transition:transform .25s,opacity .25s}'
    + '.dfa-btn:hover{transform:translateY(-2px)}.dfa-btn svg{width:24px;height:24px;flex:none}'
    + '.dfa-btn.dfa-off{opacity:0;pointer-events:none;transform:translateY(12px)}'
    + '@media (max-width:699px){.dfa-btn{padding:0;justify-content:center}.dfa-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}'
    + '.dfa-panel{position:fixed;z-index:44;right:max(16px,env(safe-area-inset-right,0px));bottom:calc(env(safe-area-inset-bottom,0px) + 84px);width:min(380px,calc(100vw - 32px));max-height:min(620px,calc(100svh - var(--nav-h,64px) - env(safe-area-inset-top,0px) - 104px));display:flex;flex-direction:column;background:var(--paper,#fff);color:var(--ink,#0D141A);border-radius:18px;box-shadow:0 24px 60px -18px rgba(13,20,26,.5);overflow:hidden;font:400 .95rem/1.45 var(--f-body,system-ui,sans-serif);transition:opacity .25s,transform .25s}'
    + '.dfa-panel[hidden]{display:none}'
    + '@media (max-width:599px){.dfa-panel{left:max(8px,env(safe-area-inset-left,0px));right:max(8px,env(safe-area-inset-right,0px));width:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 80px);max-height:calc(100svh - var(--nav-h,64px) - env(safe-area-inset-top,0px) - 96px)}}'
    + '.dfa-head{display:flex;align-items:center;gap:12px;padding:14px 12px 14px 18px;background:var(--forest,#233A2C);color:#fff}'
    + '.dfa-head b{display:block;font:500 1.05rem/1.2 var(--f-display,system-ui,sans-serif)}.dfa-head small{display:block;opacity:.75;font-size:.8rem}'
    + '.dfa-x{margin-left:auto;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:1.5rem;line-height:1;cursor:pointer}.dfa-x:hover{background:rgba(255,255,255,.12)}'
    + '.dfa-log{flex:1;overflow-y:auto;padding:14px 14px 6px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain;background:var(--mist,#EEF1EC)}'
    + '.dfa-m{max-width:88%;padding:9px 13px;border-radius:14px 14px 14px 4px;background:#fff;white-space:pre-line;box-shadow:0 1px 2px rgba(13,20,26,.08)}'
    + '.dfa-m.dfa-u{align-self:flex-end;border-radius:14px 14px 4px 14px;background:var(--forest,#233A2C);color:#fff}'
    + '.dfa-m a{display:inline-block;margin-top:8px;color:var(--forest,#233A2C);font-weight:600}'
    + '.dfa-chips{display:flex;flex-wrap:wrap;gap:6px;padding:2px 0 6px}'
    + '.dfa-chips button{min-height:36px;padding:6px 12px;border:1px solid var(--line,rgba(13,20,26,.16));border-radius:18px;background:#fff;color:var(--ink,#0D141A);font:inherit;font-size:.88rem;cursor:pointer}.dfa-chips button:hover{border-color:var(--forest,#233A2C)}'
    + '.dfa-form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--line,rgba(13,20,26,.12))}'
    + '.dfa-form input{flex:1;min-width:0;height:44px;padding:0 14px;border:1px solid var(--line,rgba(13,20,26,.2));border-radius:22px;font:inherit;font-size:16px;color:inherit;background:#fff}'
    + '.dfa-form button{height:44px;padding:0 16px;border:0;border-radius:22px;background:var(--ink,#0D141A);color:#fff;font:inherit;font-weight:600;cursor:pointer}'
    + '.dfa-foot{display:flex;align-items:center;gap:14px;padding:12px 14px 14px;border-top:1px solid var(--line,rgba(13,20,26,.12))}'
    + '.dfa-wa{flex:1;display:flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 16px;border-radius:24px;background:#25D366;color:#0D141A;font-weight:600;text-decoration:none}.dfa-wa svg{width:22px;height:22px}'
    + '.dfa-qr{display:none;flex:none;text-align:center;font-size:.72rem;line-height:1.25;color:var(--muted,#56585E);width:104px}.dfa-qr svg{display:block;width:96px;height:96px;margin:0 auto 4px;background:#fff}'
    + '@media (min-width:900px) and (pointer:fine){.dfa-qr{display:block}}'
    + '.foot{padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))}'
    + '@media (prefers-reduced-motion:reduce){.dfa-btn,.dfa-panel{transition:none}}';

  var ICON_CHAT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.9 3 3 6.6 3 11c0 2.3 1.1 4.4 2.9 5.9L5 21l4.3-2.2c.9.2 1.8.3 2.7.3 5.1 0 9-3.6 9-8s-3.9-8.1-9-8.1z"/></svg>';
  var ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 5 5.1-1.3A9.8 9.8 0 1 0 12 2.2zm0 17.9c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.5-6c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>';

  function build() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var btn = el('button', 'dfa-btn'); btn.type = 'button'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'dfaPanel');
    btn.innerHTML = ICON_CHAT; var btnText = el('span'); btn.appendChild(btnText);
    var panel = el('div', 'dfa-panel'); panel.id = 'dfaPanel'; panel.hidden = true; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', 'dfaTitle'); panel.setAttribute('data-lenis-prevent', '');
    var head = el('div', 'dfa-head'); var ht = el('div'); var hb = el('b', null, 'Dream For You'); hb.id = 'dfaTitle'; var hs = el('small'); ht.appendChild(hb); ht.appendChild(hs);
    var x = el('button', 'dfa-x', '×'); x.type = 'button'; head.appendChild(ht); head.appendChild(x);
    var log = el('div', 'dfa-log'); log.setAttribute('aria-live', 'polite');
    var form = el('form', 'dfa-form'); var input = el('input'); input.type = 'text'; input.maxLength = 200; input.autocomplete = 'off';
    var send = el('button'); send.type = 'submit'; form.appendChild(input); form.appendChild(send);
    var foot = el('div', 'dfa-foot'); var wa = el('a', 'dfa-wa'); wa.target = '_blank'; wa.rel = 'noopener'; wa.innerHTML = ICON_WA; var waText = el('span'); wa.appendChild(waText);
    var qr = el('div', 'dfa-qr'); qr.innerHTML = '<svg viewBox="0 0 29 29" role="img" aria-label="QR code WhatsApp Dream For You" shape-rendering="crispEdges"><path stroke="#0D141A" d="' + QR + '"/></svg>';
    var qrText = el('span'); qr.appendChild(qrText); foot.appendChild(wa); foot.appendChild(qr);
    panel.appendChild(head); panel.appendChild(log); panel.appendChild(form); panel.appendChild(foot);
    document.body.appendChild(panel); document.body.appendChild(btn);

    var lastQ = '';
    function setWa() { wa.href = waLink(lastQ ? L().pre + lastQ : L().pre0); }
    function say(text, who, extra) {
      var m = el('div', 'dfa-m' + (who === 'u' ? ' dfa-u' : ''), text);
      if (extra) { var a = el('a', null, extra.label); a.href = extra.href; a.target = '_blank'; a.rel = 'noopener'; m.appendChild(document.createElement('br')); m.appendChild(a); }
      log.appendChild(m); log.scrollTop = log.scrollHeight; return m;
    }
    function chips() {
      var c = el('div', 'dfa-chips');
      CHIPS.forEach(function (id) { var b = el('button', null, L().chips[id]); b.type = 'button'; b.addEventListener('click', function () { ask(L().chips[id], id); }); c.appendChild(b); });
      log.appendChild(c);
    }
    function answer(id) {
      var t = L();
      if (!id) { say(t.nf, 'b', { label: t.wa, href: waLink(t.pre + lastQ) }); return; }
      var extra = id === 'resa' ? { label: t.book, href: SETMORE } : id === 'adresse' ? { label: t.maps, href: MAPS } : (id === 'contact' || id === 'cadeau') ? { label: t.wa, href: waLink(t.pre + lastQ) } : null;
      say(t.a[id], 'b', extra);
    }
    function ask(q, id) {
      q = String(q).trim(); if (!q) return;
      lastQ = q; say(q, 'u'); answer(id || match(q)); setWa();
    }
    function render() {
      var t = L();
      btnText.textContent = t.open; btn.setAttribute('aria-label', t.open); hs.textContent = t.sub; x.setAttribute('aria-label', t.close);
      input.placeholder = t.ph; input.setAttribute('aria-label', t.ph); send.textContent = t.send; waText.textContent = t.wa; qrText.textContent = t.qr;
      log.textContent = ''; lastQ = ''; say(t.hello, 'b'); chips(); setWa();
    }
    function open(v) {
      panel.hidden = !v; btn.setAttribute('aria-expanded', String(v));
      if (v) { log.scrollTop = log.scrollHeight; if (matchMedia('(pointer:fine)').matches) input.focus(); } else btn.focus();
    }
    btn.addEventListener('click', function () { open(panel.hidden); });
    x.addEventListener('click', function () { open(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); input.value = ''; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); place(); } });
    document.addEventListener('pointerdown', function (e) { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { open(false); place(); } });
    new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    render();

    // la bulle s'efface pendant le film d'accueil (#hero : ses commandes sont en bas à droite) et pendant le jeu
    // (#jeu : commandes tactiles en bas), tant que le panneau est fermé
    var zones = ['hero', 'jeu'].map(function (id) { return document.getElementById(id); }).filter(Boolean), tick = 0, late = 0;
    function place() {
      tick = 0; var y = innerHeight - 40, off = false;
      zones.forEach(function (z) { var q = z.getBoundingClientRect(); if (q.top < y && q.bottom > y - 30) off = true; });
      btn.classList.toggle('dfa-off', off && panel.hidden);
    }
    // la page bouge aussi sans défilement (jeu qui se charge, film) : un dernier contrôle après l'arrêt, et l'observateur
    addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(place); clearTimeout(late); late = setTimeout(place, 300); }, { passive: true });
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function () { place(); }, { threshold: [0, 0.25, 0.5, 0.75, 1] }); zones.forEach(function (z) { io.observe(z); }); }
    addEventListener('resize', place); x.addEventListener('click', place); place();
    setInterval(function () { if (!document.hidden) place(); }, 800); // la page change aussi de hauteur sans défilement (langue, médias)
    window.DFYAssist = { open: function () { open(true); }, ask: ask, match: match };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
