import type { Metadata } from "next";
import VerifyPage from "@/views/VerifyPage";

export const metadata: Metadata = {
  title: "Verify account · Pak Citizen Business",
  description: "Enter the 6-digit code sent to your email and phone.",
};

export default function Page() {
  return <VerifyPage />;
}
