'use client';
import { Button } from "@/components/ui/button";
import { Paintbrush } from "lucide-react";
import type { SceneControls } from "@/components/viewer/scene";

const colorVariables = ['--chart-1', '--chart-2', '--chart-3', '--chart-4', '--chart-5'];

export default function MaterialControls() {
  const handleColorClick = (colorVar: string) => {
    const colorValue = getComputedStyle(document.documentElement).getPropertyValue(colorVar).trim();
    if ((window as any).sceneControls) {
      ((window as any).sceneControls as SceneControls).changeCubeColor(`hsl(${colorValue})`);
    } else {
      console.warn("sceneControls not available on window object.");
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Customize colors and textures of selected objects.
      </p>
       <div className="grid grid-cols-5 gap-2">
        {colorVariables.map((colorVar, index) => (
          <Button 
            key={colorVar}
            aria-label={`color-${index + 1}`} 
            variant="outline" 
            className="h-10 w-10 p-0 rounded-full" 
            style={{ backgroundColor: `hsl(var(${colorVar}))` }}
            onClick={() => handleColorClick(colorVar)}
          ></Button>
        ))}
      </div>
      <Button className="w-full" variant="secondary">
        <Paintbrush className="mr-2 h-4 w-4" /> Apply Texture
      </Button>
    </div>
  );
}
