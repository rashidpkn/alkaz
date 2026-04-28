# FreshTrade - Food Trading Company Website

Modern, responsive corporate website built with Vite, React, Tailwind CSS, and Sanity CMS.

## Prerequisites

- Node.js (v18 or higher recommended)
- NPM or Yarn

## Setup Instructions

This project contains two parts:
1. `food-trading-website/` - The React frontend
2. `food-trading-website/sanity-studio/` - The Sanity CMS backend

### 1. Backend (Sanity Studio) Setup

First, set up your Sanity project:

```bash
# 1. Sign up/log in to Sanity
npx @sanity/cli login

# 2. In a new terminal, navigate to the sanity-studio directory
cd food-trading-website/sanity-studio

# 3. Choose one of the following methods to initialize your project:
# Option A: If you want to use the pre-configured project, run `npm install` and manually add your `projectId` in `sanity.cli.js` and `sanity.config.js` by finding it at manage.sanity.io.
# Option B (Recommended): Re-initialize a new project by running:
npm init sanity@latest

# Provide these details:
# - Project name: FreshTrade Studio
# - Dataset: production
# - Project path: (current directory)
```

**Note on initial data**: If you run the frontend without providing a `VITE_SANITY_PROJECT_ID`, the website will automatically load sample dummy data so you can see the fully styled preview without configuring Sanity immediately.

To start the studio locally:
```bash
cd sanity-studio
npm run dev
```

### 2. Frontend Setup

```bash
# 1. Navigate to the frontend directory
cd food-trading-website

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

### Environment Variables

If you set up a Sanity project, create a `.env` file in the `food-trading-website/` root directory:

```env
VITE_SANITY_PROJECT_ID=your_sanity_project_id
VITE_SANITY_DATASET=production
```

Replace `your_sanity_project_id` with the actual Project ID found in your `sanity.cli.js` or on your Sanity Manage dashboard.

### Deployment

#### Frontend (Vercel/Netlify)
1. Push your code to GitHub.
2. Link the repository to your Vercel or Netlify account.
3. Configure the build command as `npm run build` and publish directory as `dist`.
4. Add your `.env` variables (`VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET`) in the platform's Environment Variables settings.

#### Backend (Sanity CMS)
1. Navigate to `sanity-studio` directory.
2. Run `npm run deploy` to host your studio directly on Sanity's infrastructure.
