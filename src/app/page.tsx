import dynamic from 'next/dynamic'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import Header from '@/components/layout/header'
import MainSidebar from '@/components/layout/main-sidebar'
import { Skeleton } from '@/components/ui/skeleton'

const Scene = dynamic(() => import('@/components/viewer/scene'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full bg-muted" />,
})

export default function Home() {
  return (
    <SidebarProvider>
      <MainSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 bg-background/60 dark:bg-muted/30 p-2 md:p-4 relative h-[calc(100svh-60px)]">
          <Scene />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
