
import { getFilteredJobs } from '../../../lib/jobs';
import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  
  const title = searchParams.get('title') || '';
  const location = searchParams.get('location') || '';
  const type = searchParams.get('type') || '';
  const salary = searchParams.get('salary') || '';
  const sortBy = searchParams.get('sortBy') || 'title';
  const page = parseInt(searchParams.get('page')) || 1;
  const limit = 8;

  let result = getFilteredJobs(title, location, type, salary, page, limit);
  
  // Sort jobs
  result.jobs.sort((a, b) => {
    switch (sortBy) {
      case 'location':
        return a.location.localeCompare(b.location);
      case 'company':
        return a.company.localeCompare(b.company);
      case 'salary':
        const aSalary = parseInt(a.salary.replace(/[^0-9]/g, ''));
        const bSalary = parseInt(b.salary.replace(/[^0-9]/g, ''));
        return bSalary - aSalary;
      default:
        return a.title.localeCompare(b.title);
    }
  });

  return NextResponse.json(result);
}
