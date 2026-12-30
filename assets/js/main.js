(function () {
  const cfg = window.SITE_CONFIG || {
    phoneDisplay: "0909.108.890",
    zaloNumber: "0909108890",
    email: "sohoavn@gmail.com",
    brandName: "Dịch Thuật Số Hóa",
    brandSub: "DIGITIZATION TECHNOLOGY & TRANSLATION CORP.",
    companyName: "Công ty CP Công nghệ & Dịch thuật Số Hóa",
    taxId: "1100791068",
    foundedYear: 2007,
    address: "Tầng 1, số 35 Nguyễn Văn Tráng, P. Bến Thành, Quận 1, TP.HCM",
    addressShort: "35 Nguyễn Văn Tráng, Q.1, TP.HCM",
    mapUrl: "https://maps.app.goo.gl/Hkp6dFUA2Ezr3TUb7",
    workingHours: "T2–T6: 8:00–17:30 · T7: 8:00–12:00",
    domain: "https://www.dichthuatsohoa.com"
  };

  const cleanPhone = String(cfg.zaloNumber || cfg.phoneDisplay).replace(/[^0-9]/g, "");
  const zaloHref = "https://zalo.me/" + cleanPhone;
  const emailHref = "mailto:" + cfg.email;
  const currentYear = new Date().getFullYear();
  const yearsExp = Math.max(17, currentYear - (cfg.foundedYear || 2007));

  document.querySelectorAll("[data-phone-link]").forEach(function (el) {
    el.setAttribute("href", zaloHref);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
  document.querySelectorAll("[data-phone-text]").forEach(function (el) { el.textContent = cfg.phoneDisplay; });

  document.querySelectorAll("[data-email-link]").forEach(function (el) {
    const subject = el.getAttribute("data-email-subject");
    el.setAttribute("href", subject ? emailHref + "?subject=" + encodeURIComponent(subject) : emailHref);
  });
  document.querySelectorAll("[data-email-text]").forEach(function (el) { el.textContent = cfg.email; });

  document.querySelectorAll("[data-company-name]").forEach(function (el) { el.textContent = cfg.companyName; });
  document.querySelectorAll("[data-address]").forEach(function (el) { el.textContent = cfg.address; });
  document.querySelectorAll("[data-address-short]").forEach(function (el) { el.textContent = cfg.addressShort; });
  document.querySelectorAll("[data-map-link]").forEach(function (el) { el.setAttribute("href", cfg.mapUrl); });
  document.querySelectorAll("[data-hours]").forEach(function (el) { el.textContent = cfg.workingHours; });
  document.querySelectorAll("[data-tax-id]").forEach(function (el) { el.textContent = cfg.taxId; });
  document.querySelectorAll("[data-years-exp]").forEach(function (el) { el.textContent = yearsExp + "+"; });
  document.querySelectorAll("[data-current-year]").forEach(function (el) { el.textContent = currentYear; });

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

  const menuBtn = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      const isOpen = mobileDrawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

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

  const calcLang = document.getElementById("calc-lang");
  const calcDoc = document.getElementById("calc-doc");
  const calcPages = document.getElementById("calc-pages");
  const calcSpeed = document.getElementById("calc-speed");
  const calcTotalEl = document.getElementById("calc-total");
  const calcNoteEl = document.getElementById("calc-note");
  const calcZaloBtn = document.getElementById("calc-zalo-btn");
  const calcEmailBtn = document.getElementById("calc-email-btn");

  if (calcLang && calcDoc && calcPages && calcSpeed && calcTotalEl) {
    const PRICE_MATRIX = {
      en: { id: 10000, civil: 30000, edu: 50000, criminal: 40000, business: 60000, tech: 80000 },
      zh: { id: 20000, civil: 50000, edu: 80000, criminal: 70000, business: 100000, tech: 130000 },
      jp_kr: { id: 25000, civil: 60000, edu: 100000, criminal: 80000, business: 120000, tech: 160000 },
      eu: { id: 25000, civil: 60000, edu: 100000, criminal: 90000, business: 130000, tech: 160000 },
      other: { id: 35000, civil: 80000, edu: 120000, criminal: 100000, business: 150000, tech: 180000 }
    };

    function formatVND(num) { return num.toLocaleString("vi-VN") + "đ"; }

    function getSummaryText() {
      const langText = calcLang.options[calcLang.selectedIndex].text;
      const docText = calcDoc.options[calcDoc.selectedIndex].text;
      const speedText = calcSpeed.options[calcSpeed.selectedIndex].text;
      const pages = Math.max(1, parseInt(calcPages.value, 10) || 1);
      const total = calcTotalEl.textContent;
      return (
        "Chào Dịch Thuật Số Hóa, tôi muốn nhận báo giá chính xác:\n" +
        "- Ngôn ngữ: " + langText + "\n" +
        "- Loại tài liệu: " + docText + "\n" +
        "- Số trang ước tính: " + pages + " trang\n" +
        "- Tốc độ: " + speedText + "\n" +
        "- Tạm tính trên web: " + total
      );
    }

    function updateEstimate() {
      const lang = calcLang.value;
      const doc = calcDoc.value;
      const pages = Math.max(1, parseInt(calcPages.value, 10) || 1);
      const speedMultiplier = calcSpeed.value === "express" ? 1.5 : 1;
      const unitPrice = (PRICE_MATRIX[lang] && PRICE_MATRIX[lang][doc]) || 30000;
      let total = Math.round(unitPrice * pages * speedMultiplier);

      let discountNote = "Đơn giá tham khảo: " + formatVND(Math.round(unitPrice * speedMultiplier)) + "/trang";
      if (pages >= 20) {
        total = Math.round(total * 0.85);
        discountNote = "Đã áp dụng chiết khấu 15% cho hồ sơ từ 20 trang";
      } else if (pages >= 10) {
        total = Math.round(total * 0.9);
        discountNote = "Đã áp dụng chiết khấu 10% cho hồ sơ từ 10 trang";
      }

      calcTotalEl.textContent = formatVND(total);
      if (calcNoteEl) calcNoteEl.textContent = discountNote;

      if (calcEmailBtn) {
        const subject = "Yêu cầu báo giá dịch thuật - " + calcLang.options[calcLang.selectedIndex].text;
        calcEmailBtn.setAttribute(
          "href",
          emailHref + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(getSummaryText())
        );
      }
      if (calcZaloBtn) calcZaloBtn.setAttribute("href", zaloHref);
    }

    [calcLang, calcDoc, calcPages, calcSpeed].forEach(function (el) {
      el.addEventListener("change", updateEstimate);
      el.addEventListener("input", updateEstimate);
    });

    if (calcZaloBtn) {
      calcZaloBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(getSummaryText()).then(function () {
            showToast("Đã sao chép yêu cầu! Chỉ cần dán vào khung chat Zalo.");
          }).catch(function () {});
        }
      });
    }

    updateEstimate();
  }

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
})();
