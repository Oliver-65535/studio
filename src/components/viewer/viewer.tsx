'use client'

import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'

const Scene = dynamic(() => import('@/components/viewer/scene'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full bg-muted" />,
})

export default function Viewer() {
  return <Scene />
}
