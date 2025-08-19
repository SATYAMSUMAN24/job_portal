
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
      <Link href="/" className="back-link">
        ← Back to Jobs
      </Link>
      
      <div className="job-detail">
        <div className="job-header">
          <div className="job-image-large">
            <img 
              src={job.image} 
              alt={`${job.title} at ${job.company}`}
            />
          </div>
          
          <div className="job-header-content">
            <div className="job-meta">
              <span className="job-type-badge">{job.type}</span>
              <span className="job-id">Job ID: {job.id}</span>
            </div>
            
            <h1>{job.title}</h1>
            <h2 className="company-name">{job.company}</h2>
            
            <div className="job-details-grid">
              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <span className="detail-label">Location:</span>
                <span className="detail-value">{job.location}</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-icon">💰</span>
                <span className="detail-label">Salary:</span>
                <span className="detail-value">{job.salary}</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-icon">⏰</span>
                <span className="detail-label">Type:</span>
                <span className="detail-value">{job.type}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="job-description">
          <h3>📋 Job Description</h3>
          <p>{job.fullDescription}</p>
          
          <div className="job-benefits">
            <h4>✨ What We Offer:</h4>
            <ul>
              <li>Competitive salary and benefits</li>
              <li>Flexible working hours</li>
              <li>Professional development opportunities</li>
              <li>Health and wellness programs</li>
              <li>Remote work options</li>
            </ul>
          </div>
        </div>

        <div className="job-actions">
          <Link href={`/job/${job.id}/apply`} className="btn apply-btn">
            🚀 Apply Now
          </Link>
          <button className="btn secondary share-btn" onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: `${job.title} at ${job.company}`,
                text: job.description,
                url: window.location.href
              });
            } else {
              navigator.clipboard.writeText(window.location.href);
              alert('Job link copied to clipboard!');
            }
          }}>
            📤 Share Job
          </button>
        </div>
      </div>
    </div>
  );
}
