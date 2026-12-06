import type { Metadata } from "next";
import { WorkCatalog } from "@/components/WorkCatalog";
import { SITE } from "@/data/site";
import { getFilms } from "@/sanity/queries";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Work · ${SITE.name}`,
  description: `Selected films and projects directed by ${SITE.name}.`,
};

export default async function WorkPage() {
  const films = await getFilms();
  return <WorkCatalog films={films} />;
}
