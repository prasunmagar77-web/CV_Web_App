import { DM_Sans, JetBrains_Mono, Lora, Plus_Jakarta_Sans } from 'next/font/google';
import { Providers } from '@/components/Providers';
import './globals.css';
import { ToastContainer } from 'react-toastify';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata = {
  title: 'Draftwell — Professional Resume & CV Builder',
  description:
    'Create ATS-ready resumes and CVs with real-time A4 live preview, modular section editing, and clean PDF export.',
  openGraph: {
    title: 'Draftwell — Professional Resume & CV Builder',
    description:
      'Create ATS-ready resumes and CVs with real-time A4 live preview, modular section editing, and clean PDF export.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Draftwell — Professional Resume & CV Builder',
    description:
      'Create ATS-ready resumes and CVs with real-time A4 live preview, modular section editing, and clean PDF export.',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('draftwell_theme');var d=s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${lora.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 antialiased selection:bg-[#2563EB]/15 selection:text-[#0F172A] dark:selection:text-white">
        <Providers>{children}</Providers>
          <ToastContainer />
      </body>
    </html>
  );
}
