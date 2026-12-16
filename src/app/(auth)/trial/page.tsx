import type { Metadata } from "next";
import RegisterPage from "@/views/RegisterPage";

export const metadata: Metadata = {
  title: "Create account · Pak Citizen Business",
  description:
    "Start your 15-day free trial and set up your owner profile on Pak Citizen Business.",
};

export default function Page() {
  return <RegisterPage />;
}
