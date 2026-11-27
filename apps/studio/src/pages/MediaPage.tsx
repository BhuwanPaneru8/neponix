import { useToast } from "../components/feedback.js";
import { Card, PageHeader } from "../components/ui.js";
import { ImageLibrary, ImageUpload } from "../editor/ImagePicker.js";

/** Image library (C-09): upload once, reuse in any lesson or question. */
export function MediaPage() {
  const toast = useToast();
  return (
    <div className="page">
      <PageHeader
        title="Media"
        subtitle="Images are resized into small WebP files for phones, and location data is removed. Add them to content from the editor's Image block."
      />
      <div className="stack stack--lg">
        <ImageUpload onUploaded={() => toast("Image uploaded")} />
        <Card title="Library" description="Most recent first">
          <ImageLibrary />
        </Card>
      </div>
    </div>
  );
}
