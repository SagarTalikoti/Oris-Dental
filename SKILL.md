---
name: rebrand-clinic
description: Rebrands the dental clinic website template for a new prospect or paying client (updating clinicConfig.ts, currency, doctors, location, SEO metadata, and verifying the production build). Use whenever the user asks to customize, clone, or rebrand the site for a specific clinic or city.
---

# Clinic White-Label Rebrand Workflow

When the user provides a target dental clinic's name, city/country, phone, or website details:

1. **Detect Localization & Currency:**
   - US → `USD ($)`, US phone format
   - UK → `GBP (£)`, UK spelling ("Orthodontics", "Practising")
   - UAE → `AED`, WhatsApp-first CTA priority
   - Europe → `EUR (€)`
   - Australia → `AUD ($)`
2. **Update `src/config/clinicConfig.ts` Only:**
   - Replace clinic name, tagline, address, hours, phone, email, WhatsApp link, currency symbol, realistic localized treatment price ranges for the 3D Treatment Calculator, and doctor names/credentials.
   - Do NOT alter layout components, animations, or color tokens unless explicitly requested.
3. **Update SEO & Page Titles:**
   - Update `<title>` and meta description in `index.html` to include the clinic name + city + primary high-ticket keywords (e.g., `"Dental Implants & Cosmetic Dentistry in [City]"`).
4. **Verify Build:**
   - Run `npm run build` and confirm zero TypeScript or bundling errors.
   - Output a short summary of changed fields and confirm the app is ready to deploy to Vercel.