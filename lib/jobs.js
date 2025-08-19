
// Mock job data with images
const jobs = [
  {
    id: '1',
    title: 'Frontend Developer',
    location: 'San Francisco, CA',
    description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces using React and modern web technologies.',
    fullDescription: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces using React and modern web technologies. The ideal candidate should have experience with JavaScript, React, HTML5, CSS3, and modern build tools. You will work closely with our design team to implement pixel-perfect designs and ensure great user experiences across all devices.',
    company: 'Tech Corp',
    salary: '$80,000 - $120,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '2',
    title: 'Backend Engineer',
    location: 'New York, NY',
    description: 'Join our backend team to build scalable APIs and microservices. Experience with Node.js and databases required.',
    fullDescription: 'Join our backend team to build scalable APIs and microservices. Experience with Node.js and databases required. You will be working on high-traffic applications, designing and implementing RESTful APIs, and ensuring system reliability and performance. Knowledge of cloud platforms, containerization, and CI/CD pipelines is a plus.',
    company: 'StartupXYZ',
    salary: '$90,000 - $140,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1518773553398-650c184e0bb3?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '3',
    title: 'Full Stack Developer',
    location: 'Austin, TX',
    description: 'Looking for a versatile developer comfortable with both frontend and backend development.',
    fullDescription: 'Looking for a versatile developer comfortable with both frontend and backend development. You will work on various projects using modern web technologies including React, Node.js, and cloud services. The role involves building complete web applications from conception to deployment.',
    company: 'Innovation Labs',
    salary: '$85,000 - $130,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '4',
    title: 'UI/UX Designer',
    location: 'Seattle, WA',
    description: 'Creative designer needed to craft beautiful and intuitive user experiences.',
    fullDescription: 'Creative designer needed to craft beautiful and intuitive user experiences. You will be responsible for user research, wireframing, prototyping, and creating high-fidelity designs. Experience with Figma, Adobe Creative Suite, and understanding of frontend development is preferred.',
    company: 'Design Studio',
    salary: '$70,000 - $110,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    location: 'Remote',
    description: 'Manage and optimize our cloud infrastructure and deployment pipelines.',
    fullDescription: 'Manage and optimize our cloud infrastructure and deployment pipelines. You will work with AWS/Azure, Kubernetes, Docker, and various CI/CD tools. The role involves ensuring system reliability, security, and scalability while automating deployment processes.',
    company: 'CloudTech',
    salary: '$95,000 - $150,000',
    type: 'Remote',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '6',
    title: 'Mobile App Developer',
    location: 'Los Angeles, CA',
    description: 'Build native and cross-platform mobile applications for iOS and Android.',
    fullDescription: 'Build native and cross-platform mobile applications for iOS and Android. Experience with React Native, Flutter, or native development required. You will work on user-facing mobile apps with millions of users.',
    company: 'Mobile First',
    salary: '$75,000 - $125,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '7',
    title: 'Data Scientist',
    location: 'Boston, MA',
    description: 'Analyze large datasets and build machine learning models to drive business insights.',
    fullDescription: 'Analyze large datasets and build machine learning models to drive business insights. Experience with Python, R, SQL, and ML frameworks required. You will work on predictive analytics and data visualization.',
    company: 'DataCorp',
    salary: '$100,000 - $160,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '8',
    title: 'Product Manager',
    location: 'Chicago, IL',
    description: 'Lead product strategy and work with cross-functional teams to deliver amazing products.',
    fullDescription: 'Lead product strategy and work with cross-functional teams to deliver amazing products. You will be responsible for product roadmap, user research, and working closely with engineering and design teams.',
    company: 'ProductHub',
    salary: '$110,000 - $170,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop&crop=center'
  }
];

export function getJobById(id) {
  return jobs.find(job => job.id === id);
}

export function getFilteredJobs(titleFilter = '', locationFilter = '', typeFilter = '', salaryFilter = '') {
  return jobs.filter(job => {
    const matchesTitle = !titleFilter || job.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = !typeFilter || job.type.toLowerCase() === typeFilter.toLowerCase();
    const matchesSalary = !salaryFilter || checkSalaryRange(job.salary, salaryFilter);
    return matchesTitle && matchesLocation && matchesType && matchesSalary;
  });
}

function checkSalaryRange(jobSalary, filterSalary) {
  if (!filterSalary) return true;
  
  const jobSalaryNum = parseInt(jobSalary.replace(/[^0-9]/g, ''));
  const filterSalaryNum = parseInt(filterSalary);
  
  return jobSalaryNum >= filterSalaryNum;
}

export function getAllJobs() {
  return jobs;
}

export function getJobTypes() {
  return [...new Set(jobs.map(job => job.type))];
}
