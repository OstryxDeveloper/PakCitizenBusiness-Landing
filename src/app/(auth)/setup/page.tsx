import type { Metadata } from "next";
import SetupPage from "@/views/SetupPage";

export const metadata: Metadata = {
  title: "Setup · Pak Citizen Business",
  description: "Configure your business workspace and start your free trial.",
};

export default function Page() {
  return <SetupPage />;
}
