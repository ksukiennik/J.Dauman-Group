/* Two-minute check: suggests a starting point and passes it to the enquiry form on the home page */
(function () {
  var quiz = document.getElementById('quiz'); if (!quiz) return;
  var qres = document.getElementById('qres'), qerr = document.getElementById('qerr');
  quiz.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = function (k) { var i = quiz.querySelector('input[name=' + k + ']:checked'); return i ? i.value : ''; };
    var a = {q1: v('q1'), q2: v('q2'), q3: v('q3'), q4: v('q4')};
    if (!a.q1 || !a.q2 || !a.q3 || !a.q4) { qerr.style.display = 'block'; return; }
    qerr.style.display = 'none';
    var r;
    if (a.q4 === 'now' && (a.q2 === 'none' || a.q2 === 'orders')) r = {t: 'Start with a First Shipment Plan', d: 'You have a live opportunity. Work out the delivered price, the importer role and the paperwork before you quote.', st: 'order'};
    else if (a.q2 === 'euwh' && a.q1 === 'we') r = {t: 'Poland for your next stage of growth', d: 'With customers mainly in Western Europe and an EU warehouse already, Poland may not replace your current hub. It may be the right base for growth in Central Europe. Let’s look at your plans together.', st: 'local'};
    else if ((a.q2 === 'pallets' || a.q2 === 'orders' || a.q2 === 'euwh') && (a.q1 === 'pl' || a.q1 === 'de' || a.q3 === 'yes')) r = {t: 'Stock in Poland looks worth testing', d: 'Regular EU sales, customers in Central Europe or Germany, or a need for parts and service all point to a closer look at holding stock in Poland. Start with Operations Setup.', st: 'local'};
    else r = {t: 'Start with a Market Entry Review', d: 'Test demand for one product, compare direct sales with a distributor and decide whether Poland is the right first market before you spend more.', st: 'exploring'};
    qres.innerHTML = '';
    var h = document.createElement('h3'); h.textContent = r.t;
    var p = document.createElement('p'); p.textContent = r.d;
    var go = document.createElement('a');
    go.href = 'index.html?stage=' + r.st + '&note=' + encodeURIComponent('Two-minute check result: ' + r.t + '. ') + '#contact';
    go.textContent = 'Send this to our team';
    qres.appendChild(h); qres.appendChild(p); qres.appendChild(go); qres.style.display = 'block';
    (window.dataLayer = window.dataLayer || []).push({event: 'quiz_completed', result: r.st});
  });
})();
