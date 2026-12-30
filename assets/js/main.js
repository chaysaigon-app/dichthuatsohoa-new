(function () {
  const cfg = window.SITE_CONFIG || {
    phoneDisplay: "0778.752.214",
    zaloNumber: "0778752214",
    email: "sohoavn@gmail.com",
    brandName: "Dịch Thuật Số Hóa",
    brandSub: "UY TÍN TỪ 2007 · TP.HCM",
    companyName: "Công ty CP Công nghệ & Dịch thuật Số Hóa",
    taxId: "1100791068",
    foundedYear: 2007,
    address: "Tầng 1, số 35 Nguyễn Văn Tráng, P. Bến Thành, Quận 1, TP.HCM",
    addressShort: "35 Nguyễn Văn Tráng, Q.1, TP.HCM",
    mapUrl: "https://maps.app.goo.gl/Hkp6dFUA2Ezr3TUb7",
    workingHours: "T2–T6: 8:00–17:30 · T7: 8:00–12:00",
    domain: "https://www.dichthuatsohoa.com"
  };

  // Built-in English fallbacks so existing config.js works without requiring edits
  const enDefaults = {
    brandName: cfg.brandNameEn || "Digitization Translation",
    brandSub: cfg.brandSubEn || "TRUSTED SINCE 2007 · HCMC",
    companyName: cfg.companyNameEn || "Digitization Technology & Translation Corp.",
    address: cfg.addressEn || "Floor 1, 35 Nguyen Van Trang St., Ben Thanh Ward, District 1, Ho Chi Minh City",
    addressShort: cfg.addressShortEn || "35 Nguyen Van Trang, Dist. 1, HCMC",
    workingHours: cfg.workingHoursEn || "Mon–Fri: 8:00–17:30 · Sat: 8:00–12:00"
  };

  const i18n = window.SITE_I18N || { meta: {}, vi: {}, en: {} };
  const STORAGE_KEY = "sohoa_lang";

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang");
      if (qLang === "en" || qLang === "vi") {
        localStorage.setItem(STORAGE_KEY, qLang);
        return qLang;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "vi") return saved;
    } catch (e) {}
    return "vi";
  }

  let currentLang = detectInitialLang();

  function t(key) {
    const dict = i18n[currentLang] || i18n.vi || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    const fallback = i18n.vi || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : "";
  }

  const cleanPhone = String(cfg.zaloNumber || cfg.phoneDisplay).replace(/[^0-9]/g, "");
  const zaloHref = "https://zalo.me/" + cleanPhone;
  const emailHref = "mailto:" + cfg.email;
  const currentYear = new Date().getFullYear();
  const yearsExp = Math.max(17, currentYear - (cfg.foundedYear || 2007));

  // Static bindings (independent of language)
  document.querySelectorAll("[data-phone-link]").forEach(function (el) {
    el.setAttribute("href", zaloHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
  document.querySelectorAll("[data-phone-text]").forEach(function (el) {
    el.textContent = cfg.phoneDisplay;
  });
  document.querySelectorAll("[data-email-text]").forEach(function (el) {
    el.textContent = cfg.email;
  });
  document.querySelectorAll("[data-map-link]").forEach(function (el) {
    el.setAttribute("href", cfg.mapUrl);
  });
  document.querySelectorAll("[data-tax-id]").forEach(function (el) {
    el.textContent = cfg.taxId;
  });
  document.querySelectorAll("[data-years-exp]").forEach(function (el) {
    el.textContent = yearsExp + "+";
  });
  document.querySelectorAll("[data-current-year]").forEach(function (el) {
    el.textContent = currentYear;
  });

  // Sync JSON-LD contact details from config.js
  const ldScript = document.getElementById("ld-local-business");
  if (ldScript) {
    try {
      const ld = JSON.parse(ldScript.textContent);
      ld.telephone = "+84" + cleanPhone.replace(/^0/, "");
      ld.email = cfg.email;
      ld.name = cfg.companyName;
      ld.url = cfg.domain + "/";
      ldScript.textContent = JSON.stringify(ld);
    } catch (e) {}
  }

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Toast helper
  function showToast(msg) {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }

  // Price Estimator references
  const calcLang = document.getElementById("calc-lang");
  const calcDoc = document.getElementById("calc-doc");
  const calcPages = document.getElementById("calc-pages");
  const calcSpeed = document.getElementById("calc-speed");
  const calcTotalEl = document.getElementById("calc-total");
  const calcNoteEl = document.getElementById("calc-note");
  const calcZaloBtn = document.getElementById("calc-zalo-btn");
  const calcEmailBtn = document.getElementById("calc-email-btn");

  const PRICE_MATRIX = {
    en: { id: 10000, civil: 30000, edu: 50000, criminal: 40000, business: 60000, tech: 80000 },
    zh: { id: 20000, civil: 50000, edu: 80000, criminal: 70000, business: 100000, tech: 130000 },
    jp_kr: { id: 25000, civil: 60000, edu: 100000, criminal: 80000, business: 120000, tech: 160000 },
    eu: { id: 25000, civil: 60000, edu: 100000, criminal: 90000, business: 130000, tech: 160000 },
    other: { id: 35000, civil: 80000, edu: 120000, criminal: 100000, business: 150000, tech: 180000 }
  };

  function formatMoney(num) {
    if (currentLang === "en") {
      return num.toLocaleString("en-US") + " VND";
    }
    return num.toLocaleString("vi-VN") + "đ";
  }

  function getSummaryText() {
    if (!calcLang || !calcDoc || !calcPages || !calcSpeed || !calcTotalEl) return "";
    const langText = calcLang.options[calcLang.selectedIndex].text;
    const docText = calcDoc.options[calcDoc.selectedIndex].text;
    const speedText = calcSpeed.options[calcSpeed.selectedIndex].text;
    const pages = Math.max(1, parseInt(calcPages.value, 10) || 1);
    const total = calcTotalEl.textContent;
    return (
      t("calc.summaryIntro") + "\n" +
      t("calc.summaryLang") + langText + "\n" +
      t("calc.summaryDoc") + docText + "\n" +
      t("calc.summaryPages") + pages + t("calc.summaryPagesUnit") + "\n" +
      t("calc.summarySpeed") + speedText + "\n" +
      t("calc.summaryTotal") + total
    );
  }

  function updateEstimate() {
    if (!calcLang || !calcDoc || !calcPages || !calcSpeed || !calcTotalEl) return;
    const lang = calcLang.value;
    const doc = calcDoc.value;
    const pages = Math.max(1, parseInt(calcPages.value, 10) || 1);
    const speedMultiplier = calcSpeed.value === "express" ? 1.5 : 1;
    const unitPrice = (PRICE_MATRIX[lang] && PRICE_MATRIX[lang][doc]) || 30000;
    let total = Math.round(unitPrice * pages * speedMultiplier);

    let discountNote = t("calc.unitNotePrefix") + formatMoney(Math.round(unitPrice * speedMultiplier)) + t("calc.unitNoteSuffix");
    if (pages >= 20) {
      total = Math.round(total * 0.85);
      discountNote = t("calc.discount15");
    } else if (pages >= 10) {
      total = Math.round(total * 0.9);
      discountNote = t("calc.discount10");
    }

    calcTotalEl.textContent = formatMoney(total);
    if (calcNoteEl) calcNoteEl.textContent = discountNote;

    if (calcEmailBtn) {
      const subject = t("calc.emailSubjectPrefix") + calcLang.options[calcLang.selectedIndex].text;
      calcEmailBtn.setAttribute(
        "href",
        emailHref + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(getSummaryText())
      );
    }
    if (calcZaloBtn) calcZaloBtn.setAttribute("href", zaloHref);
  }

  if (calcLang && calcDoc && calcPages && calcSpeed && calcTotalEl) {
    [calcLang, calcDoc, calcPages, calcSpeed].forEach(function (el) {
      el.addEventListener("change", updateEstimate);
      el.addEventListener("input", updateEstimate);
    });
    if (calcZaloBtn) {
      calcZaloBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(getSummaryText()).then(function () {
            showToast(t("calc.toastCopied"));
          }).catch(function () {});
        }
      });
    }
  }

  // Apply language across the entire document
  function applyLanguage(lang, updateUrl) {
    currentLang = lang === "en" ? "en" : "vi";
    document.documentElement.setAttribute("lang", currentLang);

    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}

    if (updateUrl && window.history && window.history.replaceState) {
      try {
        const url = new URL(window.location.href);
        if (currentLang === "en") {
          url.searchParams.set("lang", "en");
        } else {
          url.searchParams.delete("lang");
        }
        window.history.replaceState({}, "", url.toString());
      } catch (e) {}
    }

    // Toggle buttons state
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      const active = btn.getAttribute("data-set-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Meta title & description
    const pageId = document.body.getAttribute("data-page-id");
    const pageMeta = i18n.meta && i18n.meta[pageId] && i18n.meta[pageId][currentLang];
    if (pageMeta) {
      if (pageMeta.title) document.title = pageMeta.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && pageMeta.desc) metaDesc.setAttribute("content", pageMeta.desc);
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && pageMeta.title) ogTitle.setAttribute("content", pageMeta.title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && pageMeta.desc) ogDesc.setAttribute("content", pageMeta.desc);
      const ogLocale = document.querySelector('meta[property="og:locale"]');
      if (ogLocale) ogLocale.setAttribute("content", currentLang === "en" ? "en_US" : "vi_VN");
    }

    // Plain text replacements
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n"));
      if (val !== "") el.textContent = val;
    });

    // Rich inline HTML replacements
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-html"));
      if (val !== "") el.innerHTML = val;
    });

    // Attribute replacements
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-placeholder"));
      if (val !== "") el.setAttribute("placeholder", val);
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-title"));
      if (val !== "") el.setAttribute("title", val);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-aria-label"));
      if (val !== "") el.setAttribute("aria-label", val);
    });

    // Localized mailto links
    document.querySelectorAll("[data-email-link]").forEach(function (el) {
      if (el.id === "calc-email-btn") return; // handled by updateEstimate
      const subjectKey = el.getAttribute("data-i18n-email-subject");
      const subject = subjectKey ? t(subjectKey) : el.getAttribute("data-email-subject");
      el.setAttribute("href", subject ? emailHref + "?subject=" + encodeURIComponent(subject) : emailHref);
    });

    // Localized config-backed brand/company/office fields
    const isEn = currentLang === "en";
    document.querySelectorAll("[data-brand-name]").forEach(function (el) {
      el.textContent = isEn ? enDefaults.brandName : cfg.brandName;
    });
    document.querySelectorAll("[data-brand-sub]").forEach(function (el) {
      el.textContent = isEn ? enDefaults.brandSub : (cfg.brandSub || "UY TÍN TỪ 2007 · TP.HCM");
    });
    document.querySelectorAll("[data-company-name]").forEach(function (el) {
      el.textContent = isEn ? enDefaults.companyName : cfg.companyName;
    });
    document.querySelectorAll("[data-address]").forEach(function (el) {
      el.textContent = isEn ? enDefaults.address : cfg.address;
    });
    document.querySelectorAll("[data-address-short]").forEach(function (el) {
      el.textContent = isEn ? enDefaults.addressShort : cfg.addressShort;
    });
    document.querySelectorAll("[data-hours]").forEach(function (el) {
      el.textContent = isEn ? enDefaults.workingHours : cfg.workingHours;
    });

    updateEstimate();
  }

  // Bind language toggle buttons
  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-set-lang");
      if (target !== currentLang) {
        applyLanguage(target, true);
      }
    });
  });

  // Search filter (ngon-ngu.html)
  const filterInput = document.getElementById("lang-search");
  if (filterInput) {
    const items = document.querySelectorAll("[data-filter-item]");
    const emptyMsg = document.getElementById("filter-empty");
    filterInput.addEventListener("input", function () {
      const q = filterInput.value.trim().toLowerCase();
      let visible = 0;
      items.forEach(function (item) {
        const text = (item.getAttribute("data-filter-item") || item.textContent).toLowerCase();
        const match = !q || text.indexOf(q) !== -1;
        item.style.display = match ? "" : "none";
        if (match) visible++;
      });
      if (emptyMsg) emptyMsg.style.display = visible === 0 ? "block" : "none";
    });
  }

  // Initial render
  applyLanguage(currentLang, false);
})();
