"use client";

import { Image as ImageIcon, Warning } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

const VIEW = 376; // crop preview size (px)
const RING = 280; // circular crop guide (px)
const OUTPUT = 400; // exported avatar size (px)

type Props =
  | { status: "ready"; src: string; onCancel: () => void; onSave: (dataUrl: string) => void }
  | { status: "failed"; onCancel: () => void; onRetry: () => void };

/** "Crop your photo" / "Upload failed" dialog from the profile step. */
export function CropDialog(props: Props) {
  return (
    <Modal
      onClose={props.onCancel}
      labelledBy="crop-title"
      scrim="light"
      className="top-[160px] w-[calc(100%-32px)] max-w-[440px] gap-5 rounded-[20px] p-6 sm:p-8"
    >
      {props.status === "ready" ? <Cropper {...props} /> : <Failed {...props} />}
    </Modal>
  );
}

function Header({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <h2 id="crop-title" className="text-center font-inter text-[22px] font-bold leading-[26.6px] text-ink-800">
        {title}
      </h2>
      <p className="text-center font-inter text-[13px] leading-[15.7px] text-ink-600">{children}</p>
    </>
  );
}

function Actions({ onCancel, children }: { onCancel: () => void; children: React.ReactNode }) {
  return (
    <div className="flex w-full items-center gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="h-[45px] flex-1 font-inter text-sm font-medium leading-[16.9px] text-ink-600 hover:text-ink-900"
      >
        Cancel
      </button>
      <div className="w-[206px] max-w-[60%]">{children}</div>
    </div>
  );
}

function Failed({ onCancel, onRetry }: { onCancel: () => void; onRetry: () => void }) {
  return (
    <>
      <Header title="Upload failed">Check your connection and try again.</Header>
      <div className="flex aspect-square w-full flex-col items-center justify-center gap-3.5 rounded-xl bg-surface-warm">
        <span className="flex size-14 items-center justify-center rounded-full bg-white">
          <Warning size={28} className="text-ink-800" aria-hidden />
        </span>
        <p className="font-inter text-sm font-medium leading-[16.9px] text-ink-800">Upload failed</p>
      </div>
      <Actions onCancel={onCancel}>
        <Button fullWidth onClick={onRetry} className="font-inter font-medium">
          Try Again
        </Button>
      </Actions>
    </>
  );
}

function Cropper({ src, onCancel, onSave }: { src: string; onCancel: () => void; onSave: (url: string) => void }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [zoom, setZoom] = useState(1.25); // 1 = image covers the preview
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);

  const cover = natural ? Math.max(VIEW / natural.w, VIEW / natural.h) : 1;
  const scale = cover * zoom;
  const dispW = natural ? natural.w * scale : VIEW;
  const dispH = natural ? natural.h * scale : VIEW;

  // Keep the crop ring fully covered by the image.
  const clamp = (o: { x: number; y: number }) => {
    const maxX = Math.max(0, (dispW - RING) / 2);
    const maxY = Math.max(0, (dispH - RING) / 2);
    return { x: Math.min(maxX, Math.max(-maxX, o.x)), y: Math.min(maxY, Math.max(-maxY, o.y)) };
  };
  // Zooming out can leave the stored offset out of range; clamp on read.
  const pos = clamp(offset);

  function save() {
    const img = imgRef.current;
    if (!img || !natural) return;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = OUTPUT;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Source rect that sits under the ring.
    const size = RING / scale;
    const cx = natural.w / 2 - pos.x / scale;
    const cy = natural.h / 2 - pos.y / scale;
    ctx.drawImage(img, cx - size / 2, cy - size / 2, size, size, 0, 0, OUTPUT, OUTPUT);
    onSave(canvas.toDataURL("image/jpeg", 0.88));
  }

  return (
    <>
      <Header title="Crop your photo">For best results, use a PNG or JPG image at least 300 × 300px.</Header>
      <div
        className="relative aspect-square w-full cursor-grab touch-none select-none overflow-hidden rounded-xl bg-surface-warm active:cursor-grabbing"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { x: e.clientX, y: e.clientY, ox: pos.x, oy: pos.y };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const box = e.currentTarget.getBoundingClientRect();
          const k = VIEW / box.width; // preview may be narrower than 376 on phones
          setOffset(clamp({ x: drag.current.ox + (e.clientX - drag.current.x) * k, y: drag.current.oy + (e.clientY - drag.current.y) * k }));
        }}
        onPointerUp={() => (drag.current = null)}
      >
        <div className="absolute inset-0" style={{ containerType: "size" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- object URL of the user's local file */}
          <img
            ref={imgRef}
            src={src}
            alt="Photo to crop"
            draggable={false}
            onLoad={(e) => setNatural({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
            className="pointer-events-none absolute left-1/2 top-1/2 max-w-none origin-center"
            style={{
              width: `${(dispW / VIEW) * 100}cqw`,
              height: `${(dispH / VIEW) * 100}cqh`,
              transform: `translate(-50%, -50%) translate(${(pos.x / VIEW) * 100}cqw, ${(pos.y / VIEW) * 100}cqh)`,
            }}
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 aspect-square w-[74.47%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_2000px_rgba(0,0,0,0.3)]"
          />
        </div>
      </div>
      <div className="flex w-full items-center gap-3.5">
        <ImageIcon size={16} className="shrink-0 text-ink-800" aria-hidden />
        <input
          type="range"
          min={1}
          max={2}
          step={0.01}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          aria-label="Zoom"
          className="zoom-slider h-[18px] flex-1"
        />
        <ImageIcon size={20} className="shrink-0 text-ink-800" aria-hidden />
      </div>
      <Actions onCancel={onCancel}>
        <Button fullWidth onClick={save} disabled={!natural} className="font-inter font-medium">
          Save Photo
        </Button>
      </Actions>
    </>
  );
}
