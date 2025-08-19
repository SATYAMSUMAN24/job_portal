
import { getJobById } from '../../../lib/jobs';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function JobDetail({ params }) {
  const resolvedParams = await params;
  const job = getJobById(resolvedParams.id);
  
  if (!job) {
    notFound();
  }

  return (
    <div className="container">
      <Link href="/" className="btn" style={{ marginBottom: '20px', display: 'inline-block' }}>
        ← Back to Jobs
      </Link>
      
      <div className="job-detail">
        <h1>{job.title}</h1>
        <p className="location">{job.location}</p>
        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Salary:</strong> {job.salary}</p>
        <p><strong>Type:</strong> {job.type}</p>
        
        <div className="description">
          <h3>Job Description</h3>
          <p>{job.fullDescription}</p>
        </div>
        
        <Link href={`/job/${resolvedParams.id}/apply`} className="btn">
          Apply for this Job
        </Link>
      </div>
    </div>
  );
}
