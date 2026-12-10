/* Site content. Edit text here; project descriptions come from project-text.js
   (made from ProjectDescriptions.odt by update-text.ps1). Photo ids = image file names. */
window.SITE = {
  name: "John Schelleng",
  tagline: "Mechanical Engineer",
  email: "schellengj@gmail.com",
  linkedin: "https://www.linkedin.com/in/john-schelleng",
  facebook: "https://www.facebook.com/john.schelleng.9",
  resume: "resume.pdf",
  homeSlider: ["8b09039d","428d0b39","003d53d9","16cd1e0c","dd6145a5","02cf7fe9","b61dcb3e","3d92ed84","c64368a2"],
  aboutBg: "02cf7fe9",
  contactBg: "c64368a2",
  homeAbout: [
    "I am a recent graduate of Northeastern University with an undergraduate degree in Mechanical Engineering. I have a combined 12 months of experience at two different engineering firms through Northeastern's Co-Op program. I have worked in a variety of roles, from designing and prototyping new products to neutron transport and thermofluidic simulations. I am passionate about finding innovative solutions to complex problems and I am always looking for new opportunities to apply my skills and expertise.",
    "Please reach out with any questions about me or my projects."
  ],
  about: [
    "My name is John Schelleng, and I recently graduated from Northeastern University with an undergraduate degree in mechanical engineering. I grew up 45 minutes South of school, in Plymouth Massachusetts.",
    "In my free time I play pickup basketball with my friends, ride my bike around the city of Boston, and continue the never-ending process of tuning and modifying my 3D printer. I also play the guitar and a couple other instruments with friends and family.",
    "My desire to pursue engineering stems from my childhood. In those years I would spend countless hours in the garage tinkering with whatever I could find, or starting (and rarely finishing) assorted woodworking projects. My curiosity and desire to work with my hands on complex problems have been constant driving forces in my scholastic and professional life since then (although the project completion percentage has gone up!).",
    "I want to work in mechanical engineering design, where creativity intersects with technical know-how at an angle that keeps me engaged with and entertained by projects for any application. I find that a diversity of projects and project industries is motivating, and that the frequent use of my creative problem solving is critical to producing quality work."
  ],
  portfolioIntro: "Welcome to my portfolio. The projects below come from various work experiences and from my personal life, but are all curated to demonstrate my creativity and engineering acumen. Please reach out through the \"Contact\" page with any questions or comments.",
  /* Order here = order on the Portfolio page. */
  projects: [
    { slug: "amphibious-wheelchair", title: "Senior Capstone: Amphibious Wheelchair", cover: "f9de9b76",
      meta: [["Project type","Senior Capstone Design"],["Date","December 2024"],["Location","Northeastern University"]],
      gallery: ["6b23b381","83261cb1","003d53d9","2b786c0e"],
      /* Optional extras any project can have: */
      highlights: [["0.505 m/s","average water speed at full thrust"],["11 s","full turn in place"],["Best in Track","Capstone Design Showcase"]],
      model: { src: "models/knee-joint.stl", title: "Custom knee joint",
        caption: "The frame joint I designed. It ties the seat tubing together and carries the front axle mounts.", after: 2 },
      docs: [["Executive summary","files/capstone/executive-summary.pdf","PDF, 1.3 MB"],
             ["Showcase poster","files/capstone/poster.pdf","PDF, 1.5 MB"],
             ["Pitch presentation","files/capstone/pitch-presentation.pdf","PDF, 4.3 MB"]] },
    { slug: "shoe-sole-testing-ramp", title: "Shoe Sole Incline Testing Ramp", cover: "7cf4fd0b",
      meta: [["Skills","CNC Machining, AC/DC Electronics, Project Management, Client Interaction"],["Date","October 2023"],["Datum 3D","Second Co-Op Experience - Watertown, MA"]],
      gallery: ["e6cb47b8","c30f3746"] },
    { slug: "cnc-milling", title: "CNC Milling Portfolio", cover: "07d38f80",
      meta: [["Skills","CNC Machining and Design"],["Date","December 2023"],["Datum 3D","Second Co-Op Experience - Watertown, MA"]],
      gallery: ["30bb7e84","b9da51ef","cf4e3be2","13be1911","8563f108","90c4d2c0","d586e344","6644e5b7","8eec465a","bde7145b","e81c498e","130ea8eb"],
      rowPhotos: 3, galleryTitle: "Parts gallery" },
    { slug: "ssd-shredding-chamber", title: "Solid State Disk Shredding Chamber", cover: "67e93502",
      meta: [["Skills","CNC Machining and Design"],["Date","November 2023"],["Datum 3D","Second Co-Op Experience - Watertown, MA"]],
      gallery: ["edaf9f06","e38c67d0","90e409a7","545d7fcd"] },
    { slug: "buffer-mixing-machine", title: "Pharmaceutical Buffer Solutions Mixing System", cover: "2e505aaa",
      meta: [["Skills","Prototyping, Test Design, Client Interaction"],["Date","November 2022"],["MPR Associates, Inc.","First Co-Op Experience - Chelmsford, MA"]],
      gallery: [] }
  ]
};
