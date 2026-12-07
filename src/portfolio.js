const header = {
  homepage: 'https://01-123140180-megazayyani.github.io/my-portfolio',
  title: 'Mega Zayyani',
}

const about = {
  name: 'Mega Zayyani',
  role: 'Web Developer & Data Visualization Enthusiast',
  picture: 'foto-avatar.png',

  description:
    'Informatics Engineering student at Institut Teknologi Sumatera (ITERA). I enjoy turning data into clear, meaningful visuals and building clean, usable web interfaces, from Tableau dashboards to React applications. I am looking for an internship where I can grow as a web developer or data visualization practitioner.',
  resume: '', // TODO: link CV kamu (Google Drive / PDF di repo)
  social: {
    linkedin: 'https://www.linkedin.com/in/mega-zayyani',
    github: 'https://github.com/01-123140180-MegaZayyani',
  },
}

const projects = [
  {
    name: 'Global Tourism Dashboard (Tableau)',
    description:
      'Built an interactive Tableau dashboard covering tourism revenue across 266 countries (World Bank data, 1999–2023, focused on 2019–2023). Preprocessed 6 indicators (receipts, arrivals, expenditures, GDP, inflation, unemployment) with Python/pandas and visualized them using 4 chart types: a choropleth map, KPI cards, a bubble chart, and a stacked area chart.',
    stack: ['Tableau', 'Python', 'pandas', 'Data Visualization'],
    livePreview:
      'https://public.tableau.com/app/profile/mega.zayyani/viz/Visdatfinal2/MainDashboard',
    image: 'tourism-dashboard.png',
  },
  {
    name: 'Movie Database Explorer',
    description:
      'Developed a React web app that lets users search and browse movies from an online movie database through a REST API. Deployed it on Vercel as the midterm project for Web Application Development.',
    stack: ['React', 'JavaScript', 'REST API', 'Vercel'],
    sourceCode: 'https://github.com/01-123140180-MegaZayyani/Movie-database-explorer',
    livePreview: 'https://uts-pemweb-123140180.vercel.app',
    image: 'movie-explorer.png',
  },
  {
    name: 'Personal Bookshelf (Rak Buku Pribadi)',
    description:
      'Developed a personal bookshelf web app to organize and keep track of my books. Deployed it on GitHub Pages as the midterm project for Web Application Development.',
    stack: ['React', 'JavaScript', 'GitHub Pages'],
    sourceCode: 'https://github.com/01-123140180-MegaZayyani/uts-paw',
    livePreview: 'https://01-123140180-megazayyani.github.io/uts-paw/',
    image: 'rak-buku.png',
  },
  {
    name: 'Admin Dashboard Prototype (Figma)',
    description:
      'Designed the hover and interaction effects for a team-built admin dashboard prototype in Figma, turning static screens into a clickable, interactive prototype.',
    stack: ['Figma', 'Prototyping', 'Interaction Design'],
    livePreview:
      'https://www.figma.com/proto/lmgn4lpzm3VTLpSynaDfEm/Prototype-admin?node-id=142-133&t=t3DEXrWxiSyCw75a-1',
    image: 'figma-prototype.png',
  },
  {
    name: 'Notes App (Kotlin Multiplatform)',
    description:
      'Built a cross-platform notes app in Kotlin and Compose Multiplatform, growing it across weeks 5–9 of the practicum. Added multi-screen navigation (bottom navigation, FAB, parameterized routes), SQLDelight local storage with search and a theme toggle, and an AI "Auto Summarize" feature using the Gemini API through Ktor.',
    stack: [
      'Kotlin Multiplatform',
      'Compose Multiplatform',
      'Ktor',
      'SQLDelight',
      'Gemini API',
    ],
    sourceCode:
      'https://github.com/01-123140180-MegaZayyani/pengembangan-aplikasi-mobile/tree/master/tugas-minggu-9',
    livePreview: '',
    image: 'notes-app.png',
  },
  {
    name: 'Course Management REST API',
    description:
      'Implemented a RESTful course management API with the Pyramid framework and PostgreSQL, delivering all 4 CRUD operations (create, read, update, delete). Defined the data model with Alembic migrations and extended an existing student-management project with a new course module.',
    stack: ['Python', 'Pyramid', 'PostgreSQL', 'Alembic', 'REST API'],
    sourceCode:
      'https://github.com/01-123140180-MegaZayyani/pemrograman_web_itera_123140180/tree/master/megazayyani_123140180_pertemuan6',
  },
]

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Tableau',
  'Data Visualization',
  'Python',
  'Figma',
  'PostgreSQL',
  'Kotlin Multiplatform',
  'Git',
]

const contact = {
  email: 'megazayyani115@gmail.com',
}

export { header, about, projects, skills, contact }