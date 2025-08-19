
'use client';

import { useState, useEffect, useCallback } from 'react';
import JobCard from './JobCard';

export default function InfiniteJobList({ initialJobs, filters, sortBy, viewMode }) {
  const [jobs, setJobs] = useState(initialJobs.jobs || []);
  const [page, setPage] = useState(2);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(initialJobs.hasMore || false);

  // Reset when filters change
  useEffect(() => {
    setJobs(initialJobs.jobs || []);
    setPage(2);
    setHasMore(initialJobs.hasMore || false);
  }, [JSON.stringify(filters), sortBy, initialJobs]);

  const loadMoreJobs = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const params = new URLSearchParams({
        ...filters,
        sortBy,
        page: page.toString()
      });

      const response = await fetch(`/api/jobs?${params.toString()}`);
      const data = await response.json();

      if (data.jobs && data.jobs.length > 0) {
        setJobs(prev => [...prev, ...data.jobs]);
        setPage(prev => prev + 1);
        setHasMore(data.hasMore);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error loading more jobs:', error);
    } finally {
      setLoading(false);
    }
  }, [filters, sortBy, page, loading, hasMore]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 1000
      ) {
        loadMoreJobs();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMoreJobs]);

  return (
    <>
      <div className={`jobs-list ${viewMode}`}>
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
      
      {loading && (
        <div className="loading-indicator">
          <div className="loading-spinner"></div>
          <p>Loading more jobs...</p>
        </div>
      )}
      
      {!hasMore && jobs.length > 0 && (
        <div className="end-message">
          <p>🎉 You've seen all available jobs!</p>
        </div>
      )}
    </>
  );
}
