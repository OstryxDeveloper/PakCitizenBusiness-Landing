import type { Metadata } from "next";
import LoginPage from "@/views/LoginPage";

export const metadata: Metadata = {
  title: "Sign in · Pak Citizen Business",
  description:
    "Sign in to manage your POS, inventory, and PKR ledger on Pak Citizen Business.",
};

export default function Page() {
  return <LoginPage />;
}
