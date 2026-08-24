export const theme = {
  colors: {
    background: "#F7F8FA",
    surface: "#FFFFFF",
    surfaceMuted: "#F1F2F5",
    border: "#E4E6EB",
    borderStrong: "#D3D6DD",
    text: "#16181D",
    textMuted: "#6B7080",
    textFaint: "#9498A4",
    accent: "#0F7B6C",
    accentSoft: "#E4F3F0",
    accentText: "#0B5C51",
    danger: "#C0392B",
    dangerSoft: "#FBEAE8",
    warning: "#B7791F",
    warningSoft: "#FBF3E4",
    positive: "#0F7B6C",
    negative: "#C0392B",
    chart: ["#0F7B6C", "#3B6FB6", "#B7791F", "#8E5DB0", "#C0392B", "#4A5568"],
  },
  font: {
    display: "'Manrope', 'Segoe UI', sans-serif",
    body: "'Inter', 'Segoe UI', sans-serif",
    mono: "'JetBrains Mono', 'Courier New', monospace",
  },
  radius: {
    sm: "6px",
    md: "10px",
    lg: "14px",
  },
  shadow: {
    sm: "0 1px 2px rgba(16, 20, 30, 0.06)",
    md: "0 4px 16px rgba(16, 20, 30, 0.08)",
    lg: "0 12px 32px rgba(16, 20, 30, 0.14)",
  },
  space: (n: number) => `${n * 4}px`,
  breakpoints: {
    mobile: "480px",
    tablet: "768px",
    laptop: "1080px",
  },
};

export type Theme = typeof theme;
