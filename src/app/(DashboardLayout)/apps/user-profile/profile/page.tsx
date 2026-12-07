import PageContainer from "@/components/shared/PageContainer";
import UserProfileApp from "@/components/modules/apps/UserProfileApp";

export default function Page() {
  return (
    <PageContainer title="Profile" description="this is Profile">
      <UserProfileApp tab="profile" />
    </PageContainer>
  );
}
