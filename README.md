# Foodie Banc Logistics — Landing Page

A modern React landing page for Foodie Banc Logistics built with Vite + React.
Designed for two audiences on one page: **Delivery Riders** and **Business Partners**.

## Tech Stack
- React 18 + Vite
- Lucide React (icons)
- Google Fonts: Syne + DM Sans
- Google Forms (form submissions — no backend needed)

---

## Getting Started

```bash
npm install
npm run dev        # start dev server at localhost:5173
npm run build      # production build → /dist
npm run preview    # preview the production build
```

---

## Connecting Google Forms

Both forms (Rider + Partner) submit to **one Google Form**. No backend needed.

### Step 1 — Create Your Google Form

Go to [forms.google.com](https://forms.google.com) → New blank form.
Title it: **"Foodie Banc Logistics Enquiries"**

Add these fields in order:

| #  | Field Name              | Type          |
|----|-------------------------|---------------|
| 1  | Request Type            | Dropdown: `Become a Rider`, `Business Partnership` |
| 2  | Full Name               | Short answer  |
| 3  | Phone Number            | Short answer  |
| 4  | Business Name           | Short answer  |
| 5  | Location / Area         | Short answer  |

### Step 2 — Get Your Form Action URL

1. Open your form → click the **3-dot menu** (top right) → **Get pre-filled link**
2. Fill in dummy values for every field → click **Get Link**
3. Copy the URL — it looks like:
   `https://docs.google.com/forms/d/e/ABCDEFGH.../viewform?usp=pp_url&entry.123=x...`
4. Change `viewform` → `formResponse` in that URL

That full URL is your **Form Action URL**.

### Step 3 — Get Your Entry IDs

From the pre-filled URL, copy the `entry.XXXXXXXXX` numbers for each field.

Example pre-filled URL:
```
...?entry.111111111=RequestType&entry.222222222=Name&entry.333333333=Phone&entry.444444444=BusinessName&entry.555555555=Location
```

### Step 4 — Update the Code

Open `src/components/RiderSection.jsx` and update at the top:

```js
const RIDER_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_REAL_ID/formResponse';
const RIDER_ENTRIES = {
  requestType: 'entry.YOUR_REAL_ID',   // Field: Request Type
  fullName:    'entry.YOUR_REAL_ID',   // Field: Full Name
  phone:       'entry.YOUR_REAL_ID',   // Field: Phone Number
  location:    'entry.YOUR_REAL_ID',   // Field: Location / Area
};
```

Open `src/components/PartnerSection.jsx` and update at the top:

```js
const PARTNER_FORM_URL = 'https://docs.google.com/forms/d/e/YOUR_REAL_ID/formResponse';
const PARTNER_ENTRIES = {
  requestType:  'entry.YOUR_REAL_ID',  // Field: Request Type
  businessName: 'entry.YOUR_REAL_ID',  // Field: Business Name
  phone:        'entry.YOUR_REAL_ID',  // Field: Phone Number
  location:     'entry.YOUR_REAL_ID',  // Field: Location / Area
};
```

Both files use the **same Form URL** — just paste the same URL in both places.

### Step 5 — Connect to Google Sheets (recommended)

In Google Forms → **Responses** tab → click the green Sheets icon → **Create spreadsheet**.
All submissions will flow into the sheet automatically, separated by the "Request Type" column.

### Step 6 — Test It

1. Run `npm run dev`
2. Fill and submit both forms
3. Check your Google Form → Responses tab to confirm entries appear

---

## Replacing Placeholder Images

Add your real images to the `public/` folder, then update the `src` attribute in:

| Component | File |
|-----------|------|
| Hero background | `src/components/Hero.jsx` |
| Rider section photo | `src/components/RiderSection.jsx` |
| Partner section photo | `src/components/PartnerSection.jsx` |

---

## Deploying to Vercel

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. Vercel auto-detects Vite — click **Deploy**
4. Live at `your-project.vercel.app`
5. Add a custom domain: **Project Settings → Domains**

---

## Page Structure

```
Hero
  └── "Earn ₦200,000+ Monthly" headline + Apply Now / Partner With Us CTAs

Why Foodie Banc  (#why-foodiebanc)
  └── Earn More | Free Training | Flexible Hours

How It Works  (#how-it-works)
  └── Apply → Get Trained → Start Earning

For Riders  (#riders)
  └── Pitch + inline 3-field application form

For Businesses / Partners  (#partners)
  └── Who it's for grid + benefits + inline 3-field form

Footer
  └── Links, contact, company info
```

---

## Brand Colours

| Token         | Value     | Usage                    |
|---------------|-----------|--------------------------|
| --green-dark  | #1a4d00   | Primary, navbar, footer  |
| --green-mid   | #2a6500   | Hover states             |
| --yellow      | #f5c400   | Accent, highlights       |
| --off-white   | #f9f7f2   | Section backgrounds      |

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css          Fixed nav with anchor links
│   ├── Hero.jsx / .css            Full-screen image hero
│   ├── WhyFoodieBanc.jsx / .css   3 benefit cards
│   ├── HowItWorks.jsx / .css      3-step dark section
│   ├── RiderSection.jsx / .css    Rider pitch + inline form
│   ├── PartnerSection.jsx / .css  Business pitch + inline form
│   └── Footer.jsx / .css          Footer
├── App.jsx
├── App.css
├── index.css                      Global styles + CSS variables
└── main.jsx
public/
└── foodiebanc-logo.jpeg
```
