const demos = {
  artellano: {
    kicker: "Comida rápida y helados, Copacabana",
    title: "Artellano",
    description:
      "Carta de nueve categorías con tamaños de papas y un pedido que se envía completo a WhatsApp.",
    points: [
      "Precios por tamaño que cambian antes de agregar.",
      "Domicilio o recogida en local, con validación de datos.",
    ],
    image: "assets/artellano.jpg",
    alt: "Captura del catálogo de Artellano",
    href: "https://thessaii.github.io/artellano-catalogo/",
    linkLabel: "Abrir el catálogo de Artellano",
  },
  preston: {
    kicker: "Ropa y streetwear, Medellín",
    title: "Preston Clothing",
    description:
      "Catálogo con bolsa de consulta. El cliente elige tallas y cantidades, y el mensaje llega con la referencia y la foto de cada prenda.",
    points: [
      "La bolsa se guarda en el celular aunque se cierre la página.",
      "Los precios se pueden mostrar u ocultar según lo que pida el negocio.",
    ],
    image: "assets/preston.jpg",
    alt: "Captura del catálogo de Preston Clothing",
    href: "https://thessaii.github.io/preston-clothing-catalogo/",
    linkLabel: "Abrir el catálogo de Preston Clothing",
  },
  allnatural: {
    kicker: "Pizzería artesanal, Copacabana",
    title: "All Natural",
    description:
      "Dos formas de pedir: un armador de pizza paso a paso o una carta visual con bandeja de pedido.",
    points: [
      "Tamaños, sabores, borde y bebidas calculados antes de enviar.",
      "Reservas de mesa y pedidos a domicilio por WhatsApp.",
    ],
    image: "assets/allnatural.jpg",
    alt: "Captura de las dos propuestas para All Natural",
    href: "https://thessaii.github.io/allnatural-pizza-demos/",
    linkLabel: "Abrir las demos de All Natural",
  },
};

const tabs = Array.from(document.querySelectorAll(".demo-tab"));
const panel = document.getElementById("demo-panel");
const image = document.getElementById("demo-image");
const shot = document.getElementById("demo-shot");
const kicker = document.getElementById("demo-kicker");
const title = document.getElementById("demo-title");
const description = document.getElementById("demo-description");
const points = document.getElementById("demo-points");
const link = document.getElementById("demo-link");

function selectDemo(key, focusTab = false) {
  const demo = demos[key];
  if (!demo) return;

  tabs.forEach((tab) => {
    const active = tab.dataset.demo === key;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    tab.classList.toggle("is-active", active);
    if (active) {
      panel.setAttribute("aria-labelledby", tab.id);
      if (focusTab) tab.focus();
    }
  });

  image.src = demo.image;
  image.alt = demo.alt;
  shot.href = demo.href;
  shot.setAttribute("aria-label", `${demo.linkLabel} en una pestaña nueva`);
  kicker.textContent = demo.kicker;
  title.textContent = demo.title;
  description.textContent = demo.description;
  points.replaceChildren(
    ...demo.points.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }),
  );
  link.href = demo.href;
  link.textContent = demo.linkLabel;
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectDemo(tab.dataset.demo));

  tab.addEventListener("keydown", (event) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    selectDemo(tabs[nextIndex].dataset.demo, true);
  });
});

Object.values(demos).forEach((demo) => {
  const preload = new Image();
  preload.src = demo.image;
});
