/* TikTok Pixel — DecastroPT
 * Attivazione: incolla l'ID del pixel (formato C + 20 caratteri) nella costante qui sotto.
 * Se TT_PIXEL_ID è vuoto lo script non fa NIENTE (nessuna richiesta di rete, nessun cookie).
 */
(function () {
  var TT_PIXEL_ID = ""; // <-- es. "C4A1B2C3D4E5F6G7H8I9J0"

  if (!TT_PIXEL_ID) {
    try { console.info("[ttq] pixel non configurato: manca l'ID"); } catch (e) {}
    return;
  }

  // base code ufficiale TikTok
  !function (w, d, t) {
    w.TiktokAnalyticsObject = t;
    var ttq = w[t] = w[t] || [];
    ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie", "holdConsent", "revokeConsent", "grantConsent"];
    ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.instance = function (t) { var e = ttq._i[t] || []; for (var n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
    ttq.load = function (e, n) {
      var r = "https://analytics.tiktok.com/i18n/pixel/events.js", o = n && n.partner;
      ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = r;
      ttq._t = ttq._t || {}; ttq._t[e] = +new Date; ttq._o = ttq._o || {}; ttq._o[e] = n || {};
      var s = d.createElement("script"); s.type = "text/javascript"; s.async = true; s.src = r + "?sdkid=" + e + "&lib=" + t;
      var a = d.getElementsByTagName("script")[0]; a.parentNode.insertBefore(s, a);
    };
    ttq.load(TT_PIXEL_ID);
    ttq.page();
  }(window, document, "ttq");

  // consenso: rispetta il banner (cookie.js espone window.dcConsent quando presente)
  function allowed() {
    try {
      if (typeof window.dcConsent === "function") return window.dcConsent("marketing");
      if (window.dcConsent === false) return false;
    } catch (e) {}
    return true;
  }

  // eventi su CTA chiave (una sola volta per sessione)
  var fired = {};
  function track(name, extra) {
    if (!allowed()) return;
    if (fired[name]) return;
    fired[name] = 1;
    try { window.ttq.track(name, extra || {}); } catch (e) {}
  }

  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a") : null;
    if (!a) return;
    var href = (a.getAttribute("href") || "").toLowerCase();
    if (href.indexOf("wa.me") > -1) track("Contact", { description: "whatsapp" });
    else if (href.indexOf("mailto:") > -1) track("Contact", { description: "email" });
    else if (href.indexOf("assessment") > -1) track("ViewContent", { description: "assessment" });
    else if (href.indexOf("schede") > -1) track("ViewContent", { description: "schede" });
    else if (href.indexOf("tiktok.com") > -1) track("ClickButton", { description: "tiktok" });
    else if (href.indexOf("youtube.com") > -1) track("ClickButton", { description: "youtube" });
  }, { passive: true });
})();
