const translations = {
  zh: {
    navAbout: "關於",
    navWork: "事蹟",
    navContact: "聯絡",
    heroEyebrow: "臺北醫學大學 / 公共衛生與流行病學",
    heroName: "白其卉",
    heroSubtitle: "專注於流行病學、生物統計、中風與心血管疾病研究，以資料洞察支持公共衛生決策。",
    tagOne: "流行病學",
    tagTwo: "生物統計",
    tagThree: "中風研究",
    tagFour: "心血管疾病",
    heroCta: "開始交流",
    heroSecondary: "查看事蹟",
    chipProjects: "項專案",
    chipPhotos: "研究成果",
    tickerOne: "流行病學",
    tickerTwo: "中風與腦缺血",
    tickerThree: "心血管疾病",
    aboutEyebrow: "關於我",
    aboutTitle: "以公共衛生資料與跨域研究，理解疾病風險與健康決策。",
    aboutCardTitle: "學術人物簡介",
    aboutBio: "白其卉為臺北醫學大學公共衛生相關領域教授，並於臨床醫學、國際醫學研究與應用流行病學等學程合聘。研究聚焦流行病學、生物統計、中風與心血管疾病。",
    statYears: "Scopus h-index",
    statTalks: "篇研究成果",
    valuesTitle: "學歷摘要",
    valuesText: "國立臺灣大學公共衛生學院流行病學研究所博士；公共衛生研究所碩士；高雄醫學院公共衛生學系學士。",
    workEyebrow: "關於我 - 事蹟",
    workTitle: "從公共衛生教育到大型研究計畫的學術軌跡。",
    workOneTitle: "B、C型肝炎篩檢專案管理計畫",
    workOneText: "擔任 115-116 年 B、C 型肝炎篩檢專案管理計畫主持人，計畫期間為 2026 年 1 月至 12 月。",
    workTwoTitle: "公共衛生學院副院長",
    workTwoText: "自 2019 年 8 月起於臺北醫學大學公共衛生學院擔任副院長，持續推動公共衛生教育與研究。",
    workThreeTitle: "公共衛生系所與學科領導",
    workThreeText: "曾任公共衛生學系系主任及醫學系公共衛生學科主任，連結醫學教育、研究方法與健康議題。",
    playEyebrow: "研究能量",
    playTitle: "把學術成果轉化成一眼可讀的研究儀表板。",
    dataOne: "Scopus 引文",
    dataTwo: "研究主題指紋",
    dataThree: "研究領域色票",
    dataSound: "Meta-Analysis",
    contactEyebrow: "聯絡我",
    contactTitle: "研究合作、學術交流與公共衛生議題討論。",
    contactText: "可透過臺北醫學大學專家檔案頁面、ORCID、ResearchGate 或電子郵件與白其卉教授聯繫。",
    footerText: "以原生 HTML、CSS、JavaScript 製作"
  },
  en: {
    navAbout: "About",
    navWork: "Milestones",
    navContact: "Contact",
    heroEyebrow: "Taipei Medical University / Public Health and Epidemiology",
    heroName: "Chyi-Huey Bai",
    heroSubtitle: "Focused on epidemiology, biostatistics, stroke, and cardiovascular disease research, using data insight to support public health decisions.",
    tagOne: "Epidemiology",
    tagTwo: "Biostatistics",
    tagThree: "Stroke Research",
    tagFour: "Cardiovascular Disease",
    heroCta: "Start a Chat",
    heroSecondary: "View Milestones",
    chipProjects: "Projects",
    chipPhotos: "Research Outputs",
    tickerOne: "Epidemiology",
    tickerTwo: "Stroke and Brain Ischemia",
    tickerThree: "Cardiovascular Disease",
    aboutEyebrow: "About",
    aboutTitle: "Understanding disease risk and health decisions through public health data and cross-disciplinary research.",
    aboutCardTitle: "Academic Profile",
    aboutBio: "Chyi-Huey Bai is a professor in public health-related fields at Taipei Medical University, with joint appointments in clinical medicine, international medical research, and applied epidemiology programs. Her research focuses on epidemiology, biostatistics, stroke, and cardiovascular disease.",
    statYears: "Scopus h-index",
    statTalks: "Research Outputs",
    valuesTitle: "Education Summary",
    valuesText: "Ph.D. in Epidemiology, College of Public Health, National Taiwan University; M.S. in Public Health, National Taiwan University; B.S. in Public Health, Kaohsiung Medical College.",
    workEyebrow: "Milestones",
    workTitle: "An academic path spanning public health education and major research projects.",
    workOneTitle: "Hepatitis B and C Screening Project Management",
    workOneText: "Principal investigator for a 2026 Hepatitis B and C screening project management program running from January to December 2026.",
    workTwoTitle: "Vice Dean, College of Public Health",
    workTwoText: "Serving as Vice Dean of the College of Public Health at Taipei Medical University since August 2019, advancing public health education and research.",
    workThreeTitle: "Leadership in Public Health Programs",
    workThreeText: "Previously served as chair of the Department of Public Health and head of the public health discipline in the School of Medicine.",
    playEyebrow: "Research Energy",
    playTitle: "Academic output transformed into a fast-reading research dashboard.",
    dataOne: "Scopus Citations",
    dataTwo: "Research Fingerprint",
    dataThree: "Research Field Palette",
    dataSound: "Meta-Analysis",
    contactEyebrow: "Contact",
    contactTitle: "Research collaboration, academic exchange, and public health dialogue.",
    contactText: "Connect through the Taipei Medical University expert profile, ORCID, ResearchGate, or email.",
    footerText: "Built with native HTML, CSS, and JavaScript"
  }
};

