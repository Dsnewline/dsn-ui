import { redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

export default async function DocsIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) redirect("/en/docs/introduction");
  redirect(`/${locale}/docs/introduction`);
}
