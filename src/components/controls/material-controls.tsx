import { Button } from "@/components/ui/button";
import { Paintbrush } from "lucide-react";

export default function MaterialControls() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Customize colors and textures of selected objects.
      </p>
       <div className="grid grid-cols-5 gap-2">
        <Button aria-label="color-1" variant="outline" className="h-10 w-10 p-0 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-1))' }}></Button>
        <Button aria-label="color-2" variant="outline" className="h-10 w-10 p-0 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-2))' }}></Button>
        <Button aria-label="color-3" variant="outline" className="h-10 w-10 p-0 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-3))' }}></Button>
        <Button aria-label="color-4" variant="outline" className="h-10 w-10 p-0 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-4))' }}></Button>
        <Button aria-label="color-5" variant="outline" className="h-10 w-10 p-0 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-5))' }}></Button>
      </div>
      <Button className="w-full" variant="secondary">
        <Paintbrush className="mr-2 h-4 w-4" /> Apply Texture
      </Button>
    </div>
  );
}
