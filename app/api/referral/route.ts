import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const refCode = searchParams.get('ref');
  
  const response = NextResponse.redirect(new URL('/', req.url));
  
  if (refCode) {
    // بیمار را با کد معرف پزشک شناسایی می‌کنیم
    response.cookies.set('doctor_ref', refCode, { maxAge: 60 * 60 * 24 * 30 });
  }
  return response;
}
