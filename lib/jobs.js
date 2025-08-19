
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
  },
  // Additional jobs for infinite scroll
  {
    id: '9',
    title: 'Software Architect',
    location: 'Denver, CO',
    description: 'Design and oversee large-scale software systems and architectures.',
    fullDescription: 'Design and oversee large-scale software systems and architectures. Lead technical decisions and mentor development teams in building scalable, maintainable software solutions.',
    company: 'ArchTech Solutions',
    salary: '$130,000 - $180,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '10',
    title: 'Machine Learning Engineer',
    location: 'San Diego, CA',
    description: 'Develop and deploy machine learning models in production environments.',
    fullDescription: 'Develop and deploy machine learning models in production environments. Work with large datasets and implement ML pipelines for real-world applications.',
    company: 'AI Innovations',
    salary: '$120,000 - $170,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '11',
    title: 'Cybersecurity Specialist',
    location: 'Washington, DC',
    description: 'Protect organizational data and systems from cyber threats.',
    fullDescription: 'Protect organizational data and systems from cyber threats. Implement security measures, conduct vulnerability assessments, and respond to security incidents.',
    company: 'SecureNet',
    salary: '$95,000 - $145,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '12',
    title: 'Cloud Solutions Architect',
    location: 'Portland, OR',
    description: 'Design and implement cloud-based solutions for enterprise clients.',
    fullDescription: 'Design and implement cloud-based solutions for enterprise clients. Work with AWS, Azure, and GCP to create scalable, secure cloud infrastructures.',
    company: 'CloudMasters',
    salary: '$115,000 - $165,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '13',
    title: 'Quality Assurance Engineer',
    location: 'Phoenix, AZ',
    description: 'Ensure software quality through comprehensive testing strategies.',
    fullDescription: 'Ensure software quality through comprehensive testing strategies. Develop automated test suites and work closely with development teams to maintain high quality standards.',
    company: 'QualityFirst',
    salary: '$70,000 - $110,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '14',
    title: 'Database Administrator',
    location: 'Atlanta, GA',
    description: 'Manage and optimize database systems for high-performance applications.',
    fullDescription: 'Manage and optimize database systems for high-performance applications. Ensure data integrity, backup strategies, and performance tuning for enterprise databases.',
    company: 'DataSafe Inc',
    salary: '$80,000 - $125,000',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop&crop=center'
  },
  {
    id: '15',
    title: 'Technical Writer',
    location: 'Remote',
    description: 'Create clear, comprehensive technical documentation for software products.',
    fullDescription: 'Create clear, comprehensive technical documentation for software products. Work with engineering teams to document APIs, user guides, and technical specifications.',
    company: 'DocuTech',
    salary: '$60,000 - $90,000',
    type: 'Remote',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop&crop=center'
  }
];

export function getJobById(id) {
  return jobs.find(job => job.id === id);
}

export function getFilteredJobs(titleFilter = '', locationFilter = '', typeFilter = '', salaryFilter = '', page = 1, limit = 8) {
  const filteredJobs = jobs.filter(job => {
    const matchesTitle = !titleFilter || job.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = !typeFilter || job.type.toLowerCase() === typeFilter.toLowerCase();
    const matchesSalary = !salaryFilter || checkSalaryRange(job.salary, salaryFilter);
    return matchesTitle && matchesLocation && matchesType && matchesSalary;
  });

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  
  return {
    jobs: filteredJobs.slice(startIndex, endIndex),
    hasMore: endIndex < filteredJobs.length,
    total: filteredJobs.length
  };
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
