
// Mock job data
const jobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    location: 'San Francisco, CA',
    description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces using React and modern web technologies.',
    fullDescription: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces using React and modern web technologies. The ideal candidate should have experience with JavaScript, React, HTML5, CSS3, and modern build tools. You will work closely with our design team to implement pixel-perfect designs and ensure great user experiences across all devices.',
    company: 'Tech Corp',
    salary: '$80,000 - $120,000',
    type: 'Full-time'
  },
  {
    id: '2',
    title: 'Backend Engineer',
    location: 'New York, NY',
    description: 'Join our backend team to build scalable APIs and microservices. Experience with Node.js and databases required.',
    fullDescription: 'Join our backend team to build scalable APIs and microservices. Experience with Node.js and databases required. You will be working on high-traffic applications, designing and implementing RESTful APIs, and ensuring system reliability and performance. Knowledge of cloud platforms, containerization, and CI/CD pipelines is a plus.',
    company: 'StartupXYZ',
    salary: '$90,000 - $140,000',
    type: 'Full-time'
  },
  {
    id: '3',
    title: 'Full Stack Developer',
    location: 'Austin, TX',
    description: 'Looking for a versatile developer comfortable with both frontend and backend development.',
    fullDescription: 'Looking for a versatile developer comfortable with both frontend and backend development. You will work on various projects using modern web technologies including React, Node.js, and cloud services. The role involves building complete web applications from conception to deployment.',
    company: 'Innovation Labs',
    salary: '$85,000 - $130,000',
    type: 'Full-time'
  },
  {
    id: '4',
    title: 'UI/UX Designer',
    location: 'Seattle, WA',
    description: 'Creative designer needed to craft beautiful and intuitive user experiences.',
    fullDescription: 'Creative designer needed to craft beautiful and intuitive user experiences. You will be responsible for user research, wireframing, prototyping, and creating high-fidelity designs. Experience with Figma, Adobe Creative Suite, and understanding of frontend development is preferred.',
    company: 'Design Studio',
    salary: '$70,000 - $110,000',
    type: 'Full-time'
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    location: 'Remote',
    description: 'Manage and optimize our cloud infrastructure and deployment pipelines.',
    fullDescription: 'Manage and optimize our cloud infrastructure and deployment pipelines. You will work with AWS/Azure, Kubernetes, Docker, and various CI/CD tools. The role involves ensuring system reliability, security, and scalability while automating deployment processes.',
    company: 'CloudTech',
    salary: '$95,000 - $150,000',
    type: 'Remote'
  }
];

export function getJobById(id) {
  return jobs.find(job => job.id === id);
}

export function getFilteredJobs(title = '', location = '') {
  return jobs.filter(job => {
    const matchesTitle = title === '' || job.title.toLowerCase().includes(title.toLowerCase());
    const matchesLocation = location === '' || job.location.toLowerCase().includes(location.toLowerCase());
    return matchesTitle && matchesLocation;
  });
}

export function getAllJobs() {
  return jobs;
}

export function getJobById(id) {
  return jobs.find(job => job.id === id);
}

export function getFilteredJobs(titleFilter = '', locationFilter = '') {
  return jobs.filter(job => {
    const matchesTitle = !titleFilter || job.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    return matchesTitle && matchesLocation;
  });
}
