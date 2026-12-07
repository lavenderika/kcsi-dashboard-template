import PageContainer from "@/components/shared/PageContainer";
import ChatsApp from "@/components/modules/apps/ChatsApp";

export default function Page() {
  return (
    <PageContainer title="Chat" description="this is Chat">
      <ChatsApp />
    </PageContainer>
  );
}
