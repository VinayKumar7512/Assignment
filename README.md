# 🚀 Next-Gen Learning Dashboard

A high-fidelity **Student Dashboard** prototype built with Next.js App Router, Supabase, Tailwind CSS, Framer Motion, and Lucide React. Dark mode only, featuring a Bento Grid layout with hardware-accelerated animations and zero layout shifts.

## Architecture Decisions

### Server vs Client Components
I went with a strict split here to keep the bundle small and secure credentials:
- **Server Components**: The layout, page wrappers, and `loading.tsx` are all RSCs. The main data fetching happens here in parallel using `Promise.all` directly against Supabase. This means zero client-side JS for the data layer and our API keys stay strictly on the server.
- **Client Components**: Pushed down to the leaves. Only the interactive parts (`Sidebar`, `BentoCard`, `ProgressBar`, `SettingsPage`) use `"use client"`.

### Data Fetching & Suspense
Used `@supabase/ssr` because it handles the Next.js App Router cookie setup out of the box. 
Data is fetched on the server in `page.tsx` and wrapped in a `<Suspense>` boundary. While the data streams in, `loading.tsx` shows a skeleton layout that perfectly matches the final grid dimensions to prevent layout shift.

### Animation Strategy
Framer Motion handles the physics:
- **Zero Layout Shifts**: The progress bar animates using `scaleX` with `transformOrigin: "left"` instead of animating the `width`. This avoids triggering expensive browser repaints.
- **GPU Acceleration**: Added `will-change: transform` and `transform: translateZ(0)` (via `.gpu-accelerated` in CSS) to the Bento cards so the browser offloads the hover animations to the GPU.
- **Micro-interactions**: Used Framer Motion's `layoutId` on the sidebar active state highlight. When you change routes, the highlight physically slides to the new item instead of just fading.

## Challenges Faced

1. **Strict TypeScript with Supabase**: Getting the Supabase `.single()` query to play nice with strictly typed generics required some manual type casting in a few places to avoid TypeScript resolving the return type as `never`. I switched to `.limit(1)` and extracted the first item which fixed the inference issues.
2. **Hydration Mismatches**: The hero tile shows the current date, which caused hydration errors between the server render and client render timezones. Fixed this by putting the date generation inside a `useEffect` so it only runs on the client.

---

## Setup Instructions

### 1. Clone & Install

```bash
npm install
```

### 2. Configure Environment

Create a `.env.local` based on `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Database Setup

Run the SQL in `scratch/setup_supabase.sql` in your Supabase SQL Editor. This will create all the tables, enable RLS, and insert the seed data for courses, achievements, and activity logs.

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)
