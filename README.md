# Anand Yadav — Personal Portfolio

A responsive, owner-protected developer portfolio showcasing Cloud, AI, and Full-Stack projects, certifications, resume management, live gradient themes, and Day/Night mode.

## Folder Structure
- `index.html` — Main semantic markup and modals
- `css/style.css` — Responsive glassmorphism styling, Day/Night themes, and dynamic CSS variables
- `js/script.js` — Owner PIN security (SHA-256), live color cycler, and project/certificate/resume managers
- `js/contact.js` — Phone copy utility and contact form handler
- `js/supabase.js` — Optional Supabase REST sync adapter
- `backend/schema.sql` & `backend/policies.sql` — PostgreSQL schema and RLS policies
- `assets/images/` — Local portrait (`profile.png`) and project thumbnails

## Deploying on Render
1. In Render, choose **New + → Static Site** (not Web Service).
2. Connect `anandyadav97196-byte/My-portfolio-`.
3. Set **Build Command** to empty and **Publish Directory** to `.`.