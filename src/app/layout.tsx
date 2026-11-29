import type { Metadata } from 'next';
import { Providers } from './providers';
import { Header, Footer } from '@/components';
import './globals.css';
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = { ...(siteUrl ? {metadataBase:new URL(siteUrl)} : {}), title: { default: 'Crea Hosting | UK Web Hosting, Cloud Servers & Domains', template: '%s | Crea Hosting' }, description:'Explore web hosting, cloud servers, domain names and Microsoft 365 with Crea Hosting, a UK hosting company.', openGraph:{type:'website',locale:'en_GB',siteName:'Crea Hosting'}, twitter:{card:'summary'} };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en-GB" suppressHydrationWarning><body><Providers><Header/>{children}<Footer/></Providers></body></html> }
