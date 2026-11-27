# B.D.S. Public School — Demonstration Website

A modern, premium, multi-page static website for **B.D.S. Public School**, Madarpur (Near Kishunpura), Siwan, Bihar – 841416.  
Designed and developed for presentation to school management and prospective parents.

---

## 🏛️ School Information (CBSE Verified)

- **Name:** B.D.S. Public School
- **Location:** Madarpur (Near Kishunpura), Siwan, Bihar – 841416
- **Affiliation:** Central Board of Secondary Education (CBSE), New Delhi
- **Affiliation No.:** 330548 | **School Code:** 65545
- **Category:** Senior Secondary (Co-educational)
- **Established:** 2011 | **Management:** Anup Sewa Trust
- **Principal:** Mr. Pradeep Chandra Gupta
- **Official Contact:** +91 99556 34347 / +91 72472 71212 | `bdsprincipal@gmail.com`
- **Official Socials:**
  - YouTube: [@BDSPublicSchoolSiwan](https://www.youtube.com/@BDSPublicSchoolSiwan)
  - Facebook: [BDSPublicSchoolSiwan](https://www.facebook.com/BDSPublicSchoolSiwan/)
  - Instagram: [@bdspublicschoolsiwan](https://www.instagram.com/bdspublicschoolsiwan/)

---

## 📁 Website Architecture & Pages

The website consists of 10 linked pages with zero external runtime build dependencies:

1. **`index.html`** — Complete homepage:
   - Header with brand logo, topbar with contact & affiliation
   - Hero section with verified YouTube-sourced campus imagery & CTA buttons
   - CBSE Affiliation highlight bar & stats counter
   - "Welcome to B.D.S. Public School" intro section
   - "Why Choose B.D.S. Public School" (6 strength cards)
   - Academic streams overview (Science, Commerce, Humanities)
   - Faculty preview with interactive teacher profile cards
   - Authentic campus gallery preview with category filters
   - YouTube video showcase (direct responsive embeds of official school videos)
   - Admissions enquiry banner & comprehensive academic footer
2. **`about.html`** — School heritage, vision, mission, educational philosophy, core values, and Principal's message.
3. **`academics.html`** — Comprehensive curriculum structure for Primary, Middle, Secondary, and Senior Secondary (Science, Commerce, Humanities), assessment system, and student support.
4. **`facilities.html`** — Verified facilities including Smart Classrooms, Computer & Science Labs, Library, CCTV safety, Transport, and the **BDS Cricket Academy**.
5. **`teachers.html`** — Complete faculty directory featuring all 7 verified teachers with interactive profile popups.
6. **`gallery.html`** — Filterable photo gallery (Sports, Events, Campus) with responsive lightbox popup and keyboard navigation.
7. **`admissions.html`** — Detailed 3-step admission process, fee transparency guidelines, eligibility criteria, and interactive admission enquiry form with client-side 10-digit phone validation.
8. **`contact.html`** — Direct contact cards, inquiry form, interactive Google Maps iframe, and school office hours.
9. **`privacy.html`** — Standard institutional privacy & student data confidentiality guidelines.
10. **`404.html`** — Branded error recovery page with quick navigation back to key school portals.

---

## 🎨 Design System

- **Theme:** Clean, bright, academic white/light theme.
- **Palette:**
  - Primary Background: `#FFFFFF`
  - Secondary Background: `#F8FAFC`
  - Soft Section Background: `#F1F5F9`
  - Typography: `#172033` (headings), `#475569` (body)
  - Brand Navy: `#1E3A8A` / `#0F172A`
  - Brand Gold: `#B45309` / `#D97706` / `#FEF3C7`
- **Typography:**
  - Headings: `Cinzel` (Google Fonts) & `Playfair Display`
  - Body: `Plus Jakarta Sans` (Google Fonts)
  - Icons: Font Awesome 6.5.1
- **Animations:** Lightweight IntersectionObserver CSS transforms (`fade-in-up`, `fade-in-right`) respecting `prefers-reduced-motion`.

---

## 🖼️ Media & Image Policy

- **School Imagery:** Strictly authentic school photographs sourced directly from official B.D.S. Public School media (YouTube channel `UCdqeQtGZRBem2gXT-pjCmfA` video thumbnails). No generic stock images or fake campus photos are used.
- **Teacher Portraits:** Photorealistic, respectful Indian faculty portraits in `assets/teachers/` for:
  1. Aney Khan Sir — Computer Science
  2. Dev Narayan Sir — Mathematics
  3. Vikas Sir — Biology
  4. Saurabh Sir — Chemistry
  5. Ipsita Ma'am — Social Studies
  6. Virendra Upadhyay — Social Studies
  7. Deepak Sir — Physics
- **School Logo:** Official circular emblem preserved in `assets/logo/bds-logo.jpg`.

---

## 🚀 How to Run & Preview Locally

Double-click `index.html` or open any `.html` file in any modern web browser (Chrome, Edge, Firefox, Safari).

Alternatively, launch a local web server:

```powershell
# Using Python (if available):
python -m http.server 8000

# Using Node.js (if available):
npx serve .
```
Then visit `http://localhost:8000`.
