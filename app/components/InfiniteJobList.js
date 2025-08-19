
'use client';

import { useState, useEffect, useCallback } from 'react';
import JobCard from './JobCard';
import JobCardSkeleton from './JobCardSkeleton';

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

  // Smooth scroll infinite loading
  useEffect(() => {
    let timeoutId;
    
    const handleScroll = () => {
      // Clear previous timeout
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      // Debounce scroll events for better performance
      timeoutId = setTimeout(() => {
        const scrollHeight = document.documentElement.scrollHeight;
        const scrollTop = document.documentElement.scrollTop;
        const clientHeight = window.innerHeight;
        
        // Trigger loading when user is 800px from bottom for smoother experience
        if (scrollTop + clientHeight >= scrollHeight - 800) {
          loadMoreJobs();
        }
      }, 100);
    };

    // Add smooth scroll behavior to html
    document.documentElement.style.scrollBehavior = 'smooth';
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      // Reset scroll behavior
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, [loadMoreJobs]);

  return (
    <>
      <div className={`jobs-list ${viewMode}`}>
        {jobs.map((job, index) => (
          <div 
            key={job.id} 
            className="job-card-wrapper"
            style={{
              animationDelay: `${(index % 8) * 0.1}s`
            }}
          >
            <JobCard job={job} />
          </div>
        ))}
      </div>
      
      {loading && (
        <div className={`jobs-list ${viewMode}`}>
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={`skeleton-${index}`} className="job-card-wrapper">
              <JobCardSkeleton />
            </div>
          ))}
        </div>
      )}
      
      {!hasMore && jobs.length > 0 && (
        <div className="end-message">
          <p>🎉 You've seen all available jobs!</p>
          <button 
            className="btn secondary"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            ⬆️ Back to Top
          </button>
        </div>
      )}
    </>
  );
}
