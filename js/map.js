// Mapa de cómo llegar: MapLibre GL JS + estilo gratuito de OpenFreeMap (sin clave de API, sin cookies),
// repintado con los colores de Aroma Tico. Se carga solo cuando la sección entra en pantalla.
const el = document.getElementById("mapa");
if (el) {
  const BRAND = { crema: "#f5ecdc", beige: "#e6d5b8", cafe: "#3b2418", verde: "#35592f" };
  const STYLE = "https://tiles.openfreemap.org/styles/liberty";

  // Repinta el estilo base: agua, parques, calles, edificios y etiquetas con la marca.
  const paint = (style) => {
    const set = (l, prop, v) => { l.paint = { ...(l.paint || {}), [prop]: v }; };
    const color = (l, v) => { if (l.type === "line") set(l, "line-color", v); else if (l.type === "fill") set(l, "fill-color", v); };
    style.layers = style.layers.filter((l) => !/^(poi|highway-shield|road_shield|road_one_way|boundary|airport|building-3d|natural_earth)/.test(l.id));
    for (const l of style.layers) {
      const id = l.id;
      if (l.type === "background") set(l, "background-color", BRAND.crema);
      else if (/^(park|landcover_(wood|grass|wetland)|landuse_(pitch|track|cemetery|school|hospital)|landuse_residential)/.test(id)) {
        color(l, l.type === "line" ? "#b9c598" : /residential/.test(id) ? BRAND.crema : "#cfd8b4");
      } else if (/^water$/.test(id) || /^landcover_sand/.test(id)) set(l, "fill-color", /sand/.test(id) ? BRAND.beige : "#bfd3cc");
      else if (/^waterway/.test(id)) color(l, "#bfd3cc");
      else if (id === "building") { set(l, "fill-color", "#e2cfa9"); set(l, "fill-outline-color", "#d1bb8f"); delete l.paint["fill-opacity"]; }
      else if (/casing/.test(id)) color(l, "#d8c29a");
      else if (/(motorway|trunk_primary|secondary_tertiary)/.test(id)) color(l, "#e0b070");
      else if (/^(road|bridge|tunnel)_/.test(id)) color(l, /rail|transit/.test(id) ? "#cdb98f" : "#fffaf0");
      else if (l.type === "symbol") {
        set(l, "text-color", BRAND.cafe);
        set(l, "text-halo-color", BRAND.crema);
        set(l, "text-halo-width", 1.6);
      }
    }
    // Etiquetas en español: el nombre en español del mapa si existe, y si no el nombre local (sin «1st Street» ni «Avenue»).
    for (const l of style.layers) {
      const tf = l.layout && l.layout["text-field"];
      if (l.type === "symbol" && tf && JSON.stringify(tf).includes("name")) l.layout["text-field"] = ["coalesce", ["get", "name:es"], ["get", "name"]];
    }
    return style;
  };

  const start = async () => {
    const [{ default: maplibregl }, style] = await Promise.all([
      import("../vendor/maplibre/maplibre-gl.js").then((m) => ({ default: m.default || m })),
      fetch(STYLE).then((r) => r.json()),
    ]);
    el.textContent = "";
    const small = innerWidth < 600;
    const lng = +el.dataset.lng, lat = +el.dataset.lat;
    const map = new maplibregl.Map({ container: el, style: paint(style), center: [lng, lat], zoom: +el.dataset.zoom, cooperativeGestures: true, attributionControl: { compact: small }, padding: { top: small ? 190 : 120, bottom: 0, left: 0, right: 0 } });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    // MapLibre moves the outer element with a transform, so the bounce lives on the inner button.
    const holder = document.createElement("div");
    const pin = document.createElement("button");
    pin.className = "mapa-pin"; pin.type = "button"; pin.setAttribute("aria-label", "Ver dirección y horario");
    pin.style.backgroundImage = "url(assets/interior.webp)";
    holder.append(pin);
    const card = document.createElement("div");
    const t = document.createElement("strong"); t.textContent = el.dataset.title;
    const a = document.createElement("p"); a.textContent = el.dataset.address;
    const h = document.createElement("p"); h.textContent = el.dataset.hours;
    const go = document.createElement("a"); go.textContent = "Cómo llegar"; go.target = "_blank"; go.rel = "noopener";
    go.href = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    card.append(t, a, h, go);
    const popup = new maplibregl.Popup({ offset: 36, closeButton: false, anchor: "bottom" }).setDOMContent(card);
    new maplibregl.Marker({ element: holder, anchor: "bottom" }).setLngLat([lng, lat]).setPopup(popup).addTo(map);
    map.once("load", () => { setTimeout(() => popup.addTo(map).setLngLat([lng, lat]), 900); });
  };

  new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { io.disconnect(); start().catch(() => {}); } }, { rootMargin: "300px" }).observe(el);
}
