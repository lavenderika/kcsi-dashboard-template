import PageContainer from "@/components/shared/PageContainer";
import UserProfileApp from "@/components/modules/apps/UserProfileApp";

export default function Page() {
  return (
    <PageContainer title="Gallery" description="this is Gallery">
      <UserProfileApp tab="gallery" />
    </PageContainer>
  );
}
