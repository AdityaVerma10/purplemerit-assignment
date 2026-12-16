import type { Metadata } from "next";
import { WebsiteBuilder } from "./WebsiteBuilder";

export const metadata: Metadata = {
  title: "Here's your website",
  description: "Preview your Creators.app website and pick a colour and font.",
};

export default function WebsitePage() {
  return <WebsiteBuilder />;
}
