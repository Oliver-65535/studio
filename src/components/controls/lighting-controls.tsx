import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export default function LightingControls() {
  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Adjust the lighting conditions in your scene.
      </p>
      <div className="space-y-3">
        <Label htmlFor="ambient">Ambient Light</Label>
        <Slider id="ambient" defaultValue={[50]} max={100} step={1} />
      </div>
      <div className="space-y-3">
        <Label htmlFor="directional">Directional Light</Label>
        <Slider id="directional" defaultValue={[80]} max={100} step={1} />
      </div>
    </div>
  );
}
