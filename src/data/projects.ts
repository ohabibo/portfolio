import flushTheAIInstallation from "@/assets/FlushTheAI-installation.mp4.asset.json";
import flushTheAIVideo3 from "@/assets/FlushTheAI-video-3.mp4.asset.json";
import flushTheAIImage11 from "@/assets/FlushTheAI-image-11.png.asset.json";
import flushTheAIImage7 from "@/assets/FlushTheAI-image-7.png.asset.json";

export type MediaItem =
  | { type: "image"; src: string; alt?: string }
  | { type: "video"; src: string; poster?: string };

export type Project = {
  slug: string;
  title: string;
  year: string;
  blurb: string;
  description: string;
  tags: string[];
  images: { src: string; alt: string }[];
  video?: { src: string; poster?: string };
  media?: MediaItem[];
  externalVideo?: string;
  links: { label: string; href: string; primary?: boolean }[];
};

export const projects: Project[] = [
  {
    slug: "flush-the-ai",
    title: "Flush the AI",
    year: "2026",
    blurb: "Dark Tech studio project at HvA for GenAI Exposed. I handle the front-end.",
    description:
      "A Dark Tech studio project at HvA HBO-ICT, made for the GenAI Exposed exhibition, not a game, but an installation that confronts people with the hidden water cost of every AI prompt. I'm the front-end developer (HTML, CSS, JavaScript). The attached video shows the finished installation in action , note: the on-screen UI is a placeholder mockup and not the final front-end I built. Images, in order: an early concept render, the first cardboard prototype shown at the Kennisparade, and the current build with all parts in place.",
    tags: ["Team Project", "Front-end", "Installation", "In Development"],
    images: [
      { src: "/images/FlushTheAI-concept.png", alt: "Flush the AI , early concept render" },
      {
        src: "/images/FlushTheAI-prototype.png",
        alt: "Flush the AI , first prototype at the Kennisparade",
      },
      {
        src: "/images/FlushTheAI-build.png",
        alt: "Flush the AI , current build, not yet hooked up to water",
      },
    ],
    video: {
      src: flushTheAIInstallation.url,
      poster: "/images/FlushTheAI-build.png",
    },
    media: [
      { type: "image", src: flushTheAIImage7.url, alt: "Flush the AI , concept render of the full installation" },
      { type: "image", src: flushTheAIImage11.url, alt: "Flush the AI , cardboard prototype detail" },
      { type: "video", src: flushTheAIInstallation.url, poster: "/images/FlushTheAI-build.png" },
      { type: "video", src: flushTheAIVideo3.url, poster: "/images/FlushTheAI-build.png" },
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
    blurb:
      "A survival horror prototype born from a personal phobia, expanded with a team in Unity.",
    description:
      "Survival horror with action elements, heavily inspired by Resident Evil 3: Nemesis. Built on the HORROR SYSTEM Framework by VEXKAN. Originally a solo prototype, now expanded in collaboration with a team , atmospheric horror, tense combat and immersive survival gameplay.",
    tags: ["Unity", "C#", "Survival Horror", "Team Project"],
    images: [
      { src: "/images/ProjectAM1.png", alt: "Abomination: Molluscs title" },
      { src: "/images/ProjectAM5.png", alt: "Abomination: Molluscs 1" },
      { src: "/images/ProjectAM6.png", alt: "Abomination: Molluscs 2" },
      { src: "/images/ProjectAM7.png", alt: "Abomination: Molluscs 3" },
      { src: "/images/ProjectAM8.png", alt: "Abomination: Molluscs 4" },
      { src: "/images/ProjectAM9.png", alt: "Abomination: Molluscs 5" },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/ohabibo/BossProjectAM",
        primary: true,
      },
    ],
  },
  {
    slug: "sneaky-birds",
    title: "Sneaky Birds",
    year: "2025",
    blurb: "A 3D twist on Flappy Bird with dynamic cameras and ambush mechanics.",
    description:
      "A Unity 3D reinterpretation of Flappy Bird featuring dynamic camera switching, adaptive pipe generation, enemy ambush mechanics and player shooting. Includes high score tracking for competitive play.",
    tags: ["Unity", "C#", "3D"],
    images: [
      { src: "/images/SneakyBirds1.png", alt: "Sneaky Birds 1" },
      { src: "/images/SneakyBirds2.png", alt: "Sneaky Birds 2" },
      { src: "/images/SneakyBirds3.png", alt: "Sneaky Birds 3" },
      { src: "/images/SneakyBirds4.png", alt: "Sneaky Birds 4" },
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
    blurb:
      "Online multiplayer puzzle game blending Tetris, BlockBlast and Balatro with gravity rotation.",
    description:
      "An innovative online multiplayer puzzle game with grid-rotation gravity inspired by Puyo Puyo. Built with MonoGame and deployed on HBO-ICT cloud infrastructure with a MySQL backend powering online play.",
    tags: ["MonoGame", "C#", "MySQL", "Multiplayer", "Cloud"],
    images: [
      { src: "/images/DizzyBlocks.png", alt: "DizzyBlocks 1" },
      { src: "/images/DizzyBlocks1.png", alt: "DizzyBlocks 2" },
      { src: "/images/DizzyBlocks2.png", alt: "DizzyBlocks 3" },
    ],
    video: { src: "/images/DizzyBlocks3.mp4", poster: "/images/DizzyBlocks2.png" },
    media: [
      { type: "image", src: "/images/DizzyBlocks.png", alt: "DizzyBlocks 1" },
      { type: "image", src: "/images/DizzyBlocks1.png", alt: "DizzyBlocks 2" },
      { type: "image", src: "/images/DizzyBlocks2.png", alt: "DizzyBlocks 3" },
      { type: "video", src: "/images/DizzyBlocks3.mp4", poster: "/images/DizzyBlocks2.png" },
    ],
    links: [
      { label: "Download from Itch.io", href: "https://ohabibo.itch.io/dizzyblocks", primary: true },
      { label: "GitHub", href: "https://github.com/ohabibo/dizzyblocks" },
    ],
  },
  {
    slug: "blastphemy",
    title: "Blastphemy",
    year: "2025",
    blurb: "Bullet hell where evasion charges your explosive comeback. Built in MonoGame.",
    description:
      "A fast bullet hell / heaven game built with MonoGame. The signature Blastphemy bar charges with consecutive successful hits and triggers explosive attacks, turning evasion into offense across challenging boss battles.",
    tags: ["MonoGame", "C#", "Bullet Hell"],
    images: [
      { src: "/images/Blastphemy1.png", alt: "Blastphemy 1" },
      { src: "/images/Blastphemy2.png", alt: "Blastphemy 2" },
      { src: "/images/Blastphemy3.png", alt: "Blastphemy 3" },
      { src: "/images/Blastphemy4.png", alt: "Blastphemy 4" },
    ],
    links: [
      {
        label: "Download from Itch.io",
        href: "https://ohabibo.itch.io/project-blastphemy",
        primary: true,
      },
      { label: "GitHub", href: "https://github.com/ohabibo/blastphemy" },
    ],
  },
  {
    slug: "project-firestrike",
    title: "Project Firestrike",
    year: "2024 – 2025",
    blurb: "A modern reimagining of Contra in p5.js with platforming, AI and bosses.",
    description:
      "Modern reimagining of the classic NES Contra built with p5.js. Crouch-aiming, power-up switching, drop-down platforms, soldier and turret AI, boss fights and persistent progression backed by MySQL.",
    tags: ["p5.js", "JavaScript", "MySQL", "Platformer"],
    images: [
      { src: "/images/PFirestrike1.png", alt: "Project Firestrike 1" },
      { src: "/images/PFirestrike2.png", alt: "Project Firestrike 2" },
      { src: "/images/PFirestrike3.png", alt: "Project Firestrike 3" },
    ],
    links: [
      {
        label: "Play Demo",
        href: "https://editor.p5js.org/omar.habib/sketches/QOvd0qUWR",
        primary: true,
      },
      { label: "GitHub", href: "https://github.com/ohabibo/project-firestrike" },
    ],
  },
  {
    slug: "alien-abductors",
    title: "Alien Abductors",
    year: "2024",
    blurb: "A classic arcade Space Invaders reborn in p5.js , my first-year HvA project.",
    description:
      "An arcade-style Space Invaders built with p5.js. Player movement, enemy waves, collision, scoring and progressive difficulty , developed as part of my first-year coursework at the Amsterdam University of Applied Sciences.",
    tags: ["p5.js", "JavaScript", "Arcade"],
    images: [{ src: "/images/AlienAbductorsPreview.png", alt: "Alien Abductors" }],
    links: [
      {
        label: "Play Demo",
        href: "https://editor.p5js.org/omar.habib/sketches/IQ9rI6Rwy",
        primary: true,
      },
      { label: "GitHub", href: "https://github.com/ohabibo/alien-abductors" },
    ],
  },
];
