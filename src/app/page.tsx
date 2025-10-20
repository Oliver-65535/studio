import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import Header from '@/components/layout/header'
import MainSidebar from '@/components/layout/main-sidebar'
import Viewer from '@/components/viewer/viewer'

export default function Home() {
  return (
    <SidebarProvider>
      <MainSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 bg-background/60 dark:bg-muted/30 p-2 md:p-4 relative h-[calc(100svh-60px)]">
          <Viewer />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
