
'use client';

export default function ShareButton({ job }) {
  const handleShare = () => {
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
  };

  return (
    <button className="btn secondary share-btn" onClick={handleShare}>
      📤 Share Job
    </button>
  );
}
