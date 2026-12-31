/* PORTFOLIO > WORK (Projects + Achievements): edit this file to change what shows in the Work view.
   Photos for the Visual Archive live in archive-data.js (that file is unchanged).
   Paths always start at the site root. w / h = pixel size of the image (keeps the layout from jumping while it loads). */
window.PORTFOLIO_WORK = {
  projects: [
    { name: "NERIC",
      desc: "Neuromorphic-inspired adaptive traffic AI. Gold Medal and Best Tech Impact, MSU iReX 2026.",
      rows: [["Result", "Gold Medal · Best Tech Impact"], ["Event", "MSU iReX 2026"], ["Type", "Adaptive traffic AI"]],
      link: "https://github.com/andkXD/MSU-IREX-2026", label: "GitHub",
      shots: [{ src: 'assets/img/portfolio/proj-neric-1.webp', w: 540, h: 421 }, { src: 'assets/img/portfolio/proj-neric-2.webp', w: 541, h: 419 }] },
    { name: "SINAPSIS",
      desc: "Team traffic platform built on NERIC: Leaflet map, live simulation, JWT auth, 159 tests.",
      rows: [["Built on", "NERIC"], ["Includes", "Leaflet map · live simulation · JWT auth"], ["Tests", "159"]],
      link: "https://github.com/AgilePemdigi-2026/SINAPSIS_K05", label: "GitHub",
      shots: [{ src: 'assets/img/portfolio/proj-sinapsis-1.webp', w: 953, h: 473 }, { src: 'assets/img/portfolio/proj-sinapsis-2.webp', w: 572, h: 283 }] },
    { name: "Personal website",
      desc: "This site: plain HTML, CSS and JavaScript with p5.js, GSAP and three.js.",
      rows: [["Made with", "HTML · CSS · JavaScript"], ["Libraries", "p5.js · GSAP · three.js"]],
      link: "https://andkxd.github.io/", label: "Website",
      shots: [{ src: 'assets/img/portfolio/proj-web-1.webp', w: 960, h: 471 }, { src: 'assets/img/portfolio/proj-web-2.webp', w: 960, h: 470 }, { src: 'assets/img/portfolio/proj-web-3.webp', w: 948, h: 452 }] }
  ],
  achievements: [
    { src: 'assets/img/portfolio/ach-01.webp', w: 579, h: 392 },
    { src: 'assets/img/portfolio/ach-02.webp', w: 757, h: 422 },
    { src: 'assets/img/portfolio/ach-03.webp', w: 384, h: 512 },
    { src: 'assets/img/portfolio/ach-06.webp', w: 384, h: 512 },
    { src: 'assets/img/portfolio/ach-04.webp', w: 768, h: 576 },
    { src: 'assets/img/portfolio/ach-05.webp', w: 576, h: 768 },
    { src: 'assets/img/portfolio/ach-09.webp', w: 360, h: 640 },
    { src: 'assets/img/portfolio/ach-07.webp', w: 538, h: 304 },
    { src: 'assets/img/portfolio/ach-08.webp', w: 1210, h: 908 }
  ]
};
