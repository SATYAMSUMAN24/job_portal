
import Link from 'next/link';

export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><strong>Location:</strong> {job.location}</p>
      <p>{job.description}</p>
      <Link href={`/job/${job.id}`} className="btn">
        View Details
      </Link>
    </div>
  );
}
