// ===== Footer year =====
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// ===== Join Form (Formspree) =====
const form = document.getElementById("joinForm");
const statusEl = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.textContent = "යවමින්...";
    statusEl.className = "form-status";
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (response.ok) {
        statusEl.textContent = "✅ සාර්ථකව යවන ලදී! ස්තූතියි.";
        statusEl.classList.add("success");
        form.reset();
      } else {
        statusEl.textContent = "❌ යැවීම අසාර්ථක විය. නැවත උත්සාහ කරන්න.";
        statusEl.classList.add("error");
      }
    } catch (error) {
      statusEl.textContent = "⚠️ අන්තර්ජාල දෝෂයක්. නැවත උත්සාහ කරන්න.";
      statusEl.classList.add("error");
    }
  });
}

// ===== Scroll reveal =====
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".feature-card, .kavi-card, .stat-box").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  observer.observe(el);
});

/* ===================================================
   DATA LOADING (localStorage + Defaults)
   =================================================== */
const PROJECTS_KEY = "bydsp_projects_data";
const KAVI_KEY = "bydsp_kavi_data";

function getDefaultProjects() {
  return {
    western: {
      name: "බස්නාහිර පළාත", nameEn: "Western Province",
      projects: [
        { id: "w1", title: "කොළඹ දාන පිංකම", shortDesc: "කොළඹ නගරයේ පැවැත්වූ දාන පිංකම",
          description: "2024 වර්ෂයේ කොළඹ නගරයේ පැවැත්වූ දාන පිංකම. භික්ෂූන් වහන්සේලා 20 නමකට දානය පිළිගැන්වීම සිදු කරන ලදී.",
          thumbnail: "images/project1.jpg",
          photos: ["images/project1.jpg","images/project2.jpg","images/project3.jpg"] },
        { id: "w2", title: "ළමා පොත් බෙදාදීම", shortDesc: "පාසල් ළමුන්ට පොත් බෙදාදීම",
          description: "බස්නාහිර පළාතේ පාසල් 5ක ළමුන් 200 දෙනෙකුට පොත් සහ පාසල් උපකරණ බෙදාදීම සිදු කරන ලදී.",
          thumbnail: "images/project4.jpg",
          photos: ["images/project4.jpg","images/project5.jpg"] },
      ],
    },
    central: {
      name: "මධ්‍යම පළාත", nameEn: "Central Province",
      projects: [
        { id: "c1", title: "මහනුවර දාන පිංකම", shortDesc: "මහනුවර පැවැත්වූ දාන පිංකම",
          description: "මහනුවර ශ්‍රී දළදා මාළිගාව අසල පැවැත්වූ දාන පිංකම. භික්ෂූන් වහන්සේලා 30 නමකට දානය පිළිගැන්වීම සිදු කරන ලදී.",
          thumbnail: "images/project2.jpg",
          photos: ["images/project2.jpg","images/project3.jpg","images/project1.jpg"] },
      ],
    },
    southern: {
      name: "දකුණු පළාත", nameEn: "Southern Province",
      projects: [
        { id: "s1", title: "ගාල්ල ශ්‍රමදානය", shortDesc: "විහාරස්ථානයක ශ්‍රමදානය",
          description: "ගාල්ල දිස්ත්‍රික්කයේ විහාරස්ථානයක පැවැත්වූ ශ්‍රමදානය. ප්‍රජාවේ 50ක් පමණ ස්වේච්ඡාවෙන් සහභාගී වූහ.",
          thumbnail: "images/project3.jpg",
          photos: ["images/project3.jpg","images/project5.jpg"] },
      ],
    },
    northern: {
      name: "උතුරු පළාත", nameEn: "Northern Province",
      projects: [
        { id: "n1", title: "යාපනය පොත් බෙදාදීම", shortDesc: "යාපනය පාසල් ළමුන්ට පොත්",
          description: "යාපනය දිස්ත්‍රික්කයේ පාසල් 3ක ළමුන් 150 දෙනෙකුට පොත් සහ පාසල් උපකරණ බෙදාදීම සිදු කරන ලදී.",
          thumbnail: "images/project4.jpg",
          photos: ["images/project4.jpg","images/project6.jpg"] },
      ],
    },
    eastern: {
      name: "නැගෙනහිර පළාත", nameEn: "Eastern Province",
      projects: [
        { id: "e1", title: "මඩකලපුව ප්‍රජා සේවාව", shortDesc: "ප්‍රජා සුබසාධන වැඩසටහන",
          description: "මඩකලපුව දිස්ත්‍රික්කයේ පවුල් 50කට ආහාර ඇතුළු අත්‍යවශ්‍ය භාණ්ඩ බෙදාදීම සිදු කරන ලදී.",
          thumbnail: "images/project5.jpg",
          photos: ["images/project5.jpg","images/project1.jpg"] },
      ],
    },
    northWestern: {
      name: "වයඹ පළාත", nameEn: "North Western Province",
      projects: [
        { id: "nw1", title: "කුරුණෑගල දාන පිංකම", shortDesc: "කුරුණෑගල දාන පිංකම",
          description: "කුරුණෑගල දිස්ත්‍රික්කයේ පැවැත්වූ දාන පිංකම. භික්ෂූන් වහන්සේලා 25 නමකට දානය පිළිගැන්වීම සිදු කරන ලදී.",
          thumbnail: "images/project1.jpg",
          photos: ["images/project1.jpg","images/project2.jpg"] },
      ],
    },
    uva: {
      name: "ඌව පළාත", nameEn: "Uva Province",
      projects: [
        { id: "u1", title: "බදුල්ල ළමා අධ්‍යාපන ව්‍යාපෘතිය", shortDesc: "බදුල්ල පාසල් දරුවන්ට",
          description: "බදුල්ල දිස්ත්‍රික්කයේ ග්‍රාමීය පාසල් 2ක ළමුන්ට පාසල් උපකරණ බෙදාදීම සිදු කරන ලදී.",
          thumbnail: "images/project2.jpg",
          photos: ["images/project2.jpg","images/project4.jpg"] },
      ],
    },
    sabaragamuwa: {
      name: "සබරගමුව පළාත", nameEn: "Sabaragamuwa Province",
      projects: [
        { id: "sa1", title: "රත්නපුර ප්‍රජා සේවාව", shortDesc: "රත්නපුර ප්‍රජා වැඩසටහන",
          description: "රත්නපුර දිස්ත්‍රික්කයේ පැවැත්වූ ප්‍රජා සුබසාධන වැඩසටහන. පවුල් 40කට සහන ලබා දෙන ලදී.",
          thumbnail: "images/project6.jpg",
          photos: ["images/project6.jpg","images/project3.jpg"] },
      ],
    },
    northCentral: {
      name: "උතුරු මැද පළාත", nameEn: "North Central Province",
      projects: [
        { id: "nc1", title: "අනුරාධපුර දාන පිංකම", shortDesc: "අනුරාධපුර දාන පිංකම",
          description: "අනුරාධපුර පැවැත්වූ දාන පිංකම. භික්ෂූන් වහන්සේලා 40 නමකට දානය පිළිගැන්වීම සිදු කරන ලදී.",
          thumbnail: "images/project1.jpg",
          photos: ["images/project1.jpg","images/project3.jpg","images/project5.jpg"] },
      ],
    },
  };
}

