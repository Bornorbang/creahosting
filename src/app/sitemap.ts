import type { MetadataRoute } from 'next';
import { services } from '@/services';
import { catalog } from '@/catalog';
export default function sitemap():MetadataRoute.Sitemap { const site=process.env.NEXT_PUBLIC_SITE_URL; if(!site)return []; const base=site.replace(/\/$/,''); return ['', '/hosting','/about','/reach-out',...Object.keys(services).map(x=>'/'+x),...Object.keys(catalog).map(x=>'/'+x)].map(path=>({url:base+path})); }
