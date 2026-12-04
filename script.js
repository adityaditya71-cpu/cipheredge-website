/* CipherEdge website interactions
   Configure your contact details and social links below. */
const CIPHEREDGE_CONFIG = {
  // Optional: set a real business email address (shown in Contact & Footer).
  contactEmail: "",
  // Formspree endpoint for the contact form.
  formEndpoint: "https://formspree.io/f/mqpbzbpe",
  // Optional social links (shown in Contact & Footer when filled in).
  instagramUrl: "",
  xUrl: "",
  linkedinUrl: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("main-nav");
  const currentYear = document.getElementById("current-year");
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  // Mobile navigation
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      document.body.classList.toggle("menu-open", open);
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");
      });
    });
  }

  // Highlight active nav link
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Optional hero showreel / editorial image
  const heroMedia = document.getElementById("hero-media");
  const heroConfig = window.CIPHEREDGE_HERO;
  if (heroMedia && heroConfig) {
    const heroUrl = (heroConfig.url || "").trim();
    const heroPoster = (heroConfig.poster || "").trim();
    if (heroUrl) {
      heroMedia.hidden = false;
      mountVideoSlot(heroMedia, heroUrl, heroConfig.title || "CipherEdge showreel", heroPoster);
    } else if (heroPoster) {
      heroMedia.hidden = false;
      const img = document.createElement("img");
      img.src = heroPoster;
      img.alt = heroConfig.title || "CipherEdge editing frame";
      heroMedia.replaceChildren(img);
    }
  }

  // Portfolio category filter
  document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach(item => item.classList.toggle("active", item === button));
      document.querySelectorAll(".portfolio-item").forEach(item => {
        item.hidden = filter !== "all" && item.dataset.category !== filter;
      });
    });
  });

  // Render portfolio videos from video-config.js
  const videos = Array.isArray(window.CIPHEREDGE_VIDEOS) ? window.CIPHEREDGE_VIDEOS : [];
  document.querySelectorAll("[data-video-slot]").forEach(slot => {
    const index = Number(slot.dataset.videoSlot);
    const video = videos[index];
    if (!video) return;

    const item = slot.closest(".portfolio-item");
    if (item && video.title) {
      const title = item.querySelector(".portfolio-meta h3");
      if (title) title.textContent = video.title;
    }
    if (item && video.description) {
      const desc = item.querySelector(".portfolio-meta p");
      if (desc) desc.textContent = video.description;
    }

    const url = (video.url || "").trim();
    const thumb = (video.thumbnail || "").trim();
    if (!url) return;

    mountVideoSlot(slot, url, video.title || `CipherEdge video ${index + 1}`, thumb);
  });

  // Render optional email & social links in Contact and Footer
  const contactLinks = document.getElementById("contact-links");
  const footerLinks = document.getElementById("footer-links");
  const extras = [];
  if (CIPHEREDGE_CONFIG.contactEmail.trim()) {
    extras.push({ label: CIPHEREDGE_CONFIG.contactEmail.trim(), href: `mailto:${CIPHEREDGE_CONFIG.contactEmail.trim()}`, external: false });
  }
  if (CIPHEREDGE_CONFIG.instagramUrl.trim()) {
    extras.push({ label: "Instagram", href: CIPHEREDGE_CONFIG.instagramUrl.trim(), external: true });
  }
  if (CIPHEREDGE_CONFIG.xUrl.trim()) {
    extras.push({ label: "X", href: CIPHEREDGE_CONFIG.xUrl.trim(), external: true });
  }
  if (CIPHEREDGE_CONFIG.linkedinUrl.trim()) {
    extras.push({ label: "LinkedIn", href: CIPHEREDGE_CONFIG.linkedinUrl.trim(), external: true });
  }

  if (extras.length) {
    if (contactLinks) contactLinks.replaceChildren(...extras.map(makeLink));
    if (footerLinks) extras.forEach(item => footerLinks.appendChild(makeLink(item)));
  }

  // Contact form: submit to Formspree or fall back to mailto
  const form = document.getElementById("contact-form");
  const formMessage = document.getElementById("form-message");
  if (form) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      if (data.website_check) return; // Honeypot spam check
      delete data.website_check;

      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.textContent = "Sending…";
      setFormMessage("Sending your enquiry…", "");

      try {
        if (CIPHEREDGE_CONFIG.formEndpoint.trim()) {
          const response = await fetch(CIPHEREDGE_CONFIG.formEndpoint.trim(), {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(data)
          });
          if (!response.ok) throw new Error(`Form service returned ${response.status}.`);
          form.reset();
          setFormMessage("Your enquiry was sent. Thank you for reaching out.", "success");
        } else if (CIPHEREDGE_CONFIG.contactEmail.trim()) {
          const subject = encodeURIComponent(`CipherEdge project enquiry — ${data.name}`);
          const body = encodeURIComponent(
            `Name: ${data.name}\nWork email: ${data.email}\nChannel / website: ${data.link || "Not provided"}\n\nProject details:\n${data.message}`
          );
          window.location.href = `mailto:${CIPHEREDGE_CONFIG.contactEmail.trim()}?subject=${subject}&body=${body}`;
          setFormMessage("Your email app should open with the enquiry prepared.", "success");
        } else {
          setFormMessage("The form is not connected yet. Add your Formspree endpoint in script.js.", "error");
        }
      } catch (error) {
        setFormMessage(`We couldn't submit the form. ${error.message || "Please try again."}`, "error");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Discuss a project";
      }
    });
  }

  function mountVideoSlot(container, url, title, posterUrl) {
    if (posterUrl) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "media-poster";
      btn.setAttribute("aria-label", `Play ${title}`);
      const img = document.createElement("img");
      img.src = posterUrl;
      img.alt = title;
      img.loading = "lazy";
      const play = document.createElement("span");
      play.className = "media-play";
      play.setAttribute("aria-hidden", "true");
      play.textContent = "▶";
      btn.append(img, play);
      btn.addEventListener("click", () => {
        const player = buildPlayer(url, title, true);
        container.replaceChildren(player);
      });
      container.replaceChildren(btn);
    } else {
      container.replaceChildren(buildPlayer(url, title, false));
    }
  }

  function buildPlayer(url, title, autoplay) {
    const youtubeId = getYouTubeId(url);
    const vimeoId = getVimeoId(url);
    if (youtubeId) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}${autoplay ? "?autoplay=1" : ""}`;
      iframe.title = title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      return iframe;
    }
    if (vimeoId) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://player.vimeo.com/video/${encodeURIComponent(vimeoId)}${autoplay ? "?autoplay=1" : ""}`;
      iframe.title = title;
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.loading = "lazy";
      return iframe;
    }
    if (/\.mp4($|\?)/i.test(url)) {
      const video = document.createElement("video");
      video.src = url;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (autoplay) video.autoplay = true;
      video.setAttribute("aria-label", title);
      return video;
    }
    const err = document.createElement("div");
    err.className = "video-error";
    err.textContent = "Unsupported video URL. Use a YouTube, Vimeo, or direct .mp4 link.";
    return err;
  }

  function makeLink(item) {
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.label;
    if (item.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function setFormMessage(text, state) {
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.className = state;
  }
});

function getYouTubeId(value) {
  try {
    const url = new URL(value);
    if (url.hostname.includes("youtu.be")) return url.pathname.split("/").filter(Boolean)[0] || null;
    if (url.hostname.includes("youtube.com")) {
      if (url.pathname === "/watch") return url.searchParams.get("v");
      const parts = url.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live"].includes(parts[0])) return parts[1] || null;
    }
  } catch (_) {}
  return null;
}

function getVimeoId(value) {
  try {
    const url = new URL(value);
    if (!url.hostname.includes("vimeo.com")) return null;
    const parts = url.pathname.split("/").filter(Boolean);
    return [...parts].reverse().find(part => /^\d+$/.test(part)) || null;
  } catch (_) { return null; }
}
