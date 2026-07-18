import Image from "next/image";
import { slot, resolveMedia } from "@/lib/media";
import { VideoLoop } from "./VideoLoop";
import { Play, ImageIcon } from "./icons";

/**
 * Renders the asset backing a media slot, or a labelled placeholder if the file
 * does not exist yet. Either way the box occupies the slot's exact aspect ratio,
 * so dropping a real file in later causes no layout shift.
 *
 * Server component — reads the filesystem at build time.
 */
export function Media({
  id,
  className = "",
  priority = false,
  sizes = "100vw",
  /** Overlay tint for media sitting behind text. */
  scrim = false,
  rounded = false,
}: {
  id: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  scrim?: boolean;
  rounded?: boolean;
}) {
  const m = slot(id);
  const resolved = resolveMedia(m);
  const shape = rounded ? "" : "rounded-none";

  return (
    <div
      className={`relative overflow-hidden bg-mist ${shape} ${className}`}
      style={{ aspectRatio: m.aspect }}
    >
      {resolved.src === null ? (
        <MediaPlaceholder
          label={m.label}
          kind={m.kind}
          width={m.width}
          height={m.height}
          note={m.note}
          id={m.id}
          optional={m.optional}
        />
      ) : m.kind === "video" ? (
        <VideoLoop sources={resolved.sources} poster={resolved.poster} />
      ) : (
        <Image
          src={resolved.src}
          alt={m.label}
          width={m.width}
          height={m.height}
          sizes={sizes}
          priority={priority}
          className="h-full w-full object-cover"
        />
      )}

      {scrim && (
        <div aria-hidden className="absolute inset-0 bg-paper/70" />
      )}
    </div>
  );
}

/**
 * Deliberately looks unfinished. It carries the slot id, the exact dimensions
 * to author against, and the art direction, so it doubles as the brief — and so
 * nobody mistakes it for a designed empty state and ships it.
 */
function MediaPlaceholder({
  id,
  label,
  kind,
  width,
  height,
  note,
  optional,
}: {
  id: string;
  label: string;
  kind: "image" | "video";
  width: number;
  height: number;
  note: string;
  optional?: boolean;
}) {
  return (
    <div className="absolute inset-0 flex flex-col justify-between border border-dashed border-line bg-mist p-4 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="text-eyebrow inline-flex items-center gap-1.5 text-accent-deep">
          {kind === "video" ? <Play size={14} /> : <ImageIcon size={14} />}
          {kind === "video" ? "Video slot" : "Image slot"}
          {optional ? " — optional" : ""}
        </span>
        <span className="text-eyebrow text-muted">
          {width}&times;{height}
        </span>
      </div>

      <div className="min-h-0">
        <p className="truncate text-base text-ink">{label}</p>
        <p className="mt-1 line-clamp-3 text-sm leading-snug text-muted">
          {note}
        </p>
      </div>

      {/* Not .text-eyebrow: that uppercases, and these paths are case-sensitive. */}
      <p className="truncate text-[0.625rem] tracking-[0.5px] text-muted">
        public/media/{id}.{kind === "video" ? "mp4" : "jpg"}
      </p>
    </div>
  );
}
