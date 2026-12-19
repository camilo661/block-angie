import { ArticlePost, AudioPost, DocumentPost, Post, VideoPost } from "./models";

export const profile = {
  name: "Angie Valeria Rosero Noguera",
  age: 26,
  city: "Pasto, Nariño",
  program: "Tecnología en Animación Digital · SENA",
  instructor: "Luisa María Grajales",
  photo: "/angie.jpg",
  about:
    "Soy una estudiante dedicada que transforma ideas en movimiento. Tengo 26 años, vivo en Pasto, Nariño, y estudio Tecnología en Animación Digital en el SENA, donde la disciplina y la creatividad crecen de la mano.",
};

export const posts: Post[] = [
  new AudioPost("audio-1", "Audio", "Evidencia de audio · Actitudes y obligaciones",
    "Mis ideas sobre la actitud, la responsabilidad y el equilibrio en mi vida académica y laboral.", "Evidencia 1",
    "71076053", [
      "Creo que tener una actitud positiva es esencial. Como estudiante debo ser responsable, organizada y comprometida, entregar mis trabajos a tiempo y participar activamente en clase.",
      "En el trabajo quiero ser puntual, respetuosa y estar siempre abierta al aprendizaje, porque la animación digital exige creatividad y una mejora constante.",
    ]),
  new AudioPost("audio-2", "Audio", "Evidencia de audio · Mi camino hacia el futuro",
    "Mi trayectoria, mis planes y la manera en que la flexibilidad, la adaptación y el liderazgo los orientan.", "Evidencia 2",
    "71146460", [
      "Mi camino no ha sido fácil, pero cada desafío me ha ayudado a crecer. Mudarme a otra ciudad por trabajo me enseñó independencia y madurez.",
      "Creo que el liderazgo consiste en asumir responsabilidades y ayudar a los demás. Para mí, el éxito depende de la disciplina, el esfuerzo y la actitud.",
    ]),
  new VideoPost("videos", "Video", "Presentaciones en video",
    "Dos momentos en los que me presento y muestro mi trabajo en animación digital.", "Noviembre 2025 – 2026", [
      {
        label: "Presentación en video · 19 de noviembre de 2025",
        vimeoId: "1138779431",
        thumbnail: "https://i.vimeocdn.com/video/2085214756-cafb8812b92152f5707bda7f0720516bf763b86fb546901c8505eab590afea27-d_640",
      },
      {
        label: "Evidencia de presentación",
        vimeoId: "1168354726",
        thumbnail: "https://i.vimeocdn.com/video/2126690421-b007146e4382b46e4452926360bbbb55bcd28f521f355b7644be1fea1e3cc954-d_640",
      },
      {
        label: "Video entrevista",
        vimeoId: "1170169108",
        thumbnail: "https://i.vimeocdn.com/video/2129192272-db7fed4f220b02c709ab77480a8c1813d86ae84e872214e0f8303341239f1dc2-d_640",
      },
    ]),
  new DocumentPost("chronicle", "Trabajo escrito", "Crónica: Pendleton Ward",
    "Una línea de tiempo del creador de Hora de aventura, desde San Antonio hasta The Midnight Gospel.", "Crónica",
    [{ label: "Abrir la crónica", file: "/docs/cronica-pendleton-ward.pdf" }], [
      { when: "1982", text: "Nació en San Antonio, Texas, y desde pequeño mostró interés por las caricaturas, los cómics y el humor surrealista." },
      { when: "Inicios de 2000", text: "Estudió animación en CalArts y perfeccionó un estilo de comedia absurda con profundidad emocional." },
      { when: "2007", text: "Creó el corto de Hora de aventura que fue emitido en Random! Cartoons de Nickelodeon." },
      { when: "2010", text: "Hora de aventura se estrenó en Cartoon Network y se convirtió en un fenómeno cultural." },
      { when: "2020", text: "Cocreador de The Midnight Gospel junto con Duncan Trussell." },
    ]),
  new DocumentPost("documents", "Trabajo escrito", "Folleto y solicitud de empleo",
    "Un folleto tríptico sobre el trabajo de una animadora digital y un correo formal para solicitar un puesto de animación.", "Documentos",
    [
      { label: "Abrir el folleto", file: "/docs/folleto-triptico.pdf" },
      { label: "Abrir el correo de solicitud", file: "/docs/documento-escrito.pdf" },
    ]),
  new ArticlePost("critical-thinking", "Pensamiento crítico y alfabetización mediática", "Observar con atención antes de creer",
    "En la animación y en las noticias, cada imagen es una decisión que alguien tomó.", "Reflexión", [
      "Cada imagen en una pantalla fue creada por alguien con un propósito. Como animadora, elijo los colores, el ritmo y el encuadre para orientar emociones, por eso sé cuán persuasivo puede ser un plano bien elaborado.",
      "La alfabetización mediática consiste en preguntar quién creó un mensaje, por qué lo hizo y qué información dejó fuera. Antes de compartir una noticia, verifico la fuente, la comparo con otras y separo los hechos de las opiniones.",
      "Pensar críticamente no significa desconfiar de todo. Significa mantener la curiosidad, la paciencia y la honestidad necesarias para cambiar de opinión cuando las pruebas sean mejores que la primera impresión.",
    ]),
  new ArticlePost("crime-punishment", "Crimen y castigo", "Una justicia que enseña",
    "Una reflexión sobre la responsabilidad, las consecuencias y las segundas oportunidades.", "Reflexión", [
      "Toda acción tiene consecuencias y una sociedad justa debe responder a las acciones incorrectas con responsabilidad. El castigo debe proteger a las personas y reparar el daño, no causar sufrimiento únicamente.",
      "Creo que la justicia funciona mejor cuando también enseña. La educación, las oportunidades y el acompañamiento reducen las posibilidades de que una persona vuelva a cometer un delito.",
      "Los medios influyen en nuestra forma de ver el crimen: los titulares pueden convertir a una persona en una simple etiqueta. Pensar críticamente me ayuda a recordar que detrás de cada caso existen víctimas, familias e historias humanas.",
    ]),
];
