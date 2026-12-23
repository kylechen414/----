/* ==========================================================================
   實踐旅行社｜高雄一日遊 — 互動腳本
   ========================================================================== */
(function () {
  "use strict";

  const SEARCH_INDEX = [
    {
      title: "高雄一日遊｜行程介紹",
      desc: "平日 NT$1,299 起，四人同行再享優惠，專車接送＋來回船票＋專業領隊。",
      href: "index.html#a1",
    },
    {
      title: "一日行程時間表",
      desc: "上午駁二・大港橋、鹽埕老街小吃、旗津渡輪燈塔、西子灣夕陽、高流夜景。",
      href: "index.html#itinerary",
    },
    {
      title: "集合時間與地點",
      desc: "2026年12月1日 10:00 於旗山轉運站集合，附 Google 地圖導航連結。",
      href: "index.html#meeting",
    },
    {
      title: "駁二藝術特區介紹",
      desc: "大勇倉庫群、大義倉庫群、蓬萊倉庫群與全台首座水平旋轉大港橋。",
      href: "index.html#a2",
    },
    {
      title: "精選港都影音",
      desc: "高雄介紹、遇見老城區風景、鹽埕一日遊精選 YouTube 影片。",
      href: "index.html#videos",
    },
    {
      title: "經典港都一日遊（NT$1,299）",
      desc: "最受歡迎全包式行程，專車接送、旗津渡輪與專業導覽一次到位。",
      href: "shop.html#packages",
    },
    {
      title: "駁二鹽埕文青半日遊（NT$799）",
      desc: "慢步三大倉庫群、大港橋旋轉秀與鹽埕老街經典小吃巡禮。",
      href: "shop.html#packages",
    },
    {
      title: "旗津西子灣夕陽慢旅（NT$1,599）",
      desc: "旗津星空隧道、純白燈塔、西子灣金黃落日與海港晚餐推薦。",
      href: "shop.html#packages",
    },
    {
      title: "聯絡實踐旅行社",
      desc: "845 高雄市內門區大學路200號｜電話 07-6678888｜itc4331@g2.usc.edu.tw",
      href: "contact.html",
    },
  ];

  /* Sticky Header shadow */
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );
  }

  /* Mobile Nav Toggle */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open", !expanded);
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      });
    });
  }

  /* Hero Carousel */
  const carousel = document.getElementById("heroCarousel");
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
    const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
    const prevBtn = document.getElementById("carouselPrev");
    const nextBtn = document.getElementById("carouselNext");
    const locLabel = document.getElementById("slideLocation");
    let current = 0;
    let timer = null;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      dots.forEach((d, i) => {
        d.classList.toggle("active", i === current);
        d.setAttribute("aria-current", i === current ? "true" : "false");
      });
      if (locLabel && slides[current].dataset.location) {
        locLabel.textContent = slides[current].dataset.location;
      }
    }

    function startAuto() {
      if (reducedMotion || timer) return;
      timer = window.setInterval(() => goTo(current + 1), 5500);
    }

    function stopAuto() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        stopAuto();
        goTo(current - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        stopAuto();
        goTo(current + 1);
        startAuto();
      });
    }
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        stopAuto();
        goTo(i);
        startAuto();
      });
    });

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goTo(current - 1);
      if (e.key === "ArrowRight") goTo(current + 1);
    });

    let touchStartX = 0;
    carousel.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    carousel.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) > 48) {
          stopAuto();
          goTo(dx > 0 ? current - 1 : current + 1);
          startAuto();
        }
      },
      { passive: true }
    );

    startAuto();
  }

  /* Pier-2 Warehouse Zone Tabs */
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  if (tabBtns.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        tabPanels.forEach((panel) => {
          panel.classList.toggle("active", panel.id === target);
        });
      });
    });
  }

  /* Toast Helper */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  document.querySelectorAll("[data-toast]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(el.dataset.toast);
    });
  });

  /* Search Modal */
  const searchModal = document.getElementById("searchModal");
  const searchOpen = document.getElementById("searchOpen");
  const searchClose = document.getElementById("searchClose");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  function renderSearch(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? SEARCH_INDEX.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q)
        )
      : SEARCH_INDEX.slice(0, 5);

    if (!matches.length) {
      searchResults.innerHTML =
        '<li class="search-empty">找不到相關內容，試試「駁二」、「旗津」、「集合」或「1299」。</li>';
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (item) =>
          `<li class="search-result-item"><a href="${item.href}"><span class="search-result-title">${item.title}</span><span class="search-result-desc">${item.desc}</span></a></li>`
      )
      .join("");
  }

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (searchOpen && searchModal) {
    searchOpen.addEventListener("click", () => {
      openModal(searchModal);
      renderSearch("");
      window.setTimeout(() => searchInput && searchInput.focus(), 60);
    });
    if (searchClose) {
      searchClose.addEventListener("click", () => closeModal(searchModal));
    }
    searchModal.addEventListener("click", (e) => {
      if (e.target === searchModal) closeModal(searchModal);
    });
    if (searchInput) {
      searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
    }
    if (searchResults) {
      searchResults.addEventListener("click", (e) => {
        if (e.target.closest("a")) closeModal(searchModal);
      });
    }
  }

  /* Booking Modal */
  const bookingModal = document.getElementById("bookingModal");
  const bookingClose = document.getElementById("bookingClose");
  const bookingForm = document.getElementById("bookingForm");
  const bookingPkg = document.getElementById("bookingPackage");
  const bookingCount = document.getElementById("bookingCount");
  const bookingTotal = document.getElementById("bookingTotal");
  const bookingDiscountHint = document.getElementById("bookingDiscountHint");
  const bookingFeedback = document.getElementById("bookingFeedback");

  const PKG_PRICES = {
    "經典港都一日遊": 1299,
    "駁二鹽埕文青半日遊": 799,
    "旗津西子灣夕陽慢旅": 1599,
  };

  function updateBookingPrice() {
    if (!bookingPkg || !bookingCount || !bookingTotal) return;
    const unit = PKG_PRICES[bookingPkg.value] || 1299;
    const count = Math.max(1, parseInt(bookingCount.value || "1", 10));
    const discount = count >= 4 ? 0.92 : 1;
    const total = Math.round(unit * count * discount);
    bookingTotal.textContent = `NT$ ${total.toLocaleString("zh-Hant-TW")}`;
    if (bookingDiscountHint) {
      bookingDiscountHint.textContent =
        count >= 4 ? "已套用四人同行 92 折試算" : "四人同行再享優惠（試算 92 折）";
    }
  }

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (bookingFeedback) bookingFeedback.classList.remove("visible");
      if (bookingPkg && btn.dataset.package) {
        bookingPkg.value = btn.dataset.package;
      }
      updateBookingPrice();
      openModal(bookingModal);
    });
  });

  if (bookingClose && bookingModal) {
    bookingClose.addEventListener("click", () => closeModal(bookingModal));
    bookingModal.addEventListener("click", (e) => {
      if (e.target === bookingModal) closeModal(bookingModal);
    });
  }
  if (bookingPkg) bookingPkg.addEventListener("change", updateBookingPrice);
  if (bookingCount) bookingCount.addEventListener("input", updateBookingPrice);

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("bookingName")?.value || "").trim();
      const phone = (document.getElementById("bookingPhone")?.value || "").trim();
      if (!name || !phone) {
        showToast("請填寫聯絡姓名與電話");
        return;
      }
      if (bookingFeedback) {
        bookingFeedback.textContent = `已收到 ${name} 的「${bookingPkg.value}」（${bookingCount.value} 位）預約詢問！我們將於 1 個工作天內透過 ${phone} 與您確認（示範表單，未實際扣款）。`;
        bookingFeedback.classList.add("visible");
      }
      bookingForm.reset();
      updateBookingPrice();
    });
  }

  /* Contact Form */
  const contactForm = document.getElementById("contactForm");
  const contactFeedback = document.getElementById("contactFeedback");
  if (contactForm && contactFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("contactName")?.value || "").trim();
      const email = (document.getElementById("contactEmail")?.value || "").trim();
      if (!name || !email) {
        showToast("請填寫姓名與電子信箱");
        return;
      }
      contactFeedback.textContent = `感謝 ${name}！我們已收到您的訊息，將儘快回覆至 ${email}（示範表單，請以電話或信箱直接聯繫）。`;
      contactFeedback.classList.add("visible");
      contactForm.reset();
    });
  }

  /* Global ESC close */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(searchModal);
      closeModal(bookingModal);
      if (navToggle && navLinks) {
        navToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      }
    }
  });

  /* Subtle Scroll Reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();
