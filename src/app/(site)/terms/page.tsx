import type { Metadata } from "next";
import TermsPage from "@/views/TermsPage";

export const metadata: Metadata = {
  title: "Terms of Service · Pak Citizen Business",
  description:
    "Terms of Service for Pak Citizen Business — POS, inventory, and PKR business management.",
};

export default function Page() {
  return <TermsPage />;
}
