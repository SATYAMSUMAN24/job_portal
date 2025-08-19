
import { getFilteredJobs } from '../lib/jobs';
import InfiniteJobList from './components/InfiniteJobList';
import FilterForm from './components/FilterForm';
import ScrollProgress from './components/ScrollProgress';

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
  
  const filters = { title, location, type, salary };
  const initialJobs = getFilteredJobs(title, location, type, salary, 1, 8);
  
  // Sort initial jobs
  initialJobs.jobs.sort((a, b) => {
    switch (sortBy) {
      case 'location':
        return a.location.localeCompare(b.location);
      case 'company':
        return a.company.localeCompare(b.company);
      case 'salary':
        const aSalary = parseInt(a.salary.replace(/[^0-9]/g, ''));
        const bSalary = parseInt(b.salary.replace(/[^0-9]/g, ''));
        return bSalary - aSalary;
      default:
        return a.title.localeCompare(b.title);
    }
  });

  return (
    <>
      <ScrollProgress />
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
            {initialJobs.total > 0 ? `Found ${initialJobs.total} job${initialJobs.total !== 1 ? 's' : ''}` : 'No jobs found'}
          </h2>
        </div>
        
        {initialJobs.jobs.length > 0 ? (
          <InfiniteJobList 
            initialJobs={initialJobs}
            filters={filters}
            sortBy={sortBy}
            viewMode={viewMode}
          />
        ) : (
          <div className="no-results">
            <div className="no-results-icon">😕</div>
            <h3>No jobs found</h3>
            <p>Try adjusting your search criteria or browse all available positions.</p>
          </div>
        )}
      </div>
    </div>
    </>
  );
}
