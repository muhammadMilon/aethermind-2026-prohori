import type { Metadata } from "next";
import { CommunityScreen } from "./CommunityScreen";

export const metadata: Metadata = {
  title: "Community · Prohori",
};

export default function CommunityPage() {
  return <CommunityScreen />;
}
