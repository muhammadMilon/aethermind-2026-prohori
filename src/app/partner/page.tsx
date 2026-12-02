import type { Metadata } from "next";
import { PartnerScreen } from "./PartnerScreen";

export const metadata: Metadata = {
  title: "Partner dashboard · Prohori",
};

export default function PartnerPage() {
  return <PartnerScreen />;
}
