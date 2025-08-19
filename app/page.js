
import { getFilteredJobs } from '../lib/jobs';
import JobCard from './components/JobCard';
import FilterForm from './components/FilterForm';

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const { title = '', location = '' } = params || {};
  const jobs = getFilteredJobs(title, location);

  return (
    <div className="container">
      <h1>Job Board</h1>
      <FilterForm initialTitle={title} initialLocation={location} />
      
      <div className="jobs-list">
        {jobs.length > 0 ? (
          jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <p>No jobs found matching your criteria.</p>
        )}
      </div>
    </div>
  );
}
