export const profile = {
  name: 'Bondada Akash',
  location: 'Hyderabad, India',
  phone: '+91 7075816998',
  email: 'akashbondada4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bondadaakash/?isSelfProfile=true',
  github: 'https://github.com/akashbondada1234'
};

export const skills = [
  { title: 'Development', items: ['Java', 'Python', 'JavaScript', 'Core Java', 'OOP', 'Data Structures'] },
  { title: 'Backend & APIs', items: ['Spring Boot', 'Spring MVC', 'FastAPI', 'Django', 'Hibernate', 'JPA', 'JDBC', 'REST APIs', 'JSON', 'Postman'] },
  { title: 'Python Full Stack', items: ['FastAPI', 'Jinja2', 'SQLAlchemy', 'Alembic', 'Pydantic', 'SQLite', 'Argon2', 'pytest'] },
  { title: 'Data', items: ['MySQL', 'SQLite', 'Oracle 19C', 'SQL Server', 'PL/SQL', 'RDBMS Design', 'Normalization', 'Joins', 'Indexing', 'Transactions'] },
  { title: 'Systems & Tools', items: ['Linux / Unix', 'Bash', 'Git', 'GitHub', 'Maven', 'Jenkins', 'Eclipse', 'VS Code', 'MySQL Workbench'] },
  { title: 'API & Support Exposure', items: ['Apigee Edge/X', 'OAuth 2.0', 'JWT', 'API Keys', 'Quota', 'Spike Arrest', 'Splunk', 'AppDynamics', 'Autosys', 'ITIL'] },
  { title: 'Frontend', items: ['React', 'HTML5', 'CSS3', 'JavaScript ES6 basics', 'Thymeleaf', 'Bootstrap'] }
];

