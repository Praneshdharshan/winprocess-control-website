import "./globals.css";
import { COMPANY, SITE_URL } from "@/data/site";
import AppShell from "@/components/AppShell";

const HOME_TITLE = "Win Process Control Engineering – Instrumentation Valves & Fittings, Chennai";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Manufacturer of instrumentation manifold, needle, ball, globe & gate valves, tube & pipe fittings, thermowells and air headers in stainless, carbon, alloy and nickel alloy steels. Chennai, India.",
  keywords: [
    "instrumentation valves manufacturer Chennai",
    "manifold valves",
    "needle valves",
    "ball valves",
    "tube fittings",
    "pipe fittings",
    "thermowells",
    "air header",
    "condensate pot",
    "Win Process Control Engineering",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  manifest: "/manifest.json",
  icons: {
    icon: [{ url: "/favicon-64.png", sizes: "64x64", type: "image/png" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: COMPANY.name,
    title: HOME_TITLE,
    description:
      "Manufacturer of instrumentation valves, tube & pipe fittings and engineering components in stainless, carbon, alloy and nickel alloy steels. Est. 2018, Chennai, India.",
    url: "/",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Win Process Control Engineering logo and tagline on blue background",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description:
      "Manufacturer of instrumentation valves, tube & pipe fittings and engineering components. Est. 2018, Chennai, India.",
    images: ["/og-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#1F7FD1",
  width: "device-width",
  initialScale: 1,
};

// Apply the saved theme before first paint to avoid a flash of the wrong theme.
const themeScript = `try{var t=localStorage.getItem('wp-theme')||'light';if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
