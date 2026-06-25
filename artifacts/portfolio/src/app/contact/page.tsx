import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactContent } from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss your next project."
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}
