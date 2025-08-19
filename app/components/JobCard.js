
import Link from 'next/link';

export default function JobCard({ job }) {
  return (
    <div className="job-card">
      <div className="job-card-image">
        <img 
          src={job.image} 
          alt={`${job.title} at ${job.company}`}
          loading="lazy"
        />
        <div className="job-type-badge">{job.type}</div>
      </div>
      <div className="job-card-content">
        <h3>{job.title}</h3>
        <p className="company">{job.company}</p>
        <p className="location"><strong>📍 Location:</strong> {job.location}</p>
        <p className="salary"><strong>💰 Salary:</strong> {job.salary}</p>
        <p className="description">{job.description}</p>
        <Link href={`/job/${job.id}`} className="btn">
          View Details
        </Link>
      </div>
    </div>
  );
}
