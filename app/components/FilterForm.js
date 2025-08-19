
'use client';

import { useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getJobTypes } from '../../lib/jobs';

export default function FilterForm({ initialTitle = '', initialLocation = '', initialType = '', initialSalary = '' }) {
  const [title, setTitle] = useState(initialTitle);
  const [location, setLocation] = useState(initialLocation);
  const [type, setType] = useState(initialType);
  const [salary, setSalary] = useState(initialSalary);
  const [sortBy, setSortBy] = useState('title');
  const [viewMode, setViewMode] = useState('grid');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const jobTypes = getJobTypes();

  const handleSubmit = (e) => {
    e.preventDefault();
    startTransition(() => {
      const params = new URLSearchParams();
      if (title) params.set('title', title);
      if (location) params.set('location', location);
      if (type) params.set('type', type);
      if (salary) params.set('salary', salary);
      if (sortBy !== 'title') params.set('sortBy', sortBy);
      if (viewMode !== 'grid') params.set('viewMode', viewMode);
      
      router.push(`/?${params.toString()}`);
    });
  };

  const handleReset = () => {
    setTitle('');
    setLocation('');
    setType('');
    setSalary('');
    setSortBy('title');
    setViewMode('grid');
    startTransition(() => {
      router.push('/');
    });
  };

  return (
    <div className="filters">
      <form onSubmit={handleSubmit}>
        <div className="filter-group">
          <div className="filter-row">
            <input
              type="text"
              placeholder="🔍 Search by job title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="filter-input"
            />
            <input
              type="text"
              placeholder="📍 Search by location..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="filter-input"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="filter-select"
            >
              <option value="">All Job Types</option>
              {jobTypes.map(jobType => (
                <option key={jobType} value={jobType}>{jobType}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-row">
            <select
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="filter-select"
            >
              <option value="">Any Salary</option>
              <option value="50000">$50,000+</option>
              <option value="75000">$75,000+</option>
              <option value="100000">$100,000+</option>
              <option value="125000">$125,000+</option>
              <option value="150000">$150,000+</option>
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="title">Sort by Title</option>
              <option value="location">Sort by Location</option>
              <option value="company">Sort by Company</option>
              <option value="salary">Sort by Salary</option>
            </select>
            
            <div className="view-toggle">
              <button
                type="button"
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                🔲 Grid
              </button>
              <button
                type="button"
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                📋 List
              </button>
            </div>
          </div>
          
          <div className="filter-actions">
            <button type="submit" className="btn primary" disabled={isPending}>
              {isPending ? '🔄 Filtering...' : '🔍 Filter Jobs'}
            </button>
            <button type="button" onClick={handleReset} className="btn secondary" disabled={isPending}>
              🔄 Reset
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
