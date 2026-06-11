# Local Service — Frontend 🎨

Premium dark purple themed React frontend for Local Service platform.

## Tech Stack
- React 19 + Vite
- Tailwind CSS (custom dark purple theme)
- TanStack Query (data fetching)
- React Router v7
- React Hook Form
- Firebase (Google login)
- React Hot Toast

## Setup

```bash
npm install
cp .env.example .env
# .env ফাইলে Firebase config দাও
npm run dev
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, Categories, Services, Providers, CTA |
| `/services` | সব সার্ভিস (filter by category, price, search) |
| `/services/:id` | সার্ভিস বিস্তারিত + বুকিং |
| `/providers` | প্রোভাইডার তালিকা (filter) |
| `/providers/:id` | প্রোভাইডার প্রোফাইল + রিভিউ |
| `/login` | লগইন (Email + Google) |
| `/register` | নিবন্ধন |
| `/forgot-password` | OTP দিয়ে পাসওয়ার্ড রিসেট |
| `/become-provider` | প্রোভাইডার আবেদন ফর্ম |
| `/book/:serviceId` | বুকিং ফর্ম |
| `/payment/:bookingId` | bKash পেমেন্ট |
| `/payment/success` | পেমেন্ট সফল/ব্যর্থ |
| `/dashboard` | ড্যাশবোর্ড হোম |
| `/dashboard/bookings` | আমার বুকিং + রিভিউ |
| `/dashboard/profile` | প্রোফাইল আপডেট |
| `/dashboard/provider` | প্রোভাইডার ড্যাশবোর্ড |
| `/dashboard/provider/bookings` | প্রোভাইডারের বুকিং ম্যানেজ |
| `/dashboard/admin/*` | Admin Panel |

## Build

```bash
npm run build
```

## Deploy (Vercel)

```bash
npm i -g vercel
vercel
```

VITE_API_URL=https://your-server.railway.app সেট করুন।
