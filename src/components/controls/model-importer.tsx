import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

export default function ModelImporter() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Import 3D models of furniture and fixtures. Supported formats: .gltf, .obj.
      </p>
      <Button className="w-full" variant="secondary">
        <Upload className="mr-2 h-4 w-4" /> Import Model
      </Button>
    </div>
  );
}
