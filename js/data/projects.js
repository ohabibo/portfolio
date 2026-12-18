/*
  PROJECTEN
  ---------
  Elk object hieronder is één kaart op de Home- en Projects-pagina.
  Volgorde = volgorde op de site (nieuwste eerst).

  Velden:
    slug         unieke id (wordt ook de #anker van de kaart)
    title        naam van het project
    year         bijv. "2025" of "2024 – 2025"
    description  tekst op de kaart (houd het kort en simpel)
    tags         kleine labels onder de tekst
    images       [{ src, alt }]  → foto's in de carrousel
    video        optioneel { src, poster } → komt na de foto's
    media        optioneel: eigen volgorde van foto's en video's, bijv.
                 [{ type: "image", src, alt }, { type: "video", src, poster }]
                 (als media er is, worden images en video genegeerd)
    links        [{ label, href, primary }] → knoppen; primary = gekleurde knop
    page         optioneel: eigen pagina (titel wordt dan een link)
    role         optioneel: jouw rol in een teamproject, bijv. "Gameplay programmer"
    current      optioneel: true = "nu bezig" (oranje stip + accentrand)

  Klik op een foto in een kaart om hem groot te bekijken.
*/
const PROJECTS = [
  {
    slug: "anima",
    title: "ANIMA",
    year: "2026 – 2027",
    current: true,
    page: "anima.html",
    role: "AI & hardware",
    description:
      "A practice room for young people with social anxiety. You talk out loud with Nova, an AI mentor. I made the AI and hardware side: a push-to-talk button on an Arduino, a local language model with speech in and out, and a heart-rate screen that can show fake numbers on purpose.",
    tags: ["Team Project", "AI", "Arduino", "Dark Tech", "In Development"],
    // Deze foto's komen uit de GitLab-wiki (map devlog/uploads, zie README).
    images: [
      {
        src: "devlog/uploads/5433666b26de32f860e206e070ce9d54/Field_test_Immersive_Lab.jpg",
        alt: "ANIMA: field test in the Immersive Lab",
      },
      {
        src: "devlog/uploads/d94ebb9a43f53b3c9b516b817c72cc5b/Grote_knop.webp",
        alt: "ANIMA: the big push-to-talk button",
      },
      {
        src: "devlog/uploads/29a752b073cf5ca8d04dcc94753d8584/LCD_hartslag_70_bpm.jpg",
        alt: "ANIMA: heart rate on the LCD screen",
      },
      {
        src: "devlog/uploads/abcd80f53762442487da30844e731841/Mockup_met_testleiderpaneel_pc.jpg",
        alt: "ANIMA: the mockup with the test leader panel",
      },
      {
        src: "devlog/uploads/a954afbd6a84e18f383077668a31829f/Arduino_R3_PTT_Setup_1_met_namen.jpg",
        alt: "ANIMA: the Arduino push-to-talk setup",
      },
    ],
    links: [
      { label: "Read the devlog", href: "anima.html", primary: true },
      {
        label: "GitLab (HvA)",
        href: "https://gitlab.fdmci.hva.nl/studio/dark-tech/projects/2026-2027-semester-1/dt-project-2-anima",
      },
    ],
  },
  {
    slug: "flush-the-ai",
    title: "Flush the AI",
    year: "2026",
    role: "Front-end developer",
    description:
      "An installation for the GenAI Exposed exhibition (Dark Tech studio, HvA). It shows how much water every AI prompt costs. I made the front-end in HTML, CSS and JavaScript. The photos show the concept, the first cardboard prototype and the build.",
    tags: ["Team Project", "Front-end", "Installation", "In Development"],
    images: [
      { src: "images/FlushTheAI-concept.webp", alt: "Flush the AI: concept render of the full installation" },
      { src: "images/FlushTheAI-prototype.webp", alt: "Flush the AI: first cardboard prototype at the Kennisparade" },
      { src: "images/FlushTheAI-build.webp", alt: "Flush the AI: the build with all parts in place" },
    ],
    links: [
      {
        label: "GitLab (HvA)",
        href: "https://gitlab.fdmci.hva.nl/studio/dark-tech/projects/2025-2026-semester-2/siixooboocaa35",
        primary: true,
      },
    ],
  },
  {
    slug: "abomination-molluscs",
    title: "Abomination: Molluscs",
    year: "2025 – 2026",
    description:
      "A survival horror game inspired by Resident Evil 3, made in Unity with the HORROR SYSTEM framework by VEXKAN. It started as my solo prototype and grew into a team project.",
    tags: ["Unity", "C#", "Survival Horror", "Team Project"],
    images: [
      { src: "images/ProjectAM1.webp", alt: "Abomination: Molluscs title screen" },
      { src: "images/ProjectAM5.webp", alt: "Abomination: Molluscs 1" },
      { src: "images/ProjectAM6.webp", alt: "Abomination: Molluscs 2" },
      { src: "images/ProjectAM7.webp", alt: "Abomination: Molluscs 3" },
      { src: "images/ProjectAM8.webp", alt: "Abomination: Molluscs 4" },
      { src: "images/ProjectAM9.webp", alt: "Abomination: Molluscs 5" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/ohabibo/BossProjectAM", primary: true }],
  },
  {
    slug: "sneaky-birds",
    title: "Sneaky Birds",
    year: "2025",
    description:
      "Flappy Bird in 3D, made in Unity. With switching cameras, enemies that ambush you, shooting and high scores.",
    tags: ["Unity", "C#", "3D"],
    images: [
      { src: "images/SneakyBirds1.webp", alt: "Sneaky Birds 1" },
      { src: "images/SneakyBirds2.webp", alt: "Sneaky Birds 2" },
      { src: "images/SneakyBirds3.webp", alt: "Sneaky Birds 3" },
      { src: "images/SneakyBirds4.webp", alt: "Sneaky Birds 4" },
    ],
    links: [
      { label: "Play on Itch.io", href: "https://ohabibo.itch.io/sneaky-birds", primary: true },
      { label: "GitHub", href: "https://github.com/ohabibo/sneaky-birds" },
    ],
  },
  {
    slug: "dizzyblocks",
    title: "DizzyBlocks",
    year: "2025",
    description:
      "An online multiplayer puzzle game made in MonoGame. Rotate the grid and gravity turns with it. The online mode runs on the HBO-ICT cloud with a MySQL database.",
    tags: ["MonoGame", "C#", "MySQL", "Multiplayer", "Cloud"],
    images: [
      { src: "images/DizzyBlocks.webp", alt: "DizzyBlocks 1" },
      { src: "images/DizzyBlocks1.webp", alt: "DizzyBlocks 2" },
      { src: "images/DizzyBlocks2.webp", alt: "DizzyBlocks 3" },
    ],
    video: { src: "images/DizzyBlocks3.mp4", poster: "images/DizzyBlocks2.webp" },
    links: [
      { label: "Download from Itch.io", href: "https://ohabibo.itch.io/dizzyblocks", primary: true },
      { label: "GitHub", href: "https://github.com/ohabibo/dizzyblocks" },
    ],
  },
  {
    slug: "blastphemy",
    title: "Blastphemy",
    year: "2025",
    description:
      "A bullet hell game made in MonoGame. Hit your shots to fill the Blastphemy bar, then strike back with big explosions in tough boss fights.",
    tags: ["MonoGame", "C#", "Bullet Hell"],
    images: [
      { src: "images/Blastphemy1.webp", alt: "Blastphemy 1" },
      { src: "images/Blastphemy2.webp", alt: "Blastphemy 2" },
      { src: "images/Blastphemy3.webp", alt: "Blastphemy 3" },
      { src: "images/Blastphemy4.webp", alt: "Blastphemy 4" },
    ],
    links: [
      { label: "Download from Itch.io", href: "https://ohabibo.itch.io/project-blastphemy", primary: true },
      { label: "GitHub", href: "https://github.com/ohabibo/blastphemy" },
    ],
  },
  {
    slug: "project-firestrike",
    title: "Project Firestrike",
    year: "2024 – 2025",
    description:
      "A new take on the NES game Contra, made in p5.js. Platforming, enemy AI, boss fights and saved progress in MySQL.",
    tags: ["p5.js", "JavaScript", "MySQL", "Platformer"],
    images: [
      { src: "images/PFirestrike1.webp", alt: "Project Firestrike 1" },
      { src: "images/PFirestrike2.webp", alt: "Project Firestrike 2" },
      { src: "images/PFirestrike3.webp", alt: "Project Firestrike 3" },
    ],
    links: [
      { label: "Play Demo", href: "https://editor.p5js.org/omar.habib/sketches/QOvd0qUWR", primary: true },
      { label: "GitHub", href: "https://github.com/ohabibo/project-firestrike" },
    ],
  },
  {
    slug: "alien-abductors",
    title: "Alien Abductors",
    year: "2024",
    description:
      "Space Invaders, remade in p5.js. Waves of enemies, a score and a game that gets harder over time. My first-year project at HvA.",
    tags: ["p5.js", "JavaScript", "Arcade"],
    images: [{ src: "images/AlienAbductorsPreview.webp", alt: "Alien Abductors" }],
    links: [
      { label: "Play Demo", href: "https://editor.p5js.org/omar.habib/sketches/IQ9rI6Rwy", primary: true },
      { label: "GitHub", href: "https://github.com/ohabibo/alien-abductors" },
    ],
  },
];
