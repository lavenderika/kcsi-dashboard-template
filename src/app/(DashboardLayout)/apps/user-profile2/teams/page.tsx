import PageContainer from "@/components/shared/PageContainer";
import UserProfile2App from "@/components/modules/apps/UserProfile2App";

export default function Page() {
  return (
    <PageContainer title="Teams" description="this is Teams">
      <UserProfile2App tab="teams" />
    </PageContainer>
  );
}
