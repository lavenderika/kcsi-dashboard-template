import PageContainer from "@/components/shared/PageContainer";
import UserProfileApp from "@/components/modules/apps/UserProfileApp";

export default function Page() {
  return (
    <PageContainer title="Friends" description="this is Friends">
      <UserProfileApp tab="friends" />
    </PageContainer>
  );
}
