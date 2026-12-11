# AI Smart Resume Builder with Intelligent Suggestions

A full-stack modern resume generator that suggests AI improvements using OpenAI / smart fallback engines, generates recruiter-tested templates, optimizes achievement bullets with the Google XYZ formula, checks ATS keyword match scores, and exports print-ready A4 PDFs.

---

## Tech Stack

- **Frontend**: React.js 18, Vite, Tailwind CSS, Lucide Icons, html2pdf.js, Axios
- **Backend**: Node.js, Express.js, Mongoose, OpenAI API (GPT-3.5 Turbo), Morgan, Dotenv
- **Database**: MongoDB (Local or MongoDB Atlas)
- **Styling & Print**: Tailwind CSS + Custom `@media print` typography calibrated for A4 paper dimensions

---

## Features

1. **Interactive Form Editor**:
   - **Personal Information**: Contact details, custom role titles, portfolio & social links.
   - **AI Summary Enhancer**: One-click professional summary generator and enhancer.
   - **Work Experience**: Dynamic roles, date pickers, and achievement bullets with inline **"AI Polish"** (Google XYZ formula).
   - **Skills & Competencies**: Categorized tags (Technical, Tools & Platforms, Leadership) with **"AI Suggest Skills"** based on target role.
   - **Education & Credentials**: Degrees, GPA, honors, certifications, and project links.
2. **Real-time Live A4 Preview**:
   - **4 Professional Recruiter Templates**:
     - *Modern Pro*: Dual-column header, badge tags, and accent borders.
     - *Executive*: Serif typography favored by Fortune 500 recruiters.
     - *Tech Minimalist*: Developer-centric monospace headers with system-themed terminal highlights.
     - *Compact Clean*: Dense single-column layout maximizing information per page.
   - **Customization Controls**: Live accent color palette picker (Royal Blue, Emerald, Slate, Indigo, Crimson, Teal) and font family selector.
3. **AI ATS Resume Matcher**:
   - Paste any target job description.
   - Computes ATS match percentage score (0-100%).
   - Displays matched keywords and missing high-priority keywords.
   - Offers tailored recommendations to beat applicant tracking filters.
4. **PDF & Print Exporting**:
   - **Export PDF**: 1-click client-side vector PDF generation using `html2pdf.js`.
   - **Print / Native Save**: Browser print modal with pure A4 margins and zero UI clutter.
   - **Import / Export JSON**: Easily backup resumes or load demo profiles.
5. **MongoDB Persistence**:
   - Full CRUD operations (`POST`, `GET`, `PUT`, `DELETE`).
   - Graceful fallback to browser local storage if MongoDB is ever offline.
6. **OpenAI Free Tier / Fallback Mode**:
   - Accepts user OpenAI API key in the top settings modal or in `.env`.
   - Includes high-quality fallback engine so all AI features work immediately out-of-the-box even without an API key!

---

## Getting Started

### 1. Prerequisites
- **Node.js**: v18+ or v24+
- **MongoDB**: Make sure MongoDB service is running (e.g. `localhost:27017`)

### 2. Backend Setup
```bash
cd server
npm install
npm start
```
*Backend runs on `http://localhost:5000`*

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`*

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Backend and MongoDB status |
| `GET` | `/api/resumes` | Fetch all saved resumes |
| `POST` | `/api/resumes` | Create a new resume |
| `PUT` | `/api/resumes/:id` | Update an existing resume |
| `DELETE` | `/api/resumes/:id` | Delete resume |
| `POST` | `/api/ai/enhance-summary` | AI professional summary rewrite |
| `POST` | `/api/ai/optimize-bullet` | AI bullet points optimizer (Google XYZ formula) |
| `POST` | `/api/ai/suggest-skills` | AI role-specific skill suggestions |
| `POST` | `/api/ai/ats-check` | AI ATS match percentage and keyword audit |
