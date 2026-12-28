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
  { title: 'Backend & APIs', items: ['Spring Boot', 'Spring MVC', 'Hibernate', 'JPA', 'JDBC', 'REST APIs', 'JSON', 'Postman'] },
  { title: 'Data', items: ['MySQL', 'Oracle 19C', 'SQL Server', 'RDBMS Design', 'Normalization', 'Joins', 'Indexing', 'Transactions'] },
  { title: 'Systems & Tools', items: ['Linux / Unix', 'Bash', 'Git', 'GitHub', 'Maven', 'Jenkins', 'Eclipse', 'VS Code', 'MySQL Workbench'] },
  { title: 'API & Support Exposure', items: ['Apigee Edge/X', 'OAuth 2.0', 'JWT', 'API Keys', 'Quota', 'Spike Arrest', 'Splunk', 'AppDynamics', 'Autosys', 'ITIL'] },
  { title: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript ES6 basics', 'Thymeleaf', 'Bootstrap'] }
];

export const projects = [
  { group: 'Java Full Stack', title: 'Student Management System', tech: ['Java', 'Spring Boot', 'Spring MVC', 'MySQL', 'Thymeleaf', 'JPA', 'Hibernate'], text: 'A full-stack application for managing student records, course enrolments and academic results. Built CRUD flows, server-rendered pages, validation and REST endpoints with transactional data handling.' },
  { group: 'Python & Computer Vision', title: 'Hand Gesture Recognition with Voice Commands', tech: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe', 'SpeechRecognition'], text: 'A touchless human-computer interaction project combining gesture classification, hand landmark processing and speech recognition for hands-free device control. The resume records 95% gesture classification accuracy.' },
  { group: 'Database Design', title: 'Instagram Clone - Relational Database', tech: ['MySQL', 'SQL', 'MySQL Workbench'], text: 'Designed a normalized relational schema for users, posts, likes, comments, followers and hashtags, with foreign keys, indexes and analytical queries for feeds and engagement data.' },
  { group: 'Production Support Exposure', title: 'Application Log Monitor', tech: ['Bash', 'Unix/Linux', 'Shell Scripting'], text: 'A simulated L1 monitoring workflow that scans logs for errors, checks disk space and process health, rotates logs, and validates alert conditions for troubleshooting practice.' },
  { group: 'API & Apigee', title: 'Weather Data Integration API', tech: ['Apigee X', 'OpenWeatherMap', 'Swagger', 'Postman', 'Jenkins'], text: 'Exposed a third-party weather integration through an Apigee proxy with security, quota, caching, validation and repeatable CI/CD deployment practice.' },
  { group: 'API & Apigee', title: 'Online Bookstore API Gateway', tech: ['Apigee X', 'OAuth 2.0', 'Swagger', 'Postman', 'Jenkins'], text: 'A governed gateway concept routing Books, Users and Orders services through shared policy layers, consumer access controls and fault handling.' },
  { group: 'API & Apigee', title: 'Movie Info API Management System', tech: ['Apigee X', 'OMDb API', 'OAuth 2.0', 'Swagger', 'Postman'], text: 'Integrated the OMDb API through an Apigee gateway, centralizing authentication, response transformation and structured error handling.' }
];

export function downloadResume() {
  const resumeWindow = window.open('', '_blank');
  if (!resumeWindow) return;
  const projectMarkup = projects.map(project => `<article><h3>${project.title}</h3><strong>${project.tech.join('  -  ')}</strong><p>${project.text}</p></article>`).join('');
  resumeWindow.document.write(`<!doctype html><html><head><title>Bondada Akash - Resume</title><style>
  *{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#17221f;max-width:900px;margin:20px auto;padding:38px 48px;background:#fff;box-shadow:0 12px 35px #17221f20;line-height:1.5}h1{font-size:30px;margin:0 0 4px}h2{font-size:13px;color:#c86b42;letter-spacing:1.4px;border-bottom:2px solid #1e302a;padding-bottom:7px;margin:26px 0 10px}h3{font-size:15px;margin:10px 0 2px}p{font-size:11px;margin:4px 0;color:#46554d}header p{font-size:11px;color:#56665e}article strong{font-size:10px;color:#b85e39;font-weight:normal}.grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.contact{font-size:11px;color:#53635a}.skills{display:flex;flex-wrap:wrap;gap:6px}.skills span{background:#f3f7f2;border:1px solid #dce6dd;border-radius:4px;padding:6px 8px;font-size:10px;color:#405149}.social{display:flex;gap:10px;margin-top:8px}.social a{color:#b85e39;text-decoration:none;font-weight:bold;margin-right:8px}.social i{display:inline-grid;place-items:center;border:1px solid #b85e39;border-radius:3px;width:18px;height:18px;font-size:9px;font-style:normal;margin-right:4px}@media print{body{padding:20px 25px}h2{break-after:avoid}article{break-inside:avoid}}
  </style></head><body><header><h1>${profile.name}</h1><p><b>Full Stack Developer Candidate</b>  -  Java & Python  -  Spring Boot  -  REST APIs  -  SQL  -  Apigee</p><p class="contact">${profile.email} · ${profile.phone} · ${profile.location}</p><div class="social"><a href="${profile.linkedin}" target="_blank"><i>in</i> LinkedIn</a><a href="${profile.github}" target="_blank"><i>GH</i> GitHub</a></div></header><h2>PROFESSIONAL SUMMARY</h2><p>MCA graduate with Java Full Stack training and hands-on projects using Java, Spring Boot, Spring MVC, Hibernate, MySQL, Thymeleaf and REST APIs. Additional practical exposure to Apigee/API Management, Linux/Unix, SQL, monitoring and troubleshooting. Currently pursuing Python Full Stack training at Innomatics Research Labs, Hyderabad, since July 2026.</p><h2>TRAINING & PRACTICAL EXPOSURE</h2><div class="grid"><div><h3>Full Stack Developer Trainee</h3><p>Codegnan Destination, Hyderabad  -  Nov 2024 - May 2025</p><p>Java Full Stack training with Spring Boot, MVC, Hibernate, MySQL, Thymeleaf, REST APIs, Git and Agile/Scrum project practices.</p></div><div><h3>Apigee / API Management Training</h3><p>Bangalore · March 2026 - June 2026</p><p>Mentored practical training in Apigee Edge/X, REST APIs, OAuth 2.0, JWT, API keys, quota, spike arrest, API testing and API lifecycle concepts.</p></div><div><h3>Production / Application Support Training</h3><p>Bangalore · November 2025 - February 2026</p><p>Mentored practical training in Unix/Linux, SQL troubleshooting, monitoring with Splunk and AppDynamics, Autosys exposure and ITIL processes.</p></div><div><h3>Python Full Stack Training - Ongoing</h3><p>Innomatics Research Labs · Hyderabad · July 2026 - Ongoing</p><p>Currently continuing Full Stack development training with Python.</p></div></div><h2>CORE SKILLS</h2><div class="skills"><span>Java</span><span>Python</span><span>Spring Boot</span><span>Spring MVC</span><span>REST APIs</span><span>MySQL</span><span>SQL</span><span>Hibernate / JPA</span><span>JavaScript</span><span>HTML5 / CSS3</span><span>Git / GitHub</span><span>Linux / Bash</span></div><h2>SELECTED PROJECTS</h2>${projectMarkup}<h2>EDUCATION</h2><p>MCA (Computer Applications) - Dr. Lankapalli Bullayya PG College, Andhra University, Visakhapatnam · 2022-2024 · CGPA 7.02/10</p><p>B.Sc (Computer Science) - Aditya Degree College, Andhra University, Visakhapatnam · 2019-2022 · CGPA 6.16/10</p><h2>CONTACT</h2><p class="contact">${profile.email} · ${profile.linkedin} · ${profile.github}</p></body></html>`);
  resumeWindow.document.close();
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
