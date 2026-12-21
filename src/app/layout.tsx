import type { ReactNode } from 'react';
export const metadata = { title: 'CAT (khung)' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (<html lang="vi"><body style={{ fontFamily: 'sans-serif', maxWidth: 640, margin: '2rem auto' }}>{children}</body></html>);
}
