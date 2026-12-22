import { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { isGerman } from "@/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/site/ScrollProgress";

const SITE_URL = "https://cloudbeerobotics.de";

interface PageShellProps {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
}

export function PageShell({ title, description, path, children }: PageShellProps) {
  const url = `${SITE_URL}${isGerman() ? "/de" : ""}${path}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="CloudBee Robotics" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:locale" content={isGerman() ? "de_DE" : "en_GB"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en" href={`${SITE_URL}${path}`} />
        <link rel="alternate" hrefLang="de" href={`${SITE_URL}/de${path}`} />
        <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${path}`} />
      </Helmet>
      <Navbar />
      <ScrollProgress />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
