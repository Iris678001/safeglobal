import type { Metadata } from "next";
import AboutPageClient from "@/components/safe-global/AboutPageClient";

export const metadata: Metadata = {
  title: "About Safeglobal | Unified Industrial Safety & Enterprise Digitalization",
  description:
    "Learn about Safeglobal's platform spanning Edge Computer Vision, EHS Management, Cloud-Native ERP, and IIoT Sensor Fusion across high-risk industrial environments.",
  keywords: [
    "about Safeglobal",
    "workplace safety platform",
    "EHS AI platform",
    "industrial digitalization",
    "industrial risk management",
  ],
  openGraph: {
    title: "About Safeglobal | Unified Industrial Safety & Enterprise Digitalization",
    description:
      "Explore Safeglobal's unified platform for workplace safety, EHS compliance, enterprise ERP, and IIoT sensor integration.",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AboutPageClient />
    </div>
  );
}
