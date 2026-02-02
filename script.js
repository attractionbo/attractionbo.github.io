// Attraction Landing (ES) — no ecommerce

// Highlights: just a showcase (no prices/cart)
const HIGHLIGHTS = [
  {
    id: 1, tag: "popular",
    title: "Crossbody Índigo Clásico",
    text: "Mezclilla estructurada con costura reforzada y herrajes minimalistas.",
    img: "./assets/images/bag1.png",
  },
  {
    id: 2, tag: "new",
    title: "Mini Utility con Bolsillos",
    text: "Más bolsillos + correa ajustable. Perfecta para lo esencial.",
    img: "./assets/images/bag2.png"
  },
  {
    id: 3, tag: "popular",
    title: "Patchwork (Drop Limitado)",
    text: "Paneles hechos a mano con combinaciones únicas de lavados.",
    img: "./assets/images/bag3.png"
  },
  {
    id: 4, tag: "new",
    title: "Shoulder Bag Lightwash",
    text: "Silueta suave, bordes limpios y un agarre cómodo.",
    img: "./assets/images/bag4.png"
  },
  {
    id: 5, tag: "popular",
    title: "Tote Minimal (Everyday)",
    text: "Interior amplio con forro resistente y asas fuertes.",
    img: "./assets/images/bag5.png"
  },
  {
    id: 6, tag: "new",
    title: "Mini Bucket Denim",
    text: "Compacta con cierre tipo cordón y correa premium.",
    img: "./assets/images/bag6.png"
  }
];

function highlightCard(h){
  return `
    <article class="card">
      <div class="c-img">
        <img alt="${h.title}" src="${h.img}">
      </div>
      <div class="c-body">
        <p class="c-title">${h.title}</p>
        <p class="c-text">${h.text}</p>
      </div>
    </article>
  `;
}

const grid = document.getElementById("highlightGrid");
const tabs = Array.from(document.querySelectorAll(".tab"));
let filter = "all";

function renderHighlights(){
  const list = HIGHLIGHTS.filter(h => filter === "all" ? true : h.tag === filter);
  grid.innerHTML = list.map(highlightCard).join("");
}

function setTab(next){
  filter = next;
  tabs.forEach(t => t.setAttribute("aria-selected", String(t.dataset.filter === next)));
  renderHighlights();
}

tabs.forEach(t => {
  t.addEventListener("click", () => setTab(t.dataset.filter));
  t.addEventListener("keydown", (e) => {
    if(e.key === "Enter" || e.key === " "){
      e.preventDefault();
      setTab(t.dataset.filter);
    }
  });
});

// Mobile menu
const menu = document.getElementById("mobileMenu");
const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");

function showMenu(){
  menu.style.display = "block";
  requestAnimationFrame(() => menu.setAttribute("aria-hidden", "false"));
  document.body.style.overflow = "hidden";
}
function hideMenu(){
  menu.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  setTimeout(() => { menu.style.display = "none"; }, 180);
}
openMenu?.addEventListener("click", showMenu);
closeMenu?.addEventListener("click", hideMenu);

// Close on overlay click
menu.addEventListener("click", (e) => {
  const sheet = menu.querySelector(".sheet");
  if (!sheet.contains(e.target)) hideMenu();
});

// Close on escape
window.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && menu.style.display === "block") hideMenu();
});

// Close menu on link click
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", hideMenu));

// Year
document.getElementById("year").textContent = new Date().getFullYear();

