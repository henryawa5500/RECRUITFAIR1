# RecruitFair

A web application for analyzing and detecting bias in applicant selection using AI and statistical/statistical-inspired methods.

---

## Features

- Analyze applicant selection for bias (tribal, gender, religious, qualification, experience, etc.)
- Uses AI and custom algorithms for fairness analysis
- Stores and retrieves bias check results with Supabase
- Modern UI built with Next.js, React, shadcn/ui, and Tailwind CSS

---

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)
- [Supabase](https://supabase.com/) account (for database and API keys)
- (Optional) [Git](https://git-scm.com/) for version control

---

## Getting Started


cd recuritfair
```

### 2. Install Dependencies

```bash
npm install 
or 
npm install --legacy-peer-deps
```
or, if you use pnpm:
```bash
pnpm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory and add your Supabase and AI API keys:

```
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
# Add any other required API keys here
```

### 4. Run the Development Server

```bash
npm run dev
```
or
```bash
pnpm dev
```

The app should now be running at [http://localhost:3000](http://localhost:3000).

### 5. Configure Supabase

- Ensure your Supabase project has the required tables:
  - `bias_checks`
  - `bias_check_results`
- Set up the correct columns as used in the code (see `/lib/database.ts` for structure).

### 6. Using the App

- Visit `/bias-checker` to analyze applicant selection.
- Visit `/history` to view past bias checks.

---

## Project Structure

```
/app              # Next.js app routes and pages
/components       # Reusable UI components
/lib              # Database and utility functions
/types            # TypeScript types
```

---

## Troubleshooting

- If you get dependency errors, try deleting `node_modules` and `package-lock.json`, then run `npm install` again.
- Make sure your environment variables are correct.
- Check your Supabase table structure if data is not saving or loading as expected.

---

## License

MIT
