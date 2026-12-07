import PageContainer from "@/components/shared/PageContainer";
import KcsiPageShell from "@/components/modules/KcsiPageShell";
import NotesApp from "@/components/modules/apps/NotesApp";

export default function Page() {
  return (
    <PageContainer title="Note App" description="this is Note App">
      <KcsiPageShell title="Note app">
        <NotesApp />
      </KcsiPageShell>
    </PageContainer>
  );
}
