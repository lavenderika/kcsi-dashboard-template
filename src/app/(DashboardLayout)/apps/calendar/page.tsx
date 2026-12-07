import PageContainer from "@/components/shared/PageContainer";
import KcsiPageShell from "@/components/modules/KcsiPageShell";
import CalendarApp from "@/components/modules/apps/CalendarApp";

export default function Page() {
  return (
    <PageContainer title="Calendar" description="this is Calendar">
      <KcsiPageShell title="Calendar">
        <CalendarApp />
      </KcsiPageShell>
    </PageContainer>
  );
}
