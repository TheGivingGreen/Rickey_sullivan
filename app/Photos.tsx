import { useState, useRef } from "react";
import archive from "./archive.json";
export default function Photos({
  name,
  base,
  assets,
}: {
  name: string;
  base: string;
  assets: Record<string, string>;
}) {
  const photos: string[][] = archive[name as keyof typeof archive],
    count = photos.length;
  const [i, set] = useState(0),
    box = useRef<HTMLDialogElement>(null);
  const src = (k: string) => assets[k] || base + "/" + k + ".webp";
  const [key, credit, url] = photos[i];
  const move = (n: number) => set((v) => (v + n + count) % count);
  const controls = count > 1 && (
    <div className="steps">
      <button
        className="pill"
        aria-label="Previous photo"
        onClick={() => move(-1)}
      >
        ←
      </button>
      {i + 1} / {count}
      <button className="pill" aria-label="Next photo" onClick={() => move(1)}>
        →
      </button>
    </div>
  );
  return (
    <div className="photos">
      <button
        className="zoom"
        aria-label="Enlarge photo"
        onClick={() => box.current?.showModal()}
      >
        <img src={src(key)} alt={name} />
        <span className="pill">Enlarge ↗</span>
      </button>
      {controls}
      {count > 1 && (
        <div className="strip">
          {photos.map(([k], j) => (
            <button
              key={k}
              aria-label={"Photo " + (j + 1)}
              aria-pressed={i === j}
              onClick={() => set(j)}
            >
              <img src={src(k)} alt="" />
            </button>
          ))}
        </div>
      )}
      <small>
        {url ? (
          <a href={url} target="_blank" rel="noreferrer">
            {credit} ↗
          </a>
        ) : (
          credit
        )}
      </small>
      <dialog
        ref={box}
        aria-label={name}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <img src={src(key)} alt={name} />
        <div className="steps">
          {controls}
          <button className="pill" onClick={() => box.current?.close()}>
            Close ×
          </button>
        </div>
      </dialog>
    </div>
  );
}