export const projects = [
  { group: 'Python Full Stack · Academic Project', title: 'RentIt - Full-Stack Product Rental Marketplace', tech: ['Python', 'FastAPI', 'Jinja2', 'SQLAlchemy', 'Alembic', 'SQLite', 'HTML5', 'CSS3', 'JavaScript', 'Argon2', 'pytest'], text: 'A full-stack, server-rendered rental marketplace with Owner, Renter and Admin workflows. The project includes secure authentication, protected role-based workspaces, listing moderation and a complete booking lifecycle.', details: ['Built FastAPI routes, Jinja2 templates, SQLAlchemy ORM and five Alembic migrations for a server-rendered marketplace.', 'Implemented Argon2 password hashing, signed session cookies, CSRF-protected forms and server-side role and ownership checks.', 'Engineered exclusive end-date booking logic, server-side duration and total calculation, and Pending → Approved → Handed Over → Returned lifecycle enforcement with rejection.', 'Added approval-time overlap re-checks inside a database transaction, handover and return guards, validated image uploads and availability controls.', 'Created Owner and Admin workspaces for booking decisions, user activation, listing moderation and report review.', 'Added a local keyword-based Help Assistant, responsive light/dark theming and 39 pytest tests covering overlap prevention, ownership, CSRF, uploads and the rental lifecycle.'] },
  { group: 'Python Full Stack · Academic Project', title: 'Student Portal Application', tech: ['Python', 'FastAPI', 'Jinja2', 'SQLAlchemy', 'SQLite', 'Argon2'], text: 'A secure server-rendered student portal with registration, login, protected dashboards and role-based administration using FastAPI, Jinja2, SQLAlchemy and SQLite.', details: ['Built student registration, login, protected dashboard and logout workflows with FastAPI, Jinja2 and SQLAlchemy.', 'Validated email format and password length on the backend and blocked duplicate email registrations.', 'Secured credentials with Argon2 hashing through pwdlib and Starlette SessionMiddleware, storing only the user ID in the session.', 'Enforced student and administrator authorization, with unauthorized access returning HTTP 403.', 'Tested registration, duplicate handling, password verification, valid and invalid logins, admin restrictions and session clearing.'] },
  { group: 'Python Full Stack · Personal Project', title: 'Personal Portfolio Web Application', tech: ['Python', 'FastAPI', 'Jinja2', 'HTML5', 'CSS3'], text: 'A server-side rendered portfolio built with FastAPI and Jinja2, using reusable template layouts, Python data structures and a responsive interface.', details: ['Developed reusable layouts with Jinja2 template inheritance and dynamic content from Python data structures.', 'Designed responsive pages with CSS Grid, Flexbox and animations.', 'Implemented light and dark mode through HTTP POST theme switching and cookie-based preference persistence.'] },
  { group: 'Java Full Stack', title: 'Student Management System', tech: ['Java', 'Spring Boot', 'Spring MVC', 'MySQL', 'Thymeleaf', 'JPA', 'Hibernate'], text: 'A full-stack application for managing student records, course enrolments and academic results. Built CRUD flows, server-rendered pages, validation and REST endpoints with transactional data handling.' },
  { group: 'Python & Computer Vision', title: 'Hand Gesture Recognition with Voice Commands', tech: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe', 'SpeechRecognition'], text: 'A touchless human-computer interaction project combining gesture classification, hand landmark processing and speech recognition for hands-free device control. The resume records 95% gesture classification accuracy.' },
  { group: 'Database Design', title: 'Instagram Clone - Relational Database', tech: ['MySQL', 'SQL', 'MySQL Workbench'], text: 'Designed a normalized relational schema for users, posts, likes, comments, followers and hashtags, with foreign keys, indexes and analytical queries for feeds and engagement data.' },
  { group: 'Production Support Exposure', title: 'Application Log Monitor', tech: ['Bash', 'Unix/Linux', 'Shell Scripting'], text: 'A simulated L1 monitoring workflow that scans logs for errors, checks disk space and process health, rotates logs, and validates alert conditions for troubleshooting practice.' },
  { group: 'API & Apigee', title: 'Weather Data Integration API', tech: ['Apigee X', 'OpenWeatherMap', 'Swagger', 'Postman', 'Jenkins'], text: 'Exposed a third-party weather integration through an Apigee proxy with security, quota, caching, validation and repeatable CI/CD deployment practice.' },
  { group: 'API & Apigee', title: 'Online Bookstore API Gateway', tech: ['Apigee X', 'OAuth 2.0', 'Swagger', 'Postman', 'Jenkins'], text: 'A governed gateway concept routing Books, Users and Orders services through shared policy layers, consumer access controls and fault handling.' },
  { group: 'API & Apigee', title: 'Movie Info API Management System', tech: ['Apigee X', 'OMDb API', 'OAuth 2.0', 'Swagger', 'Postman'], text: 'Integrated the OMDb API through an Apigee gateway, centralizing authentication, response transformation and structured error handling.' }
];

export const resumeUrl = '/Akash_Bondada_Resume.pdf';

export function viewResume() {
  window.open(resumeUrl, '_blank', 'noopener,noreferrer');
}

export function downloadResume() {
  const link = document.createElement('a');
  link.href = resumeUrl;
  link.download = 'Akash_Bondada_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function getAssistantReply(question) {
  const q = question.toLowerCase();
  if (q.includes('contact') || q.includes('email') || q.includes('phone')) return `You can contact Akash at ${profile.email} or ${profile.phone}. He is based in ${profile.location}.`;
  if (q.includes('github')) return `Akash's GitHub profile is available at ${profile.github}.`;
  if (q.includes('linkedin')) return `Akash's LinkedIn profile is available at ${profile.linkedin}.`;
  if (q.includes('education') || q.includes('degree') || q.includes('mca') || q.includes('bsc')) return 'Akash completed his B.Sc. in Computer Science at Aditya Degree College, Andhra University, Visakhapatnam (2019–2022, CGPA 6.16/10), followed by an MCA at Dr. Lankapalli Bullayya PG College, Andhra University, Visakhapatnam (2022–2024, CGPA 7.02/10).';
  if (q.includes('production') || q.includes('support') || q.includes('linux')) return 'Akash completed mentored Production/Application Support training in Bangalore from November 2025 to February 2026, covering Unix/Linux, SQL troubleshooting, monitoring, Splunk, AppDynamics, Autosys and ITIL.';
  if (q.includes('apigee') || q.includes('api management') || q.includes('api')) return 'Akash completed mentored Apigee/API Management training in Bangalore from March 2026 to June 2026, covering Apigee Edge/X, REST APIs, OAuth 2.0, JWT, API keys, quota, Spike Arrest, testing and lifecycle concepts.';
  if (q.includes('python')) return 'Akash is currently pursuing Python Full Stack training at Innomatics Research Labs in Hyderabad, started in July 2026.';
  if (q.includes('java') || q.includes('spring') || q.includes('skill')) return 'Akash’s core development direction includes Java, Spring Boot, Spring MVC, Hibernate/JPA, REST APIs, MySQL, SQL, HTML, CSS, JavaScript and Python.';
  if (q.includes('project')) return 'Featured projects include Student Management System, Hand Gesture Recognition with Voice Commands, Instagram Clone Database, Application Log Monitor, Weather Data Integration API, Online Bookstore API Gateway and Movie Info API Management System.';
  return 'I can answer questions about Akash’s skills, projects, education, training timeline, Apigee exposure, Production Support exposure and contact links.';
}
