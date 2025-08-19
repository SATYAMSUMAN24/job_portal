
import { NextResponse } from 'next/server';
import { getJobById } from '../../../../../lib/jobs';

export async function POST(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    
    // Validate job exists
    const job = getJobById(id);
    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    // Validate required fields
    const { name, email, location, jobId } = body;
    
    if (!name || !email || !location || !jobId) {
      return NextResponse.json(
        { error: 'All fields are required: name, email, location, jobId' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Log the application (in a real app, you'd save to database)
    console.log('New job application received:', {
      jobId: id,
      jobTitle: job.title,
      applicant: {
        name,
        email,
        location
      },
      submittedAt: new Date().toISOString()
    });

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Application submitted successfully',
      applicationId: `app_${Date.now()}`, // Mock application ID
      jobTitle: job.title
    });

  } catch (error) {
    console.error('Error processing application:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
