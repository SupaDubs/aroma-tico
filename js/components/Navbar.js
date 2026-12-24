window.Navbar = ({ nav, name }) => `
<header class="navbar">
  <a class="brand" href="#inicio">${Logo(40)}<span>${name}</span></a>
  <button class="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-links"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <nav class="nav-links" id="nav-links" aria-label="Principal">${nav.map(([id, t]) => `<a href="#${id}">${t}</a>`).join("")}</nav>
</header>`;
