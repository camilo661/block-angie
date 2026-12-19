/** Utilidades de reproducción: todo se reproduce dentro del blog, sin redirigir. */
export class EmbedPlayer {
  static spreaker(id: string): string {
    return `https://api.spreaker.com/v2/episodes/${id}/play.mp3`;
  }
  static vimeo(id: string): string {
    return `https://player.vimeo.com/video/${id}?app_id=122963`;
  }
  static mount(host: HTMLElement, src: string, height: string, title: string): void {
    const frame = document.createElement("iframe");
    Object.assign(frame, { src, title, loading: "lazy" });
    frame.allow = "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.className = "embed-frame";
    frame.style.height = height;
    host.replaceChildren(frame);
    host.classList.add("playing");
  }
  static mountAudio(host: HTMLElement, src: string, title: string): void {
    const audio = document.createElement("audio");
    Object.assign(audio, { src, title, controls: true, preload: "metadata" });
    audio.className = "audio-native";
    host.replaceChildren(audio);
    host.classList.add("playing");
  }
}

export interface DocLink { label: string; file: string; }
export interface TimelineItem { when: string; text: string; }

export abstract class Post {
  constructor(
    public readonly id: string,
    public readonly tag: string,
    public readonly title: string,
    public readonly summary: string,
    public readonly date: string,
  ) {}

  protected abstract body(): string;
  protected bind(_el: HTMLElement): void {}

  render(): HTMLElement {
    const el = document.createElement("article");
    el.className = "post reveal";
    el.id = this.id;
    el.innerHTML = `
      <header><span class="tag">${this.tag}</span><time>${this.date}</time></header>
      <h3>${this.title}</h3>
      <p class="lead">${this.summary}</p>
      <div class="post-body">${this.body()}</div>`;
    this.bind(el);
    return el;
  }
}

export class AudioPost extends Post {
  constructor(id: string, tag: string, title: string, summary: string, date: string,
              private readonly episodeId: string, private readonly excerpt: string[]) {
    super(id, tag, title, summary, date);
  }
  protected body(): string {
    const bars = Array.from({ length: 28 }, (_, i) => `<i style="--d:${(i % 7) * 0.12}s;--h:${28 + ((i * 37) % 60)}%"></i>`).join("");
    return `
      <div class="player cover audio-cover" data-kind="audio">
        <div class="wave">${bars}</div>
        <div class="cover-info"><strong>${this.title}</strong><span>Evidencia de audio · Angie Rosero</span></div>
        <button class="play" aria-label="Reproducir audio: ${this.title}" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>
      </div>
      <div class="excerpt">${this.excerpt.map(p => `<p>${p}</p>`).join("")}</div>`;
  }
  protected override bind(el: HTMLElement): void {
    const host = el.querySelector<HTMLElement>(".player")!;
    host.querySelector("button")!.addEventListener("click", () =>
      EmbedPlayer.mountAudio(host, EmbedPlayer.spreaker(this.episodeId), this.title), { once: true });
  }
}

export class VideoPost extends Post {
  constructor(id: string, tag: string, title: string, summary: string, date: string,
              private readonly videos: { label: string; vimeoId: string; thumbnail: string }[]) {
    super(id, tag, title, summary, date);
  }
  protected body(): string {
    return `<div class="video-grid">${this.videos.map((v, i) => `
      <div class="video-item">
        <div class="player cover video-cover" data-i="${i}" style="--poster:url('${v.thumbnail}')">
          <div class="cover-info"><strong>${v.label}</strong><span>Video · Angie Rosero</span></div>
          <button class="play" type="button" aria-label="Reproducir video: ${v.label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>
        </div>
        <a class="vimeo-link" href="https://vimeo.com/${v.vimeoId}" target="_blank" rel="noopener noreferrer">Abrir y reproducir en Vimeo</a>
      </div>`).join("")}</div>`;
  }
  protected override bind(el: HTMLElement): void {
    el.querySelectorAll<HTMLElement>(".video-cover").forEach(host => {
      const video = this.videos[Number(host.dataset.i)];
      host.querySelector("button")!.addEventListener("click", () =>
        EmbedPlayer.mount(host, EmbedPlayer.vimeo(video.vimeoId), "100%", video.label));
    });
  }
}

export class DocumentPost extends Post {
  constructor(id: string, tag: string, title: string, summary: string, date: string,
              private readonly docs: DocLink[], private readonly timeline: TimelineItem[] = []) {
    super(id, tag, title, summary, date);
  }
  protected body(): string {
    const tl = this.timeline.length
      ? `<ol class="timeline">${this.timeline.map(t => `<li><b>${t.when}</b><span>${t.text}</span></li>`).join("")}</ol>` : "";
    return `${tl}<div class="doc-actions">${this.docs.map((d, i) =>
      `<button class="btn" data-i="${i}">${d.label}</button>`).join("")}</div><div class="doc-viewer"></div>`;
  }
  protected override bind(el: HTMLElement): void {
    const viewer = el.querySelector<HTMLElement>(".doc-viewer")!;
    el.querySelectorAll<HTMLButtonElement>(".btn").forEach(btn => btn.addEventListener("click", () => {
      const d = this.docs[Number(btn.dataset.i)];
      EmbedPlayer.mount(viewer, `${d.file}#view=FitH`, "640px", d.label);
      viewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }));
  }
}

export class ArticlePost extends Post {
  constructor(id: string, tag: string, title: string, summary: string, date: string,
              private readonly paragraphs: string[]) {
    super(id, tag, title, summary, date);
  }
  protected body(): string {
    return `<div class="article">${this.paragraphs.map(p => `<p>${p}</p>`).join("")}</div>`;
  }
}
