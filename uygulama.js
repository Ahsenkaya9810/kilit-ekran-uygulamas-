// Siyah ekrana dokun → ekran yanar, bildirim gelir. Ekrana iki kez dokun → başa döner (siyah).
(function () {
  const $ = (s) => document.getElementById(s), A = AYARLAR;
  $("saat").textContent = $("dSaat").textContent = A.saat;
  $("tarih").textContent = A.tarih;
  $("uyg").textContent = A.uygulama; $("baslik").textContent = A.baslik; $("mesaj").textContent = A.mesaj;
  if (!A.baslik) $("baslik").remove();
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

  let ses = null;
  function cal() {
    if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
    try {
      ses = ses || new (window.AudioContext || window.webkitAudioContext)();
      [[0, 988], [0.12, 1319]].forEach(([t, f]) => {
        const o = ses.createOscillator(), g = ses.createGain(), b = ses.currentTime + t;
        o.frequency.value = f; g.gain.setValueAtTime(0.0001, b); g.gain.exponentialRampToValueAtTime(0.2, b + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, b + 0.3); o.connect(g).connect(ses.destination); o.start(b); o.stop(b + 0.32);
      });
    } catch (e) {}
  }
  $("siyah").addEventListener("click", () => {
    try { document.documentElement.requestFullscreen({ navigationUI: "hide" }); } catch (e) {}
    try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    setTimeout(() => { $("siyah").classList.add("acik"); setTimeout(() => { $("bildirim").classList.add("var"); cal(); }, 300); }, A.gecikme * 1000);
  });
  let son = 0;
  document.querySelector(".ekran").addEventListener("click", (e) => {
    if (e.target.id === "siyah") return;
    const t = Date.now(); if (t - son < 400) { $("bildirim").classList.remove("var"); $("siyah").classList.remove("acik"); } son = t;
  });
})();
