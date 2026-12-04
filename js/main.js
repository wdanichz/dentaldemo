document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toastRegion = $("#toastRegion");
  function toast(message, type = "success") {
    const el = document.createElement("div"); el.className = `toast ${type}`; el.textContent = message;
    toastRegion.appendChild(el); setTimeout(() => el.remove(), 3800);
  }

  // Menú móvil
  const menuToggle = $("#menuToggle"), navLinks = $("#navLinks");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });
  $$("#navLinks a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Filtros y búsqueda de servicios
  let activeFilter = "todos";
  const search = $("#serviceSearch");
  function filterServices() {
    const query = search.value.trim().toLocaleLowerCase("es");
    $$(".service-card").forEach(card => {
      const categoryMatch = activeFilter === "todos" || card.dataset.category === activeFilter;
      const textMatch = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("es").includes(query);
      card.hidden = !(categoryMatch && textMatch);
    });
  }
  $$(".chip").forEach(chip => chip.addEventListener("click", () => {
    $$(".chip").forEach(item => item.classList.remove("active"));
    chip.classList.add("active"); activeFilter = chip.dataset.filter; filterServices();
  }));
  search.addEventListener("input", filterServices);

  // FAQ acordeón
  $$(".faq-question").forEach(button => button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const willOpen = !item.classList.contains("open");
    $$(".faq-item").forEach(other => { other.classList.remove("open"); $(".faq-question", other).setAttribute("aria-expanded", "false"); });
    if (willOpen) { item.classList.add("open"); button.setAttribute("aria-expanded", "true"); }
  }));

  // Formularios y solicitud de cita (solo demostración local)
  const bookingForm = $("#bookingForm"), bookingDate = $("#bookingDate");
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  bookingDate.min = today.toISOString().slice(0, 10);
  const modal = $("#confirmationModal"), modalSummary = $("#modalSummary");
  function showModal(summary) {
    modalSummary.textContent = summary;
    modal.classList.add("show"); modal.setAttribute("aria-hidden", "false"); $("#closeModal").focus();
  }
  function closeModal() { modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); }
  $("#closeModal").addEventListener("click", closeModal);
  $("#modalDone").addEventListener("click", closeModal);
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const data = new FormData(bookingForm);
    const date = new Date(`${data.get("date")}T12:00:00`).toLocaleDateString("es-PE", { dateStyle: "long" });
    const summary = `${data.get("name")} · ${data.get("service")} · ${data.get("dentist")} · ${date} · ${data.get("time")}`;
    showModal(summary);
    toast("Solicitud de demostración preparada.");
    bookingForm.reset(); bookingDate.min = today.toISOString().slice(0, 10);
  });

  // CTAs de servicios y planes completan el formulario de agenda
  function goToBooking(service) {
    if (service) $("#bookingService").value = service;
    $("#agenda").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#bookingForm input[name='name']").focus({ preventScroll: true }), 500);
  }
  $$(".book-service").forEach(button => button.addEventListener("click", () => goToBooking(button.dataset.service)));
  $$(".plan-select").forEach(button => button.addEventListener("click", () => {
    goToBooking("Evaluación dental");
    toast(`Seleccionaste ${button.dataset.plan}. Consulta las condiciones del plan.`);
  }));
  $("#askDenty").addEventListener("click", () => {
    if (window.openDentyChat) window.openDentyChat();
    else $("#chatLauncher").click();
  });
});
