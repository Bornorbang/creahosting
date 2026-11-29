import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: 'Unable to submit this request.' }, { status: 403 });
  }
  if (Number(request.headers.get('content-length') || 0) > 16000) {
    return Response.json({ error: 'Your message is too long.' }, { status: 413 });
  }
  let data: Record<string, unknown>;
  try { data = await request.json(); } catch { return Response.json({ error: 'Please check your details.' }, { status: 400 }); }
  if (!data || typeof data !== 'object') return Response.json({ error: 'Please check your details.' }, { status: 400 });
  const field = (key: string) => typeof data[key] === 'string' ? (data[key] as string).trim() : '';
  const name = field('name'), email = field('email'), company = field('company'), subject = field('subject'), message = field('message');
  if (field('website')) return Response.json({ ok: true });
  if (!name || name.length > 100 || !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || company.length > 150 || !subject || subject.length > 200 || !message || message.length > 10000 || /[\r\n]/.test(name + email + subject)) {
    return Response.json({ error: 'Please check the form and try again.' }, { status: 400 });
  }
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (!user || !pass) {
    console.error('Contact email is not configured.');
    return Response.json({ error: 'We could not send your message. Please email support@creahosting.org.' }, { status: 503 });
  }
  try {
    const transport = nodemailer.createTransport({ host: process.env.SMTP_HOST || 's17884.lon1.stableserver.net', port: 465, secure: true, auth: { user, pass }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000 });
    await transport.sendMail({ from: { name: 'Crea Hosting enquiries', address: user }, to: 'support@creahosting.org', replyTo: { name, address: email }, subject: `Website enquiry: ${subject}`, text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'Not provided'}\nSubject: ${subject}\n\n${message}` });
    return Response.json({ ok: true });
  } catch (error) {
    console.error('Contact email delivery failed:', error instanceof Error ? error.message : 'Unknown error');
    return Response.json({ error: 'We could not send your message. Please try again or email support@creahosting.org.' }, { status: 502 });
  }
}
