/* CipherEdge website interactions
   Configure your contact details and social links in the CONFIG section below. */
const CIPHEREDGE_CONFIG = {
  // Optional: set a real email address. Without this, the form displays a setup message.
  contactEmail: "",
  // Optional: set an actual Formspree endpoint (for example https://formspree.io/f/your-id).
  // When set, the form submits to that endpoint instead of opening an email draft.
  formEndpoint: "https://formspree.io/f/mqpbzbpe",
  instagramUrl: "",
  xUrl: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const backToTop = document.querySelector(".back-to-top");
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
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      document.body.classList.remove("menu-open");
    }));
  }

  // Highlight the current section in the navigation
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

  // Subtle reveal-on-scroll animation
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Portfolio filters
  document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      document.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("active", item === button));
      document.querySelectorAll(".portfolio-card").forEach(card => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  // Render the video players configured in video-config.js.
  const videos = Array.isArray(window.CIPHEREDGE_VIDEOS) ? window.CIPHEREDGE_VIDEOS : [];
  document.querySelectorAll("[data-video-slot]").forEach(slot => {
    const index = Number(slot.dataset.videoSlot);
    const video = videos[index];
    if (!video || !video.url || !video.url.trim()) return;
    const url = video.url.trim();
    let player;

    const youtubeId = getYouTubeId(url);
    const vimeoId = getVimeoId(url);
    if (youtubeId) {
      player = document.createElement("iframe");
      player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}`;
      player.title = video.title || `CipherEdge portfolio video ${index + 1}`;
      player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.allowFullscreen = true;
      player.loading = "lazy";
    } else if (vimeoId) {
      player = document.createElement("iframe");
      player.src = `https://player.vimeo.com/video/${encodeURIComponent(vimeoId)}`;
      player.title = video.title || `CipherEdge portfolio video ${index + 1}`;
      player.allow = "autoplay; fullscreen; picture-in-picture";
      player.allowFullscreen = true;
      player.loading = "lazy";
    } else if (/\.mp4($|\?)/i.test(url)) {
      player = document.createElement("video");
      player.src = url;
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";
      player.setAttribute("aria-label", video.title || `CipherEdge portfolio video ${index + 1}`);
    } else {
      const error = document.createElement("div");
      error.className = "video-error";
      error.textContent = "Unsupported video URL. Use a YouTube, Vimeo or direct .mp4 link.";
      slot.replaceChildren(error);
      return;
    }
    slot.replaceChildren(player);
    const card = slot.closest(".portfolio-card");
    if (card && video.title) {
      const title = card.querySelector(".portfolio-meta h3");
      if (title) title.textContent = video.title;
    }
    if (card && video.description) {
      const description = card.querySelector(".portfolio-meta p");
      if (description) description.textContent = video.description;
    }
    if (card && video.label) {
      const label = card.querySelector(".portfolio-meta span");
      if (label) label.textContent = video.label;
    }
  });

  // Back to top control
  const updateBackToTop = () => {
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 600);
  };
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Contact form: submit to a configured endpoint, or open a prepared email draft.
  const form = document.getElementById("contact-form");
  const formMessage = document.getElementById("form-message");
  if (form) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      if (data.website_check) return; // Honeypot spam trap
      delete data.website_check;
      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.textContent = "Preparing enquiry…";
      setFormMessage("Preparing your enquiry…", "");

      try {
        if (CIPHEREDGE_CONFIG.formEndpoint.trim()) {
          const response = await fetch(CIPHEREDGE_CONFIG.formEndpoint.trim(), {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(data)
          });
          if (!response.ok) throw new Error(`Form service returned ${response.status}.`);
          form.reset();
          setFormMessage("Your enquiry was submitted. Thank you for reaching out.", "success");
        } else if (CIPHEREDGE_CONFIG.contactEmail.trim()) {
          const subject = encodeURIComponent(`CipherEdge project enquiry — ${data.name}`);
          const body = encodeURIComponent(
            `Name: ${data.name}\nWork email: ${data.email}\nCompany / brand: ${data.company}\nWebsite / social: ${data.link || "Not provided"}\nContent type: ${data.content}\nService: ${data.service}\n\nProject details:\n${data.message}`
          );
          window.location.href = `mailto:${CIPHEREDGE_CONFIG.contactEmail.trim()}?subject=${subject}&body=${body}`;
          setFormMessage("Your email app should open with the enquiry prepared. Review it and press Send to complete the message.", "success");
        } else {
          setFormMessage("The form is ready, but it is not connected yet. Add your email or a Formspree endpoint in script.js before publishing.", "error");
        }
      } catch (error) {
        setFormMessage(`We couldn't submit the form. ${error.message || "Check your form endpoint settings and try again."}`, "error");
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = 'Send Your Project Details <span>↗</span>';
      }
    });
  }

  // Activate social URLs only when real URLs are supplied in the config.
  // Footer currently uses clearly-labelled placeholders to avoid dead links.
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
