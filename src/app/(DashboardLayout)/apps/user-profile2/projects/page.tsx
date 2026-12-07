import PageContainer from "@/components/shared/PageContainer";
import UserProfile2App from "@/components/modules/apps/UserProfile2App";

export default function Page() {
  return (
    <PageContainer title="Projects" description="this is Projects">
      <UserProfile2App tab="projects" />
    </PageContainer>
  );
}
