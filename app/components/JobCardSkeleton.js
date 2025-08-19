
export default function JobCardSkeleton() {
  return (
    <div className="job-card skeleton">
      <div className="job-card-image skeleton-image">
        <div className="skeleton-content"></div>
      </div>
      <div className="job-card-content">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-company"></div>
        <div className="skeleton-line skeleton-location"></div>
        <div className="skeleton-line skeleton-salary"></div>
        <div className="skeleton-text"></div>
        <div className="skeleton-button"></div>
      </div>
    </div>
  );
}
