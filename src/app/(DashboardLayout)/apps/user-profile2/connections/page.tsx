import PageContainer from "@/components/shared/PageContainer";
import UserProfile2App from "@/components/modules/apps/UserProfile2App";

export default function Page() {
  return (
    <PageContainer title="Connections" description="this is Connections">
      <UserProfile2App tab="connections" />
    </PageContainer>
  );
}
