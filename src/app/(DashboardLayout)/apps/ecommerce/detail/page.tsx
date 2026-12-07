import PageContainer from "@/components/shared/PageContainer";
import ProductDetail from "@/components/modules/apps/ProductDetail";

export default function Page() {
  return (
    <PageContainer title="eCommerce Detail" description="this is eCommerce Detail">
      <ProductDetail id={1} variant="v1" />
    </PageContainer>
  );
}
