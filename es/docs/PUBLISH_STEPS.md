# საიტის გამოქვეყნება: ნაბიჯ-ნაბიჯ (Cloudflare Pages)

საიტი ინტერნეტში ჯერ არ არის. ადმინ-პანელი საიტის შიგნითაა (მისამართი: `ᲗᲥᲕᲔᲜᲘ-ᲡᲐᲘᲢᲘ/admin/`) და ამუშავდება მხოლოდ გამოქვეყნების შემდეგ.

## 1. GitHub ანგარიში (უფასო)
1. გახსენით github.com → Sign up. ელფოსტა: თქვენი Gmail. პაროლს და სახელს თავად ირჩევთ.
2. დაადასტურეთ ელფოსტა (GitHub კოდს გამოგიგზავნით).

## 2. საცავის შექმნა
1. GitHub-ზე, ზედა მარჯვნივ დააჭირეთ **+** → **New repository**.
2. Repository name: `rusulis-klasi`. აირჩიეთ **Public**. დააჭირეთ **Create repository**.

## 3. ფაილების ატვირთვა
1. კომპიუტერზე გახსენით `rusulis-klasi-sait.zip`: მარჯვენა ღილაკი → Extract all.
2. საცავის გვერდზე დააჭირეთ ბმულს **uploading an existing file**.
3. გახსენით გახსნილი საქაღალდე, მონიშნეთ ყველაფერი შიგნით (Ctrl+A) და გადმოათრიეთ ბრაუზერის ფანჯარაში.
4. **მნიშვნელოვანია:** სიის თავში უნდა ჩანდეს `package.json`, `src`, `public` პირდაპირ, ისე, რომ მათ წინ მეორე საქაღალდე არ იყოს.
5. დაელოდეთ ატვირთვის დასრულებას და დააჭირეთ **Commit changes**.

## 4. Cloudflare-ზე გამოქვეყნება
1. dash.cloudflare.com → Sign up (უფასო), დაადასტურეთ ელფოსტა.
2. მარცხენა მენიუ: **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
3. ნება დართეთ GitHub-თან კავშირს და აირჩიეთ `rusulis-klasi`. **Begin setup**.
4. Project name: `rusulis-klasi`. Framework preset: **Astro**. Build command: `npm run build`. Build output directory: `dist`.
5. **Environment variables** → Add: სახელი `NODE_VERSION`, მნიშვნელობა `22`.
6. **Save and Deploy**. 1–3 წუთში მისამართი გამოჩნდება: `https://rusulis-klasi.pages.dev` (თუ სახელი დაკავებულია, Cloudflare სხვა დაგიწერთ).

## 5. ადმინ-პანელის მიბმა თქვენს საცავზე
1. GitHub-ზე გახსენით ფაილი `public/admin/config.yml` → ფანქრის ხატულა (Edit).
2. ხაზში `repo:` ჩაწერეთ `თქვენი-GitHub-სახელი/rusulis-klasi`. ხაზები `site_url` და `display_url` შეცვალეთ თქვენი რეალური მისამართით.
3. **Commit changes**.

## 6. ადმინ-პანელში შესვლა
1. გახსენით `თქვენი-მისამართი/admin/`.
2. შესვლის გასაღები (token) შექმენით GitHub-ზე: ზედა მარჯვნივ პროფილის სურათი → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
3. Token name: `admin-panel`. Expiration: 1 წელი. Repository access: **Only select repositories** → `rusulis-klasi`.
4. Permissions → Repository permissions → **Contents: Read and write**. დააჭირეთ **Generate token**.
5. დააკოპირეთ გასაღები (ერთხელ გამოჩნდება) და ადმინ-პანელში დააჭირეთ **Sign in with Token** და ჩასვით.
6. გასაღები პაროლივითაა: არავის გაუგზავნოთ, არც ჩატში.

## 7. საკონტაქტო ფორმა (არასავალდებულო)
ახლა საიტზე ელფოსტაა. ფორმის დასამატებლად დაგჭირდებათ უფასო ანგარიში Formspree-ზე; მისამართს ჩავწერთ `src/pages/contact.astro`-ში.
