
import { getJobById } from '../../../../lib/jobs';
import { notFound } from 'next/navigation';
import ApplicationForm from './ApplicationForm';
import Link from 'next/link';

export default async function JobApplication({ params }) {
  const job = getJobById(params.id);
  
  if (!job) {
    notFound();
  }

  return (
    <div className="container">
      <Link href={`/job/${params.id}`} className="btn" style={{ marginBottom: '20px', display: 'inline-block' }}>
        ← Back to Job Details
      </Link>
      
      <div className="job-detail">
        <h1>Apply for {job.title}</h1>
        <p className="location">{job.company} - {job.location}</p>
        
        <ApplicationForm jobId={params.id} jobTitle={job.title} />
      </div>
    </div>
  );
}
