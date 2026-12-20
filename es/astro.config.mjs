import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ᲨᲔᲜᲘᲨᲕᲜᲐ: გამოქვეყნების შემდეგ აქ ჩაწერეთ საიტის ნამდვილი მისამართი.
export default defineConfig({
  site: 'https://rusulis-klasi.pages.dev',
  integrations: [sitemap()],
});
