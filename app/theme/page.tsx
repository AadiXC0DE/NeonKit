import type { Metadata } from "next";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeStudio } from "@/components/site/theme-studio/studio";

export const metadata: Metadata = {
  title: "Theme Studio",
  description:
    "Retune NeonKit's 11-color palette, glow intensity, corner radius, surface and motion on live components, then download the theme and install it with one shadcn command.",
  alternates: { canonical: "/theme" },
};

export default function ThemePage() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <ThemeStudio />
      </main>
      <SiteFooter />
    </>
  );
}
