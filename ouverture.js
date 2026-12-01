/* Statut « Ouvert / Fermé » de la carte de couverture.
   - Horaires lus dans les données structurées (script ld+json de la page) :
     une seule source à tenir à jour, celle que Google lit aussi.
   - Heure de Paris, quel que soit le fuseau du visiteur.
   - Mis à jour chaque minute. Sans JavaScript, la ligne reste masquée. */
(function () {
  var el = document.getElementById('open-status');
  var ld = document.querySelector('script[type="application/ld+json"]');
  if (!el || !ld) return;

  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var SOON = 30; // minutes avant la fermeture : « Ferme bientôt »

  function toMin(hhmm) { var p = hhmm.split(':'); return +p[0] * 60 + +p[1]; }
  function label(min) { // 390 -> « 6h30 », 420 -> « 7h00 »
    var m = min % 60;
    return Math.floor(min / 60) + 'h' + (m < 10 ? '0' : '') + m;
  }

  // Horaires par jour : { Monday: [[390, 1230]], ... }
  var hours = {};
  try {
    var data = JSON.parse(ld.textContent);
    (data.openingHoursSpecification || []).forEach(function (s) {
      [].concat(s.dayOfWeek).forEach(function (d) {
        (hours[d] = hours[d] || []).push([toMin(s.opens), toMin(s.closes)]);
      });
    });
  } catch (e) { return; }

  function parisNow() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris', weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: DAYS.indexOf(o.weekday), min: +o.hour * 60 + +o.minute };
  }

  function render() {
    var now = parisNow();
    var today = hours[DAYS[now.day]] || [];
    var state = 'closed', title = 'Fermé', when = '';

    for (var i = 0; i < today.length; i++) {
      var r = today[i];
      if (now.min >= r[0] && now.min < r[1]) {
        var soon = r[1] - now.min <= SOON;
        state = soon ? 'soon' : 'open';
        title = soon ? 'Ferme bientôt' : 'Ouvert';
        when = (soon ? ' · à ' : ' · ferme à ') + label(r[1]);
        break;
      }
    }

    if (state === 'closed') {
      // Prochaine ouverture : plus tard aujourd'hui, demain, ou un autre jour.
      for (var k = 0; k < 8 && !when; k++) {
        var d = (now.day + k) % 7;
        var slots = (hours[DAYS[d]] || []).slice().sort(function (a, b) { return a[0] - b[0]; });
        for (var j = 0; j < slots.length; j++) {
          if (k > 0 || slots[j][0] > now.min) {
            var dayTxt = k === 0 ? '' : k === 1 ? 'demain ' : JOURS[d] + ' ';
            when = ' · ouvre ' + dayTxt + 'à ' + label(slots[j][0]);
            break;
          }
        }
      }
    }

    el.className = 'open-status is-' + state;
    el.querySelector('b').textContent = title;
    el.querySelector('.when').textContent = when;
    el.hidden = false;
  }

  render();
  setInterval(render, 60 * 1000);
})();
