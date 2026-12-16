import type { Metadata } from "next";
import PrivacyPage from "@/views/PrivacyPage";

export const metadata: Metadata = {
  title: "Privacy Policy · Pak Citizen Business",
  description:
    "Privacy Policy for Pak Citizen Business — how we handle tenant and business data.",
};

export default function Page() {
  return <PrivacyPage />;
}
