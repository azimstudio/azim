"use client";

const palettes = [
  { id: "amber", label: "Ámbar" },
  { id: "blue", label: "Azul" },
  { id: "slate", label: "Grafito" },
  { id: "red", label: "Rojo" },
];

function applyPalette(id: string) {
  const root = document.documentElement;
  root.dataset.palette = id;
  localStorage.setItem("palette", id);
}

export default function PalettePicker({ label }: { label: string }) {
  return (
    <div className="palette-picker" role="group" aria-label={label}>
      <span className="palette-title">{label}</span>
      {palettes.map((p) => (
        <button
          key={p.id}
          type="button"
          className="swatch"
          data-swatch={p.id}
          title={p.label}
          aria-label={p.label}
          onClick={() => applyPalette(p.id)}
        />
      ))}
    </div>
  );
}
