# La Gozadera Events - Landing Page

Professional landing page for La Gozadera Events, built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## Features

- **Bilingual (English/Spanish)**: Fully internationalized using `next-intl`.
- **Modern Design**: Vibrant colors, smooth animations (Framer Motion), and responsive layout.
- **Sections**:
  - Hero with Video Background
  - Upcoming Events
  - Photo Gallery
  - Services
  - About Us
  - Testimonials
  - Contact with WhatsApp integration
- **Performance**: Optimized for Core Web Vitals.
- **SEO**: Metadata and structure optimized for search engines.
- **Analytics**: Google Analytics 4 integration.

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run the development server**:
    ```bash
    npm run dev
    ```

3.  **Open [http://localhost:3000](http://localhost:3000)** with your browser.

## Customization

- **Content**: Edit `src/messages/en.json` and `src/messages/es.json` for text content.
- **Data**: Edit `src/lib/data.ts` for events, services, gallery images, etc.
- **Images**: Place your images in `public/images/` and update references in `src/lib/data.ts`.
- **Video**: Place your hero video in `public/videos/` and update `src/components/sections/Hero.tsx`.
- **Colors**: Update `src/app/globals.css` to change the color palette.
- **Analytics**: Update `GA_ID` in `src/app/[locale]/layout.tsx`.

## Deployment

This project is optimized for Vercel deployment.

1.  Push your code to GitHub.
2.  Import the project in Vercel.
3.  Deploy.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Next-Intl
- Lucide React
