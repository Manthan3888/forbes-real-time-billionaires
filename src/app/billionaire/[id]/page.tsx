import { BillionaireDetail } from "@/components/BillionaireDetail";

export default async function BillionairePage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const { id } = await params;
  return <BillionaireDetail id={id} />;
}
