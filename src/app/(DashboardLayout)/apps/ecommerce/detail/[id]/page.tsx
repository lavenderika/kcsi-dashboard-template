import PageContainer from "@/components/shared/PageContainer";
import ProductDetail from "@/components/modules/apps/ProductDetail";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: raw } = await params;
  const id = Number(raw);

  return (
    <PageContainer title="eCommerce Detail" description="this is eCommerce Detail">
      <ProductDetail id={Number.isFinite(id) ? id : 1} variant="v1" />
    </PageContainer>
  );
}
