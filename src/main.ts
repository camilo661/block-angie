import "./styles.css";
import { posts, profile } from "./data";
import { Post } from "./models";

class Blog {
  constructor(private readonly root: HTMLElement, private readonly entries: Post[]) {}

  mount(): void {
    this.root.innerHTML = `
      <div class="petals" aria-hidden="true">${Array.from({ length: 14 }, (_, i) =>
        `<span style="--x:${(i * 83) % 100}%;--s:${10 + (i % 5) * 4}px;--t:${14 + (i % 6) * 3}s;--dl:${-i * 1.7}s"></span>`).join("")}</div>
      <nav class="nav" aria-label="Navegación principal"><a class="brand" href="#top">Angie</a>
        <div><a href="#about">Sobre mí</a><a href="#posts">Entradas</a></div></nav>
      <header class="hero" id="top">
        <p class="hello">Bienvenida al blog de</p>
        <h1 class="script">${profile.name}</h1>
        <p class="role">${profile.program}</p>
        <a class="btn solid" href="#posts">Explorar las entradas</a>
      </header>
      <section class="about reveal" id="about">
        <figure class="portrait"><img src="${profile.photo}" alt="Retrato de ${profile.name}" /></figure>
        <div><h2 class="script">Sobre mí</h2>
          <p>${profile.about}</p>
          <ul class="facts"><li>${profile.age} años</li><li>${profile.city}</li><li>Instructora: ${profile.instructor}</li></ul></div>
      </section>
      <main class="posts" id="posts"><h2 class="script center">Mis entradas</h2></main>
      <footer>Creado con dedicación por ${profile.name} · ${new Date().getFullYear()}</footer>`;
    const main = this.root.querySelector("main")!;
    this.entries.forEach(p => main.appendChild(p.render()));
    this.observeReveal();
  }

  private observeReveal(): void {
    const io = new IntersectionObserver(items => items.forEach(i => {
      if (i.isIntersecting) { i.target.classList.add("in"); io.unobserve(i.target); }
    }), { threshold: 0.12 });
    this.root.querySelectorAll(".reveal").forEach(el => io.observe(el));
  }
}

new Blog(document.getElementById("app")!, posts).mount();