// FAQ data (enhanced)
const FAQ = [
  {
    id: "o1",
    cat: "ordering",
    q: "¿Cómo hago un pedido si no es una tienda online?",
    a: `Es muy simple: nos escribes por <b>Instagram</b> o <b>WhatsApp</b> con el modelo que te gustó.
        Te respondemos con disponibilidad del drop, opciones, y confirmamos envío/pago.`,
    bullets: [
      "Envíanos captura o nombre del modelo (de “Destacados”).",
      "Indica tu ciudad/país para calcular envío.",
      "Si quieres personalización, dinos lavado, correa y bolsillos."
    ]
  },
  {
    id: "o2",
    cat: "ordering",
    q: "¿Qué medios de pago aceptan?",
    a: "Depende del país. Normalmente aceptamos transferencia, QR o pagos locales. Te confirmamos opciones por inbox según tu ubicación.",
    bullets: ["Pagos locales disponibles.", "También podemos coordinar pago contra entrega si aplica."]
  },
  {
    id: "s1",
    cat: "shipping",
    q: "¿Cuánto tarda el envío?",
    a: "Los tiempos varían según el destino y el drop. En general, el despacho tarda 24–72h y el envío internacional 5–12 días hábiles.",
    bullets: ["Te compartimos número de seguimiento.", "Podemos cotizar express si está disponible."]
  },
  {
    id: "s2",
    cat: "shipping",
    q: "¿Envían a mi país?",
    a: "Sí, hacemos envíos internacionales. Escríbenos tu ciudad y te confirmamos costo y tiempos.",
    bullets: ["Envíos a toda Bolivia.", "Costos según peso y destino."]
  },
  {
    id: "c1",
    cat: "custom",
    q: "¿Puedo personalizar mi bolso?",
    a: "Sí. Podemos personalizar lavado, largo de correa, distribución de bolsillos y herrajes (según stock del drop).",
    bullets: ["Personalización sujeta a disponibilidad.", "Los personalizados pueden requerir 2–5 días extra."]
  },
  {
    id: "c2",
    cat: "custom",
    q: "¿Hacen pedidos para marcas o colaboraciones?",
    a: "Sí. Hacemos mayorista y colaboraciones. Escríbenos al correo o por Whatsapp con tu idea y cantidades.",
    bullets: ["Opciones de branding.", "Plazos según volumen."]
  },
  {
    id: "care1",
    cat: "care",
    q: "¿Cómo cuido un bolso de mezclilla?",
    a: "Para mantener el denim en buen estado: limpia con paño húmedo y jabón suave, evita cloro y secado al sol directo.",
    bullets: ["No usar lavadora (recomendado).", "Secar a la sombra.", "Guardar relleno para mantener la forma."]
  },
  // {
  //   id: "r1",
  //   cat: "returns",
  //   q: "¿Aceptan devoluciones?",
  //   a: "Si tu bolso llegó con un problema, lo solucionamos. Para drops, revisa la política de devoluciones que confirmamos por DM antes del envío.",
  //   bullets: ["Reporta cualquier problema dentro de 48h.", "Los personalizados normalmente no aplican a devolución (salvo defecto)."]
  // }
];

let faqCat = "all";
let faqQuery = "";
const faqList = document.getElementById("faqList");
const faqSearch = document.getElementById("faqSearch");
const pillBtns = Array.from(document.querySelectorAll(".pill-btn"));
const expandAllBtn = document.getElementById("expandAll");
const collapseAllBtn = document.getElementById("collapseAll");

function faqItemTemplate(item){
  const meta = {
    ordering: "Pedidos",
    shipping: "Envíos",
    custom: "Personalización",
    care: "Cuidado",
    returns: "Devoluciones"
  }[item.cat] || "Info";

  const bullets = (item.bullets || []).length
    ? `<ul>${item.bullets.map(b => `<li>${b}</li>`).join("")}</ul>`
    : "";

  return `
    <article class="faq-item" data-open="false" data-cat="${item.cat}" data-q="${item.q.toLowerCase()} ${meta.toLowerCase()}">
      <button class="faq-q" type="button" aria-expanded="false">
        <div>
          <b>${item.q}</b>
<!--          <div class="meta">$ {meta}</div>-->
        </div>
        <div class="caret" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
          </svg>
        </div>
      </button>
      <div class="faq-a" hidden>
        <div>${item.a}</div>
        ${bullets}
      </div>
    </article>
  `;
}

function renderFAQ(){
  const list = FAQ
    .filter(x => faqCat === "all" ? true : x.cat === faqCat)
    .filter(x => {
      if(!faqQuery) return true;
      const hay = `${x.q} ${x.a} ${(x.bullets||[]).join(" ")}`.toLowerCase();
      return hay.includes(faqQuery);
    });

  faqList.innerHTML = list.length
    ? list.map(faqItemTemplate).join("")
    : `<div class="faq-item"><div style="padding:14px;color:#6b7280;">No hay resultados. Prueba con otra búsqueda o categoría.</div></div>`;

  // attach accordion handlers
  faqList.querySelectorAll(".faq-item").forEach(item => {
    const btn = item.querySelector(".faq-q");
    const panel = item.querySelector(".faq-a");
    btn.addEventListener("click", () => toggleFAQItem(item, btn, panel));
  });
}

function toggleFAQItem(item, btn, panel, forceOpen=null){
  const isOpen = item.getAttribute("data-open") === "true";
  const next = forceOpen === null ? !isOpen : forceOpen;

  item.setAttribute("data-open", String(next));
  btn.setAttribute("aria-expanded", String(next));
  if(next){
    panel.hidden = false;
  }else{
    panel.hidden = true;
  }
}

function setFaqCat(cat){
  faqCat = cat;
  pillBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
  renderFAQ();
}

pillBtns.forEach(b => b.addEventListener("click", () => setFaqCat(b.dataset.cat)));

faqSearch.addEventListener("input", (e) => {
  faqQuery = (e.target.value || "").trim().toLowerCase();
  renderFAQ();
});

expandAllBtn.addEventListener("click", () => {
  faqList.querySelectorAll(".faq-item").forEach(item => {
    toggleFAQItem(item, item.querySelector(".faq-q"), item.querySelector(".faq-a"), true);
  });
});
collapseAllBtn.addEventListener("click", () => {
  faqList.querySelectorAll(".faq-item").forEach(item => {
    toggleFAQItem(item, item.querySelector(".faq-q"), item.querySelector(".faq-a"), false);
  });
});

// Init
renderHighlights();
renderFAQ();
