
import { getFilteredJobs } from '../lib/jobs';
import JobCard from './components/JobCard';
import FilterForm from './components/FilterForm';

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const { 
    title = '', 
    location = '', 
    type = '', 
    salary = '',
    sortBy = 'title',
    viewMode = 'grid'
  } = params || {};
  
  let jobs = getFilteredJobs(title, location, type, salary);
  
  // Sort jobs
  jobs.sort((a, b) => {
    switch (sortBy) {
      case 'location':
        return a.location.localeCompare(b.location);
      case 'company':
        return a.company.localeCompare(b.company);
      case 'salary':
        const aSalary = parseInt(a.salary.replace(/[^0-9]/g, ''));
        const bSalary = parseInt(b.salary.replace(/[^0-9]/g, ''));
        return bSalary - aSalary; // Descending order
      default:
        return a.title.localeCompare(b.title);
    }
  });

  return (
    <div className="container">
      <header className="header">
        <h1>🚀 Job Board</h1>
        <p className="subtitle">Find your dream job today</p>
      </header>
      
      <FilterForm 
        initialTitle={title} 
        initialLocation={location}
        initialType={type}
        initialSalary={salary}
      />
      
      <div className="jobs-section">
        <div className="jobs-header">
          <h2>
            {jobs.length > 0 ? `Found ${jobs.length} job${jobs.length !== 1 ? 's' : ''}` : 'No jobs found'}
          </h2>
        </div>
        
        <div className={`jobs-list ${viewMode}`}>
          {jobs.length > 0 ? (
            jobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <div className="no-results">
              <div className="no-results-icon">😕</div>
              <h3>No jobs found</h3>
              <p>Try adjusting your search criteria or browse all available positions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