const body = document.body;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const cursorGlow = document.querySelector(".cursor-glow");
const tickerTrack = document.querySelector(".ticker-track");

let currentLang = localStorage.getItem("profileLang") || "zh";
let currentTheme = localStorage.getItem("profileTheme") || "dark";

function applyLanguage(lang) {
  currentLang = lang;
  body.dataset.lang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key] || node.textContent;
  });
  localStorage.setItem("profileLang", lang);

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 8, opacity: 0.35 }, {
      y: 0,
      opacity: 1,
      duration: 0.42,
      stagger: 0.008,
      ease: "power2.out"
    });
  }
}

function applyTheme(theme) {
  currentTheme = theme;
  body.classList.toggle("light", theme === "light");
  localStorage.setItem("profileTheme", theme);
}

function duplicateTicker() {
  tickerTrack.innerHTML += tickerTrack.innerHTML;
}

function animateNumbers() {
  document.querySelectorAll("[data-count]").forEach((node) => {
    const target = Number(node.dataset.count);
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: node,
        start: "top 82%",
        once: true
      },
      onUpdate: () => {
        node.textContent = Math.round(state.value);
      }
    });
  });
}

function initMotion() {
  if (!window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.to("h1 small", {
    backgroundPosition: "240% 0",
    duration: 5,
    repeat: -1,
    ease: "none"
  });

  gsap.from("[data-animate='drop']", {
    y: -28,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.from("[data-animate='headline']", {
    y: 36,
    opacity: 0,
    rotateX: 8,
    duration: 0.9,
    ease: "power3.out"
  });

  gsap.from("[data-animate='text']", {
    y: 26,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    delay: 0.12,
    ease: "power3.out"
  });

  gsap.from("[data-animate='stagger'] span", {
    y: 14,
    opacity: 0,
    scale: 0.98,
    duration: 0.5,
    delay: 0.32,
    stagger: 0.06,
    ease: "power2.out"
  });

  gsap.from("[data-animate='fade']", {
    y: 18,
    opacity: 0,
    duration: 0.7,
    delay: 0.58,
    ease: "power3.out"
  });

  gsap.to("[data-animate='float']", {
    y: -8,
    rotate: 0.35,
    duration: 4.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".orbital-one", {
    x: -24,
    y: 28,
    duration: 9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".orbital-two", {
    x: 26,
    y: -22,
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.utils.toArray("[data-animate='section']").forEach((section) => {
    gsap.from(section, {
      y: 34,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 82%"
      }
    });
  });

  gsap.utils.toArray("[data-animate='card']").forEach((card, index) => {
    gsap.from(card, {
      y: 28,
      opacity: 0,
      scale: 0.99,
      duration: 0.65,
      delay: index % 4 * 0.04,
      ease: "power3.out",
      scrollTrigger: {
        trigger: card,
        start: "top 88%"
      }
    });
  });

  gsap.utils.toArray("[data-animate='timeline']").forEach((item) => {
    gsap.from(item, {
      x: -32,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 86%"
      }
    });
  });

  gsap.to(".bar i", {
    scaleX: 0.72,
    transformOrigin: "left center",
    repeat: -1,
    yoyo: true,
    duration: 2.8,
    ease: "sine.inOut",
    stagger: 0.2
  });

  animateNumbers();
}

function bindPointerGlow() {
  window.addEventListener("pointermove", (event) => {
    if (!window.gsap) {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
      return;
    }

    gsap.to(cursorGlow, {
      x: event.clientX,
      y: event.clientY,
      duration: 0.45,
      ease: "power2.out"
    });
  });
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

duplicateTicker();
applyTheme(currentTheme);
applyLanguage(currentLang);
bindPointerGlow();
initMotion();
