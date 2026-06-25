import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about my story, experience, and the craft behind my work."
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
