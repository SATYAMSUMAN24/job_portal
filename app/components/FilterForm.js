
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useTransition } from 'react';

export default function FilterForm({ initialTitle = '', initialLocation = '' }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  
  const [title, setTitle] = useState(initialTitle);
  const [location, setLocation] = useState(initialLocation);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    startTransition(() => {
      const params = new URLSearchParams(searchParams);
      
      if (title) {
        params.set('title', title);
      } else {
        params.delete('title');
      }
      
      if (location) {
        params.set('location', location);
      } else {
        params.delete('location');
      }
      
      router.push(`/?${params.toString()}`);
    });
  };

  const handleReset = () => {
    setTitle('');
    setLocation('');
    startTransition(() => {
      router.push('/');
    });
  };

  return (
    <div className="filters">
      <form onSubmit={handleSubmit}>
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search by job title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="filter-input"
          />
          <input
            type="text"
            placeholder="Search by location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="filter-input"
          />
          <button type="submit" className="btn" disabled={isPending}>
            {isPending ? 'Filtering...' : 'Filter Jobs'}
          </button>
          <button type="button" onClick={handleReset} className="btn" disabled={isPending}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
