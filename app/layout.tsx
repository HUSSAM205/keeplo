import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { rootMetadata } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

export const metadata: Metadata = rootMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      dir="rtl"
      className={`${fontVariables} h-full antialiased`}
      // The inline script below adds data-js before hydration.
      suppressHydrationWarning
    >
      <head>
        {/* Marks that JavaScript runs, so scroll-reveal items may start hidden (src/styles/motion.css).
            Failsafe: if the app hasn't started within 3s (a script failed to load or crashed),
            the mark is removed so nothing stays hidden. RevealGroup sets data-hydrated. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.dataset.js='';setTimeout(function(){if(!('hydrated' in d.dataset))delete d.dataset.js},3000)})(document.documentElement)",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {children}
      </body>
    </html>
  );
}
