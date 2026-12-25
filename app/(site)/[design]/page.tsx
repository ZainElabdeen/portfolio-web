import type { Metadata } from "next";

import Home from "@/components/home";
import { designs, type Design } from "@/lib/site";

// Same content as the homepage, so search engines are pointed there.
export const metadata: Metadata = { alternates: { canonical: "/" } };

export const dynamicParams = false;

export function generateStaticParams() {
  return designs.map((design) => ({ design }));
}

export default async function DesignPage({ params }: { params: Promise<{ design: string }> }) {
  return <Home design={(await params).design as Design} />;
}
