import PageContainer from "@/components/shared/PageContainer";
import UserProfile2App from "@/components/modules/apps/UserProfile2App";

export default function Page() {
  return (
    <PageContainer title="Profile" description="this is Profile">
      <UserProfile2App tab="profile" />
    </PageContainer>
  );
}
