import PageContainer from "@/components/shared/PageContainer";
import UserProfileApp from "@/components/modules/apps/UserProfileApp";

export default function Page() {
  return (
    <PageContainer title="Followers" description="this is Followers">
      <UserProfileApp tab="followers" />
    </PageContainer>
  );
}
