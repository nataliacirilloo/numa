/* =========================================================
   VIDEO DE YOUTUBE
   Pegá acá el ID del video (o el link completo) cuando esté listo.
   Ejemplos válidos:
     "dQw4w9WgXcQ"
     "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
     "https://youtu.be/dQw4w9WgXcQ"
   Mientras quede vacío, la página muestra un marcador de lugar.
   ========================================================= */
const YOUTUBE_ID = "https://youtu.be/ajehvO8kxAM";

document.documentElement.classList.add("js");

function parseYouTubeId(value) {
  const v = (value || "").trim();
  if (!v) return "";
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  return m ? m[1] : "";
}

function setupVideo() {
  const id = parseYouTubeId(YOUTUBE_ID);
  if (!id) return;

  const frame = document.getElementById("video-frame");
  const placeholder = document.getElementById("video-placeholder");
  const link = document.getElementById("youtube-link");
  const linkText = document.getElementById("youtube-link-text");

  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?rel=0";
  iframe.title = "Video de presentación de NUMA";
  iframe.loading = "lazy";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  if (placeholder) placeholder.remove();
  frame.appendChild(iframe);

  link.href = "https://www.youtube.com/watch?v=" + id;
  link.target = "_blank";
  link.rel = "noopener";
  link.classList.remove("is-disabled");
  link.removeAttribute("aria-disabled");
  linkText.textContent = "Ver en YouTube";
  link.setAttribute("aria-label", "Ver en YouTube (se abre en una pestaña nueva)");
}

function setupDisabledLinks() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[aria-disabled="true"]');
    if (a) e.preventDefault();
  });
}

function setupNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("menu-principal");
  const label = toggle.querySelector(".visually-hidden");
  const iconUse = toggle.querySelector("use");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    label.textContent = open ? "Cerrar menú" : "Abrir menú";
    iconUse.setAttribute("href", open ? "#i-close" : "#i-menu");
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
  });

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Marca en el menú la sección visible
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));
}

setupVideo();
setupDisabledLinks();
setupNav();
