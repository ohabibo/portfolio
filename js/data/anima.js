/*
  ANIMA · projectinfo + devlog-overzicht
  --------------------------------------
  - Lege velden worden op de site overgeslagen.
  - Elke sprint heeft een eigen Markdown-bestand in de map /devlog.
    Daar staat de tekst uit de GitLab-wiki.
  - status: "done" (afgerond), "in-progress" (bezig) of "planned" (nog niet begonnen).
  - topic: korte ondertitel van de sprint (Engels, net als de rest van de site).
*/
const ANIMA = {
  name: "ANIMA",
  studio: "Dark Tech studio · HvA",
  period: "2026 – 2027 · Semester 1",

  tagline: "A practice room for young people with social anxiety.",

  summary:
    "You talk out loud with Nova, an AI mentor, to practice a tough conversation. " +
    "It's a Dark Tech project, so Nova can also go off the rails on purpose. " +
    "I work on the AI and the hardware.",

  role: "AI & hardware",
  team: "",
  tools: ["Arduino", "Ollama (Gemma 3)", "Whisper", "XTTS-v2", "JavaScript", "Python"],

  // Optioneel: coverafbeelding, bijv. "devlog/uploads/.../Field_test_Immersive_Lab.jpg".
  // Leeg = de ANIMA-titelkaart wordt getoond.
  cover: "",

  gitlab:
    "https://gitlab.fdmci.hva.nl/studio/dark-tech/projects/2026-2027-semester-1/dt-project-2-anima",

  sprints: [
    {
      id: "sprint-1",
      version: "1.0",
      title: "Sprint 1",
      topic: "Finding the idea",
      dates: "",
      status: "done",
      file: "devlog/sprint-1.md",
    },
    {
      id: "sprint-2",
      version: "2.0",
      title: "Sprint 2",
      topic: "Push-to-talk and speech-to-speech",
      dates: "",
      status: "done",
      file: "devlog/sprint-2.md",
    },
    {
      id: "sprint-3",
      version: "3.0",
      title: "Sprint 3",
      topic: "Heart rate, offline voice and safety",
      dates: "",
      status: "done",
      file: "devlog/sprint-3.md",
    },
    {
      id: "sprint-4",
      version: "4.0",
      title: "Sprint 4",
      topic: "Our own voices, offline speech and a rap battle",
      dates: "",
      status: "in-progress",
      // Sprint 4 has its own folder: the text plus its Images/, Videos/ and Audio/
      file: "devlog/sprint-4/devlog-4.0.md",
    },
  ],
};
