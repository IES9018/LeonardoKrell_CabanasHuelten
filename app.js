(() => {
  "use strict";

  const EMAILJS_CONFIG = Object.assign(
    {
      publicKey: "YOUR_PUBLIC_KEY",
      serviceId: "YOUR_SERVICE_ID",
      templateId: "YOUR_TEMPLATE_ID",
      toEmail: "hueltencabanas@yahoo.com.ar",
    },
    (typeof window !== "undefined" && window.__EMAILJS_CONFIG__) || {}
  );

  const occupiedRanges = [
    { start: "2026-09-12", end: "2026-09-16", title: "Ocupado" },
    { start: "2026-09-22", end: "2026-09-26", title: "Ocupado" },
    { start: "2026-10-03", end: "2026-10-08", title: "Ocupado" },
    { start: "2026-10-18", end: "2026-10-22", title: "Ocupado" },
    { start: "2026-12-24", end: "2026-12-31", title: "Temporada alta" },
  ];

  const galleryGroups = [
    {
      category: "interiores",
      title: "Habitaciones dos ambientes",
      caption: "Habitación de una cabaña de dos ambientes.",
      files: [
        "Habitaciones Dos Ambientes (1).JPG",
        "Habitaciones Dos Ambientes (2).JPG",
        "Habitaciones Dos Ambientes (3).jpg",
        "Habitaciones Dos Ambientes (4).jpg",
        "Habitaciones Dos Ambientes (5).jpg",
        "Habitaciones Dos Ambientes (6).jpg",
        "Habitaciones Dos Ambientes (7).jpg",
        "Habitaciones Dos Ambientes (8).jpg",
      ],
    },
    {
      category: "interiores",
      title: "Habitaciones tres ambientes",
      caption: "Habitación de una cabaña de tres ambientes.",
      files: [
        "Habitaciones Tres Ambientes (1).JPG",
        "Habitaciones Tres Ambientes (2).JPG",
        "Habitaciones Tres Ambientes (3).JPG",
        "Habitaciones Tres Ambientes (4).JPG",
        "Habitaciones Tres Ambientes (5).JPG",
        "Habitaciones Tres Ambientes (6).JPG",
        "Habitaciones Tres Ambientes (7).jpg",
      ],
    },
    {
      category: "interiores",
      title: "Cocinas dos ambientes",
      caption: "Cocina de una cabaña de dos ambientes.",
      files: [
        "Cocina Dos Ambientes (1).jpg",
        "Cocina Dos Ambientes (2).JPG",
        "Cocina Dos Ambientes (3).JPG",
        "Cocina Dos Ambientes (4).jpg",
        "Cocina Dos Ambientes (5).jpg",
        "Cocina Dos Ambientes (6).jpg",
        "Cocina Dos Ambientes (7).jpg",
        "Cocina Dos Ambientes (8).jpg",
        "Cocina Dos Ambientes (9).jpg",
        "Cocina Dos Ambientes (10).jpg",
        "Cocina Dos Ambientes (11).jpg",
      ],
    },
    {
      category: "interiores",
      title: "Cocinas tres ambientes",
      caption: "Cocina de una cabaña de tres ambientes.",
      files: [
        "Cocina Tres Ambientes (1).JPG",
        "Cocina Tres Ambientes (2).JPG",
        "Cocina Tres Ambientes (3).JPG",
        "Cocina Tres Ambientes (4).jpg",
        "Cocina Tres Ambientes (5).jpg",
        "Cocina Tres Ambientes (6).JPG",
        "Cocina Tres Ambientes (7).jpg",
        "Cocina Tres Ambientes (8).JPG",
        "Cocina Tres Ambientes (9).JPG",
        "Cocina Tres Ambientes (10).JPG",
        "Cocina Tres Ambientes (11).JPG",
        "Cocina Tres Ambientes (12).JPG",
        "Cocina Tres Ambientes (13).JPG",
        "Cocina Tres Ambientes (14).jpg",
        "Cocina Tres Ambientes (15).jpg",
      ],
    },
    {
      category: "interiores",
      title: "Baños dos ambientes",
      caption: "Baño de una cabaña de dos ambientes.",
      files: [
        "Baño Dos Ambientes (1).jpg",
        "Baño Dos Ambientes (2).jpg",
        "Baño Dos Ambientes (3).jpg",
      ],
    },
    {
      category: "interiores",
      title: "Baños tres ambientes",
      caption: "Baño de una cabaña de tres ambientes.",
      files: [
        "Baños Tres Ambientes (1).JPG",
        "Baños Tres Ambientes (2).JPG",
        "Baños Tres Ambientes (3).jpg",
        "Baños Tres Ambientes (4).jpg",
        "Baños Tres Ambientes (5).jpg",
      ],
    },
    {
      category: "exteriores",
      title: "Exteriores con nieve",
      caption: "Exterior de las cabañas en temporada de nieve.",
      files: [
        "Exterior Nieve (1).jpg",
        "Exterior Nieve (2).jpg",
        "Exterior Nieve (3).jpg",
      ],
    },
    {
      category: "exteriores",
      title: "Exteriores",
      caption: "Vista exterior de las cabañas Hueltén.",
      files: [
        "Exteriores (1).JPG",
        "Exteriores (2).JPG",
        "Exteriores (3).jpg",
        "Exteriores (4).jpg",
      ],
    },
    {
      category: "piscina",
      title: "Piscina",
      caption: "Vista de la piscina de las cabañas Hueltén.",
      files: [
        "Exteriores Piscina (1).jpg",
        "Exteriores Piscina (2).jpg",
        "Exteriores Piscina (3).jpg",
      ],
    },
  ];

  const galleryItems = galleryGroups.flatMap(({ category, title, caption, files }) =>
    files.map((filename) => ({
      category,
      title: `${title} ${filename.match(/\((\d+)\)/)[1]}`,
      caption,
      image: `Fotos/${filename}`,
    }))
  );

  const yearRoundAttractions = [
    {
      title: "Planetario Malargüe",
      text: "Observación astronómica y muestras interactivas, un clásico de la ciudad todo el año.",
      image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80",
    },
    {
      title: "Laberintos de Carmona",
      text: "Senderos y formaciones para caminar cerca de la ciudad, ideales en cualquier estación.",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    },
  ];

  const seasonalAttractions = {
    invierno: {
      intro: "Nieve, termas y noches de chimenea. El sur mendocino se pone en modo ski.",
      items: [
        {
          title: "Valle de Las Leñas",
          text: "Uno de los centros de esquí más importantes de Sudamérica, a un rato de las cabañas.",
          image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=900&q=80",
        },
        {
          title: "Termas de Cajón del Grande",
          text: "Aguas termales en plena montaña: el contrapunto perfecto después de esquiar.",
          image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    verano: {
      intro: "Días largos para explorar volcanes, cavernas y paisajes lunares.",
      items: [
        {
          title: "Reserva Natural La Payunia",
          text: "Un mar de volcanes y arenas negras único en el mundo, mejor con clima estable.",
          image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
        },
        {
          title: "Caverna de las Brujas",
          text: "Recorrido guiado por galerías subterráneas de estalactitas y leyendas locales.",
          image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80",
        },
        {
          title: "Pozo de las Ánimas",
          text: "Hundimientos naturales de agua turquesa entre la estepa y la precordillera.",
          image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    otono: {
      intro: "Menos gente, colores ocres y buen clima para rutas escénicas.",
      items: [
        {
          title: "Reserva Natural La Payunia",
          text: "Temporada más calma para recorrer el campo volcánico con luz suave de otoño.",
          image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
        },
        {
          title: "Caverna de las Brujas",
          text: "Temperatura estable bajo tierra, ideal cuando afuera empieza el frío.",
          image: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
    primavera: {
      intro: "Deshielo, flores de montaña y la temporada que conecta nieve residual con trekking.",
      items: [
        {
          title: "Pozo de las Ánimas",
          text: "Paisaje más verde y accesible, perfecto para una escapada de día.",
          image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
        },
        {
          title: "Termas de Cajón del Grande",
          text: "Aún hay nieve en altura y las termas se disfrutan con menos aglomeración.",
          image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80",
        },
      ],
    },
  };

  const galleryGrid = document.getElementById("galleryGrid");
  const galleryModal = document.getElementById("galleryModal");
  const galleryModalImage = document.getElementById("galleryModalImage");
  const galleryModalCaption = document.getElementById("galleryModalCaption");
  const galleryModalLabel = document.getElementById("galleryModalLabel");
  const seasonIntro = document.getElementById("seasonIntro");
  const seasonCards = document.getElementById("seasonCards");
  const form = document.getElementById("reservationForm");
  const formAlert = document.getElementById("formAlert");
  const submitBtn = document.getElementById("submitReservation");
  const checkInInput = document.getElementById("checkIn");
  const checkOutInput = document.getElementById("checkOut");

  function categoryLabel(key) {
    return { interiores: "Interiores", exteriores: "Exteriores", piscina: "Piscina" }[key] || key;
  }

  function observeLazyImages(root) {
    const targets = root.querySelectorAll("[data-src]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => {
        el.src = el.dataset.src;
        el.removeAttribute("data-src");
      });
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.src = entry.target.dataset.src;
          entry.target.removeAttribute("data-src");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "400px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
  }

  function renderGallery(filter = "all") {
    const items = galleryItems.filter((item) => filter === "all" || item.category === filter);
    galleryGrid.innerHTML = items
      .map(
        (item) => `
        <div class="col-sm-6 col-lg-4">
          <article class="card gallery-card" data-index="${galleryItems.indexOf(item)}" role="button" tabindex="0">
      <img data-src="${item.image}" alt="${item.title}" decoding="async" />
            <div class="card-body">
              <span class="badge badge-cat mb-2">${categoryLabel(item.category)}</span>
              <h3 class="h6 mb-0">${item.title}</h3>
            </div>
          </article>
        </div>`
      )
      .join("");
    observeLazyImages(galleryGrid);
  }

  function openGalleryItem(index) {
    const item = galleryItems[index];
    if (!item) return;
    galleryModalLabel.textContent = item.title;
    galleryModalImage.src = item.image;
    galleryModalImage.alt = item.title;
    galleryModalCaption.textContent = item.caption;
    bootstrap.Modal.getOrCreateInstance(galleryModal).show();
  }

  function attractionCard(item, yearRound = false) {
    return `
      <div class="col-md-6 ${yearRound ? "col-lg-6" : "col-lg-4"}">
        <article class="card attraction-card">
          <img data-src="${item.image}" alt="${item.title}" decoding="async" />
          <div class="card-body">
            ${yearRound ? '<span class="badge year-round mb-2">Todo el año</span>' : ""}
            <h3 class="h5">${item.title}</h3>
            <p class="mb-0">${item.text}</p>
          </div>
        </article>
      </div>`;
  }

  function renderSeason(season) {
    const data = seasonalAttractions[season];
    seasonIntro.textContent = data.intro;
    const seasonalHtml = data.items.map((item) => attractionCard(item)).join("");
    const yearRoundHtml = yearRoundAttractions.map((item) => attractionCard(item, true)).join("");
    seasonCards.innerHTML = `${seasonalHtml}${yearRoundHtml}`;
    observeLazyImages(seasonCards);
  }

  function datesOverlap(startA, endA, startB, endB) {
    return startA < endB && endA > startB;
  }

  function isRangeOccupied(checkIn, checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return occupiedRanges.some((range) => {
      const occupiedStart = new Date(range.start);
      const occupiedEnd = new Date(range.end);
      return datesOverlap(start, end, occupiedStart, occupiedEnd);
    });
  }

  function showAlert(type, message) {
    formAlert.className = `alert alert-${type}`;
    formAlert.textContent = message;
    formAlert.classList.remove("d-none");
  }

  function hideAlert() {
    formAlert.classList.add("d-none");
  }

  function initCalendar() {
    const calendarEl = document.getElementById("reservationCalendar");
    const calendar = new FullCalendar.Calendar(calendarEl, {
      initialView: window.innerWidth < 768 ? "dayGridMonth" : "dayGridMonth",
      locale: "es",
      height: "auto",
      selectable: true,
      selectOverlap: false,
      headerToolbar: {
        left: "prev,next today",
        center: "title",
        right: "",
      },
      buttonText: { today: "Hoy" },
      events: occupiedRanges.map((range) => ({
        start: range.start,
        end: range.end,
        display: "background",
        classNames: ["busy-event"],
        color: "#9a3b1e",
      })),
      dateClick(info) {
        if (!checkInInput.value || (checkInInput.value && checkOutInput.value)) {
          checkInInput.value = info.dateStr;
          checkOutInput.value = "";
        } else if (info.dateStr > checkInInput.value) {
          checkOutInput.value = info.dateStr;
        } else {
          checkInInput.value = info.dateStr;
          checkOutInput.value = "";
        }
      },
      select(info) {
        checkInInput.value = info.startStr;
        checkOutInput.value = info.endStr;
      },
    });
    calendar.render();
  }

  function initEmailJs() {
    if (window.emailjs && EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY") {
      emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
    }
  }

  async function sendReservation(payload) {
    const configured = EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY";
    if (!configured) {
      throw new Error("config");
    }
    return emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, payload);
  }

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      renderGallery(button.dataset.filter);
    });
  });

  galleryGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".gallery-card");
    if (card) openGalleryItem(Number(card.dataset.index));
  });

  galleryGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".gallery-card");
    if (!card) return;
    event.preventDefault();
    openGalleryItem(Number(card.dataset.index));
  });

  document.querySelectorAll("[data-season]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-season]").forEach((btn) => {
        const on = btn === button;
        btn.classList.toggle("is-on", on);
        btn.setAttribute("aria-pressed", String(on));
      });
      renderSeason(button.dataset.season);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideAlert();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      showAlert("warning", "Completá los campos obligatorios para enviar la solicitud.");
      return;
    }

    if (checkOutInput.value <= checkInInput.value) {
      showAlert("warning", "La fecha de check-out debe ser posterior al check-in.");
      return;
    }

    if (isRangeOccupied(checkInInput.value, checkOutInput.value)) {
      showAlert("danger", "El rango elegido se superpone con fechas ocupadas. Probá otras noches.");
      return;
    }

    const payload = {
      to_email: EMAILJS_CONFIG.toEmail,
      from_name: document.getElementById("guestName").value.trim(),
      from_email: document.getElementById("guestEmail").value.trim(),
      phone: document.getElementById("guestPhone").value.trim(),
      guests: document.getElementById("guests").value,
      check_in: checkInInput.value,
      check_out: checkOutInput.value,
      message: document.getElementById("message").value.trim() || "Sin mensaje adicional",
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";

    try {
      await sendReservation(payload);
      showAlert("success", "Recibimos tu solicitud. Te vamos a responder a la brevedad por Gmail o WhatsApp.");
      form.reset();
      form.classList.remove("was-validated");
    } catch (error) {
      if (error && error.message === "config") {
        showAlert(
          "warning",
          "El formulario está listo, pero faltan las claves de EmailJS en app.js. Mientras tanto, escribinos a hueltencabanas@yahoo.com.ar o por WhatsApp."
        );
      } else {
        showAlert("danger", "No pudimos enviar la reserva. Intentá de nuevo o contactanos por WhatsApp.");
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar solicitud de reserva";
    }
  });

  const today = new Date().toISOString().split("T")[0];
  checkInInput.min = today;
  checkOutInput.min = today;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function whenNearReservas(callback) {
    const target = document.getElementById("reservationCalendar");
    if (!target || !("IntersectionObserver" in window)) {
      callback();
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        obs.disconnect();
        callback();
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(target);
  }

  function bootExternalDeps() {
    const iconsLink = document.createElement("link");
    iconsLink.rel = "stylesheet";
    iconsLink.href = "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";
    document.head.appendChild(iconsLink);

    const tasks = [];
    if (typeof FullCalendar === "undefined") {
      tasks.push(loadScript("https://cdn.jsdelivr.net/npm/fullcalendar@6.1.15/index.global.min.js"));
    }
    if (typeof window.emailjs === "undefined") {
      tasks.push(loadScript("https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"));
    }
    Promise.all(tasks)
      .catch(() => {})
      .then(() => {
        initEmailJs();
        if (typeof FullCalendar !== "undefined") whenNearReservas(initCalendar);
      });
  }

  renderGallery();
  renderSeason("invierno");

  if (typeof FullCalendar !== "undefined" && typeof window.emailjs !== "undefined") {
    initEmailJs();
    initCalendar();
  } else if (document.readyState === "complete") {
    bootExternalDeps();
  } else {
    window.addEventListener("load", bootExternalDeps, { once: true });
  }
})();
