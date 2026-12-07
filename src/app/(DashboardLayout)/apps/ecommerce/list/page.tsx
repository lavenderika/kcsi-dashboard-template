import PageContainer from "@/components/shared/PageContainer";
import ProductListApp from "@/components/modules/apps/ProductListApp";

export default function Page() {
  return (
    <PageContainer title="eCommerce Product List" description="this is eCommerce Product List">
      <ProductListApp />
    </PageContainer>
  );
}
