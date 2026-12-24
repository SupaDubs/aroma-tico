const main = [Hero, About, Menu, Place, Contact];
document.getElementById("app").innerHTML = Navbar(SITE) + `<main id="contenido">${main.map((c) => c(SITE)).join("")}</main>` + Footer(SITE);

// menú móvil
const nav = document.querySelector(".navbar"), tgl = nav.querySelector(".nav-toggle");
tgl.onclick = () => tgl.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.querySelectorAll(".nav-links a").forEach((a) => (a.onclick = () => { nav.classList.remove("open"); tgl.setAttribute("aria-expanded", false); }));

// aparecer al hacer scroll
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// formulario: sin backend, solo valida y confirma
// ponytail: no envía nada; conectar a Formspree/Google Forms si se necesita recibir mensajes
document.querySelector(".form").onsubmit = (e) => {
  e.preventDefault();
  const f = e.target, ok = f.checkValidity();
  const dicho = { nombre: "Escriba su nombre.", correo: "Escriba un correo válido, por ejemplo nombre@correo.com.", mensaje: "Escriba su mensaje." };
  f.querySelectorAll("input,textarea").forEach((c) => {
    c.setAttribute("aria-invalid", !c.checkValidity());
    document.getElementById("e-" + c.name).textContent = c.checkValidity() ? "" : dicho[c.name];
  });
  f.querySelector(".msg").textContent = ok ? "Este formulario es de demostración: no envía mensajes." : "Revise los campos marcados.";
  if (ok) f.reset(); else f.querySelector("[aria-invalid=true]").focus();
};
// al corregir un campo, se le quita la marca de error
document.querySelectorAll(".form input,.form textarea").forEach((c) => c.addEventListener("input", () => {
  if (c.checkValidity()) { c.removeAttribute("aria-invalid"); document.getElementById("e-" + c.name).textContent = ""; }
}));
