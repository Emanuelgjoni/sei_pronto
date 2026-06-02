/* ===========================================================
   SEI PRONTO TAXI — app logic
   Wires up: language switching, one-tap contact links,
   save-contact (vCard).
   You should not need to edit this file — use js/config.js.
   =========================================================== */
(function () {
  "use strict";

  var C = window.CONFIG || {};
  var I18N = window.I18N || {};
  var LANGS = ["sq", "it", "en"];
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- helpers ---------- */
  function digits(s) { return String(s || "").replace(/[^\d]/g, ""); }

  function handleFromUrl(url) {
    try {
      var p = new URL(url).pathname.split("/").filter(Boolean);
      return p.length ? p[p.length - 1] : "";
    } catch (e) { return ""; }
  }

  /* ---------- contact links ---------- */
  function buildLinks() {
    var tel = "+" + digits(C.phoneIntl);
    $("ctaCall").href = "tel:" + tel;
    $("btnCall").href = "tel:" + tel;
    $("ctaCallNum").textContent = C.phoneDisplay || tel;

    var wa = "https://wa.me/" + digits(C.whatsappIntl) +
             (C.whatsappMessage ? "?text=" + encodeURIComponent(C.whatsappMessage) : "");
    $("btnWa").href = wa;

    var ig = $("btnIg");
    ig.href = C.instagramUrl || "#";
    var igh = handleFromUrl(C.instagramUrl);
    if (igh) ig.querySelector("small").textContent = "@" + igh;

    var fb = $("btnFb");
    fb.href = C.facebookUrl || "#";
    fb.querySelector("small").textContent = C.brandName || "Facebook";

    $("btnLoc").href = C.mapsUrl || "#";

    if (C.email) {
      var m = $("btnMail");
      m.href = "mailto:" + C.email;
      $("mailAddr").textContent = C.email;
      m.hidden = false;
    }

    if (C.available247) $("badge247").hidden = false;

    $("footBrand").textContent = C.brandName || "Sei Pronto Taxi";
    $("footYear").textContent = new Date().getFullYear();
  }

  /* ---------- language ---------- */
  function pickLang(l) { return LANGS.indexOf(l) > -1 ? l : (C.defaultLang || "sq"); }

  function applyLang(lang) {
    lang = pickLang(lang);
    var t = I18N[lang] || {};
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });

    var meta = $("metaDesc");
    if (meta && t.metaDesc) meta.setAttribute("content", t.metaDesc);
    document.title = (C.brandName || "Sei Pronto Taxi") + (t.tagline ? " — " + t.tagline : "");

    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
    });

    try { localStorage.setItem("spt_lang", lang); } catch (e) {}
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem("spt_lang"); } catch (e) {}
    applyLang(saved || C.defaultLang || "sq");
    document.querySelectorAll(".lang__btn").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
    });
  }

  /* ---------- save contact (vCard) ---------- */
  function initVcard() {
    $("btnVcard").addEventListener("click", function () {
      var tel = "+" + digits(C.phoneIntl);
      var lines = [
        "BEGIN:VCARD", "VERSION:3.0",
        "FN:" + (C.brandName || "Sei Pronto Taxi"),
        "ORG:" + (C.brandName || "Sei Pronto Taxi"),
        "TEL;TYPE=CELL:" + tel,
        "TEL;TYPE=WhatsApp:+" + digits(C.whatsappIntl)
      ];
      if (C.email) lines.push("EMAIL:" + C.email);
      if (C.instagramUrl) lines.push("URL:" + C.instagramUrl);
      if (C.facebookUrl) lines.push("URL:" + C.facebookUrl);
      lines.push("NOTE:Taxi 24/7", "END:VCARD");

      var blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Sei-Pronto-Taxi.vcf";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildLinks();
    initLang();
    initVcard();
  });
})();
