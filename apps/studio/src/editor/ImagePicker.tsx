import { IMAGE_MIME_TYPES, imageSrc, MAX_IMAGE_BYTES, type MediaAsset } from "@elearning/contracts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, UploadCloud } from "lucide-react";
import { type DragEvent, useEffect, useRef, useState } from "react";
import { api } from "../api/studio.js";
import { Button, ErrorNote, Field, Loading } from "../components/ui.js";

const MB = 1024 * 1024;

/** Checks a file before uploading, so authors get an instant, specific message. */
export function imageFileProblem(file: File): string | null {
  if (!(IMAGE_MIME_TYPES as readonly string[]).includes(file.type)) return "Use a JPEG, PNG or WebP image.";
  if (file.size > MAX_IMAGE_BYTES)
    return `The image is ${(file.size / MB).toFixed(1)} MB; the limit is 10 MB.`;
  return null;
}

/** Drop area or file chooser that uploads one image and reports the processed asset. */
export function ImageUpload({ onUploaded }: { onUploaded: (asset: MediaAsset) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const upload = useMutation({
    mutationFn: api.uploadImage,
    onSuccess: async (asset) => {
      await queryClient.invalidateQueries({ queryKey: ["images"] });
      onUploaded(asset);
    },
  });
  const take = (file: File | undefined) => {
    if (!file) return;
    const issue = imageFileProblem(file);
    setProblem(issue);
    if (!issue) upload.mutate(file);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setActive(false);
    take(e.dataTransfer.files[0]);
  };
  return (
    <div className="stack stack--sm">
      <button
        type="button"
        className="dropzone"
        data-active={active}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setActive(true);
        }}
        onDragLeave={() => setActive(false)}
        onDrop={onDrop}
        disabled={upload.isPending}
      >
        <span className="dropzone__icon">
          {upload.isPending ? <span className="spinner" /> : <UploadCloud size={22} aria-hidden />}
        </span>
        <strong>
          {upload.isPending ? "Uploading and optimising…" : "Drop an image here, or choose a file"}
        </strong>
        <span className="subtle">JPEG, PNG or WebP up to 10 MB. Location data is removed automatically.</span>
      </button>
      <input
        ref={input}
        type="file"
        accept={IMAGE_MIME_TYPES.join(",")}
        hidden
        onChange={(e) => {
          take(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      {problem ? <p className="error">{problem}</p> : null}
      <ErrorNote error={upload.error} />
    </div>
  );
}

/** Grid of recent images to reuse. */
export function ImageLibrary({ onPick }: { onPick?: (asset: MediaAsset) => void }) {
  const images = useQuery({ queryKey: ["images"], queryFn: api.images });
  if (images.isPending) return <Loading />;
  if (images.error) return <ErrorNote error={images.error} />;
  if (images.data.items.length === 0) return <p className="subtle">No images uploaded yet.</p>;
  return (
    <div className="media-grid">
      {images.data.items.map((asset) => {
        const tile = (
          <>
            <img
              src={imageSrc(asset.id, 480)}
              alt=""
              loading="lazy"
              width={asset.width ?? undefined}
              height={asset.height ?? undefined}
            />
            <span className="media-tile__meta">
              {asset.width}×{asset.height}
            </span>
          </>
        );
        return onPick ? (
          <button
            key={asset.id}
            type="button"
            className="media-tile"
            onClick={() => onPick(asset)}
            aria-label={`Use image ${asset.width}×${asset.height}`}
          >
            {tile}
          </button>
        ) : (
          <div key={asset.id} className="media-tile">
            {tile}
          </div>
        );
      })}
    </div>
  );
}

/** Dialog to upload or choose an image, then describe it. Alt text is required for screen readers. */
export function ImagePickerDialog({
  open,
  onClose,
  onInsert,
}: {
  open: boolean;
  onClose: () => void;
  onInsert: (image: { asset: MediaAsset; alt: string }) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [asset, setAsset] = useState<MediaAsset | null>(null);
  const [alt, setAlt] = useState("");
  useEffect(() => {
    if (open && dialog.current && !dialog.current.open) dialog.current.showModal?.();
    if (!open) {
      dialog.current?.close?.();
      setAsset(null);
      setAlt("");
    }
  }, [open]);
  if (!open) return null;
  return (
    <dialog
      ref={dialog}
      className="dialog"
      style={{ width: "min(720px, calc(100vw - 32px))" }}
      aria-labelledby="image-picker-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog__body">
        <h2 id="image-picker-title" className="dialog__title">
          <ImagePlus size={18} aria-hidden style={{ display: "inline", verticalAlign: "-3px" }} /> Add an
          image
        </h2>
        {asset ? (
          <div className="image-block" style={{ marginTop: "var(--space-3)" }}>
            <img
              src={imageSrc(asset.id, 480)}
              alt=""
              width={asset.width ?? undefined}
              height={asset.height ?? undefined}
            />
            <Field
              label="Describe the image"
              hint="Read aloud to students who cannot see it. Say what matters for the question."
            >
              <textarea rows={3} value={alt} onChange={(e) => setAlt(e.target.value)} autoFocus />
            </Field>
          </div>
        ) : (
          <div className="stack" style={{ marginTop: "var(--space-3)" }}>
            <ImageUpload onUploaded={setAsset} />
            <div className="subtle">Or reuse a recent image</div>
            <div style={{ maxHeight: 280, overflowY: "auto" }}>
              <ImageLibrary onPick={setAsset} />
            </div>
          </div>
        )}
      </div>
      <div className="dialog__footer">
        <Button onClick={onClose}>Cancel</Button>
        {asset ? <Button onClick={() => setAsset(null)}>Choose another</Button> : null}
        <Button
          variant="primary"
          disabled={!asset || !alt.trim()}
          onClick={() => asset && onInsert({ asset, alt: alt.trim() })}
        >
          Insert image
        </Button>
      </div>
    </dialog>
  );
}
