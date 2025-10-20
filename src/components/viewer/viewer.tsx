'use client'

import React, { useState } from 'react';
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/skeleton'
import type { SceneControls } from '@/components/viewer/scene';

const Scene = dynamic(() => import('@/components/viewer/scene'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-full bg-muted" />,
})

export default function Viewer() {
  const [controls, setControls] = useState<SceneControls | null>(null);

  // Exposing controls to the window for debugging purposes.
  // This is a temporary measure and should be removed in production.
  React.useEffect(() => {
    if (controls) {
      (window as any).sceneControls = controls;
    }
  }, [controls]);
  
  return <Scene setControls={setControls} />
}
