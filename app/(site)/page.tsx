import type { Metadata } from "next";

import Home from "@/components/home";
import { defaultDesign } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return <Home design={defaultDesign} />;
}
