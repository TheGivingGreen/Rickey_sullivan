import Site from "../Site";
import { routes } from "../data";
export function generateStaticParams() {
  return routes.map((route) => ({ slug: route.split("/") }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  return <Site initial={(await params).slug?.join("/") || ""} />;
}
