import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({
        success: false,
        message: 'Please enter a valid email address.'
      }), { status: 400 });
    }

    // For now, log to console (in production, store in database)
    console.log(`[WAITLIST] New signup: ${email}`);

    return new Response(JSON.stringify({
      success: true,
      message: "You're on the list!"
    }), { status: 201 });

  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      message: 'Something went wrong. Please try again.'
    }), { status: 500 });
  }
};