function getDefaultKavi() {
  return [
    { id: "k1", category: "sa", tag: "සෑ කවිය", title: "සදහම් සිසිල", text: "සදහම් සිසිලේ හද පිනවා...", videoId: "dQw4w9WgXcQ" },
    { id: "k2", category: "seth", tag: "සෙත් කවිය", title: "සෙත් සුව", text: "සෙත් සුව වේවා සැම සතුටින්...", videoId: "dQw4w9WgXcQ" },
    { id: "k3", category: "sa", tag: "සෑ කවිය", title: "දහම් සිසිලස", text: "දහම් සිසිලසින් සිත සනසා...", videoId: "dQw4w9WgXcQ" },
    { id: "k4", category: "seth", tag: "සෙත් කවිය", title: "සුබ පැතුම", text: "සුබ දවසක් වේවා ඔබට...", videoId: "dQw4w9WgXcQ" },
  ];
}

function loadProjectsData() {
  try {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return getDefaultProjects();
}

function loadKaviData() {
  try {
    const raw = localStorage.getItem(KAVI_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return getDefaultKavi();
}

/* ===================================================
   PROJECTS PAGE
   =================================================== */
const provinceGrid = document.getElementById("provinceGrid");

if (provinceGrid) {
  const projectsData = loadProjectsData();

  Object.entries(projectsData).forEach(([key, province]) => {
    const card = document.createElement("div");
    card.className = "province-card";
    card.innerHTML = `
      <div class="province-name-en">${province.nameEn}</div>
      <div class="province-name">${province.name}</div>
      <div class="province-count">${province.projects.length} ව්‍යාපෘති</div>
    `;
    card.addEventListener("click", () => showProvince(key));
    provinceGrid.appendChild(card);
  });

  const provincesView = document.getElementById("provincesView");
  const projectsView = document.getElementById("projectsView");
  const detailView = document.getElementById("detailView");
  const provinceTitle = document.getElementById("provinceTitle");
  const projectGrid = document.getElementById("projectGrid");

  function showProvince(key) {
    const province = projectsData[key];
    provinceTitle.textContent = `${province.name} (${province.nameEn})`;
    projectGrid.innerHTML = "";

    if (province.projects.length === 0) {
      projectGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);">මේ පළාතේ තවම ව්‍යාපෘති නෑ.</p>`;
    } else {
      province.projects.forEach((project) => {
        // ✅ Thumbnail එක පාවිච්චි කරනවා (නැත්නම් පළමු photo එක)
        const thumbSrc = project.thumbnail || project.photos[0];

        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
          <img src="${thumbSrc}" alt="${project.title}" loading="lazy" />
          <div class="project-card-body">
            <h3>${project.title}</h3>
            <p>${project.shortDesc || ""}</p>
          </div>
        `;
        card.addEventListener("click", () => showProject(key, project.id));
        projectGrid.appendChild(card);
      });
    }

    provincesView.hidden = true;
    projectsView.hidden = false;
    detailView.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("backToProvinces").addEventListener("click", () => {
    projectsView.hidden = true;
    detailView.hidden = true;
    provincesView.hidden = false;
    stopAutoSlide();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("backToProjects").addEventListener("click", () => {
    detailView.hidden = true;
    projectsView.hidden = false;
    stopAutoSlide();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const carouselTrack = document.getElementById("carouselTrack");
  const carouselDots = document.getElementById("carouselDots");
  const carouselPrev = document.getElementById("carouselPrev");
  const carouselNext = document.getElementById("carouselNext");
  const carousel = document.getElementById("carousel");

  let currentSlide = 0;
  let totalSlides = 0;
  let autoSlideTimer = null;

  function showProject(provinceKey, projectId) {
    const province = projectsData[provinceKey];
    const project = province.projects.find((p) => p.id === projectId);
    if (!project) return;

    document.getElementById("projectTitle").textContent = project.title;
    document.getElementById("projectDesc").textContent = project.description;
    document.getElementById("projectProvince").textContent = province.name;

    carouselTrack.innerHTML = "";
    carouselDots.innerHTML = "";

    project.photos.forEach((photo, i) => {
      const slide = document.createElement("div");
      slide.className = "carousel-slide";
      slide.innerHTML = `<img src="${photo}" alt="${project.title} ${i + 1}" />`;
      carouselTrack.appendChild(slide);

      const dot = document.createElement("button");
      dot.className = "carousel-dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `ඡායාරූපය ${i + 1}`);
      dot.addEventListener("click", () => goToSlide(i));
      carouselDots.appendChild(dot);
    });

    totalSlides = project.photos.length;
    currentSlide = 0;
    updateCarousel();

    const single = totalSlides <= 1;
    carouselPrev.style.display = single ? "none" : "";
    carouselNext.style.display = single ? "none" : "";
    carouselDots.style.display = single ? "none" : "";

    startAutoSlide();

    provincesView.hidden = true;
    projectsView.hidden = true;
    detailView.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    carouselDots.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  function goToSlide(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    updateCarousel();
    restartAutoSlide();
  }

  carouselPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
  carouselNext.addEventListener("click", () => goToSlide(currentSlide + 1));

  function startAutoSlide() {
    stopAutoSlide();
    if (totalSlides <= 1) return;
    autoSlideTimer = setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateCarousel();
    }, 4000);
  }

  function stopAutoSlide() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = null;
    }
  }

  function restartAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  carousel.addEventListener("mouseenter", stopAutoSlide);
  carousel.addEventListener("mouseleave", startAutoSlide);

  document.addEventListener("keydown", (e) => {
    if (detailView.hidden) return;
    if (e.key === "ArrowLeft") carouselPrev.click();
    if (e.key === "ArrowRight") carouselNext.click();
  });
}

/* ===================================================
   KAVI PAGE — Grid (1-line desc) + Detail View
   =================================================== */
const kaviGridView = document.getElementById("kaviGridView");
const kaviDetailView = document.getElementById("kaviDetailView");
const kaviGrid = document.getElementById("kaviGrid");
const PREVIEW_SECONDS = 20;

let kaviListData = [];
let detailPlayer = null;
let detailInterval = null;

if (kaviGrid) {
  kaviListData = loadKaviData();
  renderKaviCards(kaviListData);
  initKaviFilters();
  initKaviDetailControls();
}

function renderKaviCards(list) {
  kaviGrid.innerHTML = "";

  if (list.length === 0) {
    kaviGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);">තවම කවි නෑ.</p>`;
    return;
  }

  list.forEach((k) => {
    const thumbUrl = `https://img.youtube.com/vi/${k.videoId}/hqdefault.jpg`;

    const article = document.createElement("article");
    article.className = "kavi-card video-card";
    article.dataset.category = k.category;
    article.innerHTML = `
      <div class="kavi-thumb-wrap">
        <img src="${thumbUrl}" alt="${k.title}" class="kavi-thumb-img" loading="lazy" />
        <div class="kavi-play-overlay">
          <span class="kavi-play-icon">▶</span>
        </div>
        <span class="yt-preview-badge">20s Preview</span>
      </div>
      <span class="kavi-tag">${k.tag}</span>
      <h3>${k.title}</h3>
      <p class="kavi-card-desc">${k.text || ""}</p>
      <span class="feature-link">විස්තර බලන්න →</span>
    `;
    article.addEventListener("click", () => openKaviDetail(k));
    kaviGrid.appendChild(article);
  });

  document.querySelectorAll(".kavi-card").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
}

function initKaviFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      document.querySelectorAll(".kavi-card").forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

function clearDetailTimer() {
  if (detailInterval) {
    clearInterval(detailInterval);
    detailInterval = null;
  }
}

function onDetailPlayerStateChange(event) {
  const overlay = document.getElementById("ytDetailOverlay");
  if (!overlay) return;

  if (event.data === YT.PlayerState.PLAYING) {
    overlay.hidden = true;
    clearDetailTimer();
    detailInterval = setInterval(() => {
      if (!detailPlayer || !detailPlayer.getCurrentTime) return;
      try {
        if (detailPlayer.getCurrentTime() >= PREVIEW_SECONDS) {
          detailPlayer.pauseVideo();
          overlay.hidden = false;
          clearDetailTimer();
        }
      } catch (e) {}
    }, 250);
  }

  if (event.data === YT.PlayerState.PAUSED) {
    clearDetailTimer();
  }

  if (event.data === YT.PlayerState.ENDED) {
    overlay.hidden = false;
    clearDetailTimer();
  }
}

function openKaviDetail(kavi) {
  document.getElementById("detailKaviTag").textContent = kavi.tag;
  document.getElementById("detailKaviTitle").textContent = kavi.title;
  document.getElementById("detailKaviText").textContent = kavi.text || "";
  document.getElementById("detailWatchBtn").href = `https://www.youtube.com/watch?v=${kavi.videoId}`;

  const overlay = document.getElementById("ytDetailOverlay");
  overlay.hidden = true;
  clearDetailTimer();

  kaviGridView.hidden = true;
  kaviDetailView.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });

  const startPlayer = () => {
    if (!window.YT || !window.YT.Player) return;
    if (!detailPlayer) {
      detailPlayer = new YT.Player("ytDetailPlayer", {
        videoId: kavi.videoId,
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin,
          autoplay: 1,
        },
        events: {
          onStateChange: onDetailPlayerStateChange,
        },
      });
    } else {
      detailPlayer.loadVideoById(kavi.videoId);
    }
  };

  if (window.YT && window.YT.Player) {
    startPlayer();
  } else {
    const wait = setInterval(() => {
      if (window.YT && window.YT.Player) {
        clearInterval(wait);
        startPlayer();
      }
    }, 200);
  }
}

function initKaviDetailControls() {
  const backBtn = document.getElementById("backToKaviGrid");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      clearDetailTimer();
      if (detailPlayer && detailPlayer.pauseVideo) {
        try { detailPlayer.pauseVideo(); } catch (e) {}
      }
      kaviDetailView.hidden = true;
      kaviGridView.hidden = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const replayBtn = document.getElementById("detailReplayBtn");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      const overlay = document.getElementById("ytDetailOverlay");
      overlay.hidden = true;
      if (detailPlayer && detailPlayer.seekTo) {
        try {
          detailPlayer.seekTo(0, true);
          detailPlayer.playVideo();
        } catch (e) {}
      }
    });
  }
}

window.onYouTubeIframeAPIReady = function () {};