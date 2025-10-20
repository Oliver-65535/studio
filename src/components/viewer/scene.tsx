'use client'

import React, { useEffect, useRef, useState, useImperativeHandle } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { VRButton } from './vr-button';

export interface SceneControls {
  changeCubeColor: (color: string) => void;
}

interface SceneProps {
  setControls?: (controls: SceneControls) => void;
}

const Scene: React.FC<SceneProps> = ({ setControls }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [renderer, setRenderer] = useState<THREE.WebGLRenderer | null>(null);
  const cubeRef = useRef<THREE.Mesh>();

  const controls: SceneControls = {
    changeCubeColor: (color: string) => {
      if (cubeRef.current) {
        (cubeRef.current.material as THREE.MeshStandardMaterial).color.set(color);
      }
    },
  };

  if (setControls) {
      setControls(controls);
  }

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    const bgColor = getComputedStyle(document.documentElement).getPropertyValue('--card').trim();
    scene.background = new THREE.Color(`hsl(${bgColor})`);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(5, 5, 5);
    camera.lookAt(0, 0, 0);

    // Renderer
    const rendererInstance = new THREE.WebGLRenderer({ antialias: true });
    rendererInstance.setSize(currentMount.clientWidth, currentMount.clientHeight);
    rendererInstance.setPixelRatio(window.devicePixelRatio);
    rendererInstance.xr.enabled = true;
    currentMount.appendChild(rendererInstance.domElement);
    setRenderer(rendererInstance);

    // Controls
    const orbitControls = new OrbitControls(camera, rendererInstance.domElement);
    orbitControls.enableDamping = true;
    orbitControls.dampingFactor = 0.05;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0);
    directionalLight.position.set(5, 10, 7.5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);
    
    // Grid Helper
    const gridHelper = new THREE.GridHelper(50, 50);
    scene.add(gridHelper);
    
    // Floor
    const floorGeometry = new THREE.PlaneGeometry(50, 50);
    const floorMaterial = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.8 });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Sample Object
    const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({ color: new THREE.Color(`hsl(${primaryColor})`) });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.set(0, 0.5, 0);
    cube.castShadow = true;
    scene.add(cube);
    cubeRef.current = cube;

    // Animation loop
    const animate = () => {
      orbitControls.update();
      rendererInstance.render(scene, camera);
    };
    rendererInstance.setAnimationLoop(animate);

    // Handle resize
    const handleResize = () => {
      if (!currentMount) return;
      const { clientWidth, clientHeight } = currentMount;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      rendererInstance.setSize(clientWidth, clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      rendererInstance.setAnimationLoop(null);
      if (currentMount && rendererInstance.domElement) {
        currentMount.removeChild(rendererInstance.domElement);
      }
      rendererInstance.dispose();
      scene.traverse(object => {
          if (object instanceof THREE.Mesh) {
              if (object.geometry) object.geometry.dispose();
              if (Array.isArray(object.material)) {
                  object.material.forEach(mat => mat.dispose());
              } else if (object.material) {
                  object.material.dispose();
              }
          }
      });
    };
  }, [setControls]);

  return (
    <div ref={mountRef} className="w-full h-full rounded-lg overflow-hidden shadow-lg border">
      {renderer && <VRButton renderer={renderer} />}
    </div>
  );
};

export default Scene;
