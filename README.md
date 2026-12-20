
node_modules
dist
.astro

22

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ᲨᲔᲜᲘᲨᲕᲜᲐ: გამოქვეყნების შემდეგ აქ ჩაწერეთ საიტის ნამდვილი მისამართი.
export default defineConfig({
  site: 'https://rusulis-klasi.pages.dev',
  integrations: [sitemap()],
});

# წესები მომავალი სესიებისთვის

- მომხმარებელი არატექნიკური მასწავლებელია (რუსული ენა). ელაპარაკე მარტივი ქართულით, ტექნიკურ სიტყვებს ერთი წინადადებით ახსენი, კოდი არ აჩვენო, თუ არ უთხოვია.
- ნაბიჯ-ნაბიჯ ინსტრუქცია, როცა მისგან მოქმედებაა საჭირო. ტექნიკურ გადაწყვეტილებებს თავად იღებ.
- მისი თანხმობა გჭირდება: ანგარიშის შექმნა, ფასიანი სერვისი, გამოქვეყნება, შინაარსის წაშლა, ვინმესთვის წერილის გაგზავნა. პაროლებს არ მოითხოვ.
- მოსწავლეთა სახელები და ფოტოები საიტზე არ ქვეყნდება.
- სანიმუშო ტექსტები მონიშნე „სანიმუშო, გადაამოწმე“. ფაქტებს ის ამოწმებს.
- სტატუსი COMPLETED მხოლოდ რეალურად შემოწმებულ ეტაპს. განაახლე docs/ROADMAP.md.
- ტექნიკა: Astro + Sveltia CMS (public/admin) + Cloudflare Pages. შინაარსი src/content-ში.
- ბრძანებები: `npm install`, `npm run build`.

{
  "name": "rusulis-klasi",
  "type": "module",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "@astrojs/sitemap": "^3.2.1",
    "astro": "^5.1.0"
  }
}

# რუსულის კლასი
მასწავლებლის პერსონალური საიტი (Astro). დოკუმენტაცია: საქაღალდე `docs/`.
აშენება: `npm install` და `npm run build`. Cloudflare Pages ამას თავად აკეთებს.
