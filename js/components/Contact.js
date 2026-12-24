window.Contact = ({ contact: c }) => {
  const tel = c.phone.replace(/[^+\d]/g, ""), wa = (c.social.find(([n]) => n === "WhatsApp") || [, ""])[1];
  return `
<section id="contacto" class="section alt"><div class="wrap split">
  <div class="reveal"><h2>${c.title}</h2>
    <p class="dato"><svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg><span>${c.address}</span></p>
    <p class="dato"><svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><a href="tel:${tel}">${c.phone}</a></p>
    <p class="dato"><svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><a href="mailto:${c.email}">${c.email}</a></p>
    <div class="btns acciones"><a class="btn" href="tel:${tel}"><svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>Llamar</a><a class="btn ghost-dark" href="${wa}" target="_blank" rel="noopener"><svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6L3 21z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1.2-1.4-2-1-.9.7a4 4 0 0 1-1.9-1.9l.7-.9-1-2L9 9.5z"/></svg>WhatsApp</a></div>
    <h3>Horario</h3>
    <table class="hours">${c.hours.map(([d, h]) => `<tr><td>${d}</td><td>${h}</td></tr>`).join("")}</table>
  </div>
  <form class="reveal form" novalidate>
    <h3>Escríbanos</h3>
    <p class="demo-form">Formulario de demostración: no envía mensajes.</p>
    <label>Nombre<input name="nombre" required autocomplete="name" aria-describedby="e-nombre"><span class="err" id="e-nombre"></span></label>
    <label>Correo<input name="correo" type="email" required autocomplete="email" aria-describedby="e-correo"><span class="err" id="e-correo"></span></label>
    <label>Mensaje<textarea name="mensaje" rows="4" required aria-describedby="e-mensaje"></textarea><span class="err" id="e-mensaje"></span></label>
    <button class="btn" type="submit">Enviar</button>
    <p class="msg" role="status"></p>
  </form>
</div>
  <div class="wrap mapa-wrap reveal">
    <div class="mapa" id="mapa" role="region" aria-label="Mapa de cómo llegar a Aroma Tico"
      data-lng="${c.map.lng}" data-lat="${c.map.lat}" data-zoom="${c.map.zoom}"
      data-title="Aroma Tico" data-address="${c.address}" data-hours="${c.hours[0][0]}: ${c.hours[0][1]}">
      <a class="mapa-fallback" href="https://www.google.com/maps/search/?api=1&query=${c.map.lat},${c.map.lng}" target="_blank" rel="noopener">Abrir el mapa para llegar</a>
    </div>
    <p class="mapa-note">${c.map.note}.</p>
  </div>
</section>`;
};
