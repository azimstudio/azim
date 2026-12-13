"use client";

type Skin = {
  id: string;
  label: string;
  palette?: string;
};

const skins: Skin[] = [
  { id: "editorial", label: "Editorial" },
  { id: "console", label: "Consola", palette: "blue" },
  { id: "specimen", label: "Espécimen", palette: "red" },
  { id: "swiss", label: "Suizo", palette: "red" },
  { id: "academic", label: "Académico", palette: "blue" },
  { id: "geo", label: "Geológico", palette: "terracotta" },
  { id: "brutal", label: "Brutal", palette: "red" },
];

const palettes = [
  { id: "amber", label: "Ámbar" },
  { id: "blue", label: "Azul" },
  { id: "slate", label: "Grafito" },
  { id: "red", label: "Rojo" },
  { id: "green", label: "Verde" },
  { id: "violet", label: "Violeta" },
  { id: "cyan", label: "Cian" },
  { id: "terracotta", label: "Terracota" },
];

function applySkin(skin: Skin) {
  const root = document.documentElement;
  root.dataset.skin = skin.id;
  localStorage.setItem("skin", skin.id);
  if (skin.palette) {
    root.dataset.palette = skin.palette;
    localStorage.setItem("palette", skin.palette);
  }
}

function applyPalette(id: string) {
  const root = document.documentElement;
  root.dataset.palette = id;
  localStorage.setItem("palette", id);
}

export default function PreviewControls({
  styleLabel,
  colorLabel,
}: {
  styleLabel: string;
  colorLabel: string;
}) {
  return (
    <div className="preview-controls" role="group" aria-label={`${styleLabel} · ${colorLabel}`}>
      <div className="preview-row">
        <span className="preview-label">{styleLabel}</span>
        {skins.map((s) => (
          <button
            key={s.id}
            type="button"
            className="skin-btn"
            data-option={s.id}
            onClick={() => applySkin(s)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="preview-row">
        <span className="preview-label">{colorLabel}</span>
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
    </div>
  );
}
