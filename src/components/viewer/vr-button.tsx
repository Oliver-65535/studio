'use client';

import React, { useEffect, useState, useCallback } from 'react';
import type { WebGLRenderer } from 'three';
import { Button } from '@/components/ui/button';

const VRIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2 h-4 w-4">
        <path d="M2.1625 8.16875C2.06875 8.68125 2 9.2125 2 9.75C2 11.25 2.5875 12.65 3.5625 13.625L4.4375 12.75C3.725 12.0375 3.25 10.9625 3.25 9.75C3.25 9.3875 3.2875 9.0375 3.35 8.7L2.1625 8.16875Z" fill="currentColor"/>
        <path d="M21.8375 8.16875C21.9312 8.68125 22 9.2125 22 9.75C22 11.25 21.4125 12.65 20.4375 13.625L19.5625 12.75C20.275 12.0375 20.75 10.9625 20.75 9.75C20.75 9.3875 20.7125 9.0375 20.65 8.7L21.8375 8.16875Z" fill="currentColor"/>
        <path d="M12 14.75C14.7625 14.75 17 12.5125 17 9.75C17 7 14.7625 4.75 12 4.75C9.2375 4.75 7 7 7 9.75C7 12.5125 9.2375 14.75 12 14.75ZM12 6.25C13.9375 6.25 15.5 7.8125 15.5 9.75C15.5 11.6875 13.9375 13.25 12 13.25C10.0625 13.25 8.5 11.6875 8.5 9.75C8.5 7.8125 10.0625 6.25 12 6.25Z" fill="currentColor"/>
        <path d="M4.4375 5.25L3.5625 4.375C2.5875 5.35 2 6.75 2 8.25C2 8.7875 2.06875 9.31875 2.1625 9.83125L3.35 9.3C3.2875 8.9625 3.25 8.6125 3.25 8.25C3.25 6.9625 3.725 5.9625 4.4375 5.25Z" fill="currentColor"/>
        <path d="M20.4375 5.25L19.5625 4.375C21.4125 6.225 21.4125 9.275 19.5625 11.125L20.4375 10.25C22.6125 8.075 22.6125 4.425 20.4375 2.25C18.2625 0.0749998 14.6125 0.0749998 12.4375 2.25L11.5625 1.375C14.2625 -1.125 18.7375 -1.125 21.4375 1.375C24.1375 4.075 24.1375 8.425 21.4375 11.125L20.5625 10.25C21.4125 9.4 21.4125 6.1 20.4375 5.25Z" fill="currentColor"/>
    </svg>
);

interface VRButtonProps {
  renderer: WebGLRenderer | null;
}

export const VRButton: React.FC<VRButtonProps> = ({ renderer }) => {
  const [message, setMessage] = useState('LOADING...');
  const [isSupported, setIsSupported] = useState(false);
  const [session, setSession] = useState<any | null>(null);

  useEffect(() => {
    const checkSupport = async () => {
      if ('xr' in navigator) {
        try {
          const supported = await (navigator.xr as any).isSessionSupported('immersive-vr');
          setIsSupported(supported);
          setMessage(supported ? 'ENTER VR' : 'VR NOT SUPPORTED');
        } catch (e) {
          setIsSupported(false);
          setMessage('VR NOT SUPPORTED');
        }
      } else {
        setIsSupported(false);
        setMessage('VR NOT SUPPORTED');
      }
    };
    checkSupport();
  }, []);

  const onSessionEnd = useCallback(() => {
    session?.removeEventListener('end', onSessionEnd);
    setSession(null);
    renderer?.xr.setSession(null);
    setMessage('ENTER VR');
  }, [session, renderer]);

  const onSessionStart = useCallback(async () => {
    if (renderer) {
      const sessionInit = { optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking', 'layers'] };
      const newSession = await (navigator.xr as any).requestSession('immersive-vr', sessionInit);
      setSession(newSession);
      renderer.xr.setSession(newSession);
      setMessage('EXIT VR');
      newSession.addEventListener('end', onSessionEnd);
    }
  }, [renderer, onSessionEnd]);

  const handleClick = () => {
    if (!isSupported || !renderer) return;
    if (session) {
      session.end();
    } else {
      onSessionStart();
    }
  };

  if (!isSupported) {
    return (
        <Button 
            disabled 
            variant="secondary"
            className="absolute bottom-4 right-4 z-10 cursor-not-allowed"
        >
            <VRIcon />
            {message}
        </Button>
    )
  }

  return (
    <Button 
        onClick={handleClick} 
        variant="secondary"
        className="absolute bottom-4 right-4 z-10"
    >
        <VRIcon />
        {message}
    </Button>
  );
};
