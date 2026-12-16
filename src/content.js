// All site text lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Ajit Singh',
  title: 'Full-Stack Software Engineer',
  location: 'Toronto / Windsor, ON',
  photo: '/profile.jpg',
  summary:
    'I build scalable backend services, REST APIs and responsive web apps with Node.js, Python, C# and Angular. Previously a software engineer at Iris Software and Coforge, delivering microservices and CI/CD on Azure for enterprise clients. Master of Applied Computing from the University of Windsor.',
  links: {
    github: 'https://github.com/AjitSingh-Gi1',
    linkedin: 'https://www.linkedin.com/in/ajit-singh-479726214/',
    email: 'ajits.mail61@gmail.com',
    resume: '', // e.g. '/resume.pdf' after adding the file to public/
  },
}

export const experience = [
  {
    role: 'Associate Software Engineer',
    company: 'Iris Software',
    location: 'Noida, India',
    period: 'Aug 2023 – Mar 2024',
    points: [
      'Designed, built and supported scalable backend services in Node.js, Python and C# (.NET Core) using a microservices architecture and REST-based integrations.',
      'Built responsive, accessible front ends with Angular, TypeScript, HTML5 and CSS3.',
      'Worked with Azure SQL and MongoDB on schema design, indexing, query optimization and performance tuning.',
      'Containerized services with Docker and automated build, test and deployment with Azure DevOps CI/CD pipelines.',
      'Applied JWT authentication and role-based access control, and enforced secure coding practices.',
      'Received the Star Team Award for proposing ideas that significantly improved project functionality and performance.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Coforge',
    location: 'Gurugram, India',
    period: 'Sep 2021 – May 2023',
    points: [
      'Led end-to-end development of UI, backend services, APIs and database layers for enterprise clients.',
      'Built microservices in Node.js and Python, integrating API gateways and modular service components.',
      'Developed rich Angular applications using RxJS for state management and asynchronous data flows.',
      'Designed and optimized data models in SQL Server and MongoDB, improving query response times and throughput.',
      'Implemented automated CI/CD pipelines with code-quality checks, automated tests and deployment approvals.',
      'Took part in Coforge Hack Fest 2023, collaborating on an improved onboarding process that doubled its efficiency.',
    ],
  },
]

export const education = [
  {
    degree: 'Master of Applied Computing',
    school: 'University of Windsor',
    period: 'May 2024 – Oct 2025',
  },
  {
    degree: 'B.Tech in Computer Science',
    school: 'Guru Tegh Bahadur Institute of Technology',
    period: '2017 – 2021',
  },
]

export const skills = {
  'Programming Languages': ['Java', 'C', 'C++', 'C#', 'Python', 'R', 'JavaScript', 'TypeScript', 'SQL', 'PHP', 'Shell scripting'],
  Frameworks: ['Spring Boot', 'Hibernate', 'Django', 'Flask', 'Angular', 'RxJS', 'NgRx', 'React', 'React Native', 'Vue.js', 'Node.js', 'Express'],
  Databases: ['MySQL', 'SQL Server', 'PostgreSQL', 'Amazon RDS', 'MongoDB', 'Firebase', 'Redis'],
  'DevOps & Cloud': ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitLab CI', 'SonarQube'],
  Testing: ['JUnit', 'Jest', 'Karma', 'Jasmine', 'Selenium', 'Postman', 'TDD'],
  Practices: ['Microservices', 'REST / OpenAPI', 'Micro-frontends', 'System design', 'Design patterns', 'Agile / Scrum'],
}

const gh = (repo) => `https://github.com/AjitSingh-Gi1/${repo}`

export const projects = [
  {
    name: 'Go Travel France',
    description:
      'Cross-platform travel app published on Expo. Won the Best Presenter Award at the University of Windsor’s 10th CS Demo Day.',
    stack: ['React Native', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    code: gh('Go_France_Reactnative'),
  },
  {
    name: 'Shell+',
    description:
      'A Unix shell written from scratch in C: 14 commands, piping, redirection, conditional and sequential execution, and background/foreground job control.',
    stack: ['C', 'Unix/Linux', 'Systems programming'],
    code: gh('MiniBash'),
  },
  {
    name: 'FitSave',
    description:
      'Compares gym membership prices crawled from 3 websites in about 20 seconds, with inverted indexing and ranking that improved performance by 30%.',
    stack: ['Java', 'Spring Boot', 'Selenium', 'JSoup', 'React Native'],
    code: gh('Fit_Finder_App'),
  },
]

export const languages = ['English', 'French', 'Punjabi', 'Hindi']
