import type { Metadata, Viewport } from 'next';
import './style.css';
export const metadata: Metadata = { title: 'Studytoon — 이야기가 남는 곳', description: '귤웨이브: 우리 회사의 사정. 세 사람의 창업, 투자, 그리고 선택.', manifest: '/manifest.webmanifest', appleWebApp: { capable: true, title: 'Studytoon', statusBarStyle: 'default' } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f8f6f2' };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="ko"><body>{children}</body></html> }
