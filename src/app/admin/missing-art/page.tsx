import type { Metadata } from "next";
import { pageTitle } from "@/lib/i18n/serverLocale";
import { AdminMissingArtClient } from "@/components/AdminMissingArtClient";

export async function generateMetadata(): Promise<Metadata> {
  return { title: await pageTitle("admin.missingArt.title") };
}

export default function AdminMissingArtPage() {
  return <AdminMissingArtClient />;
}
