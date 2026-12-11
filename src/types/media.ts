// 화면 크기 구분: v1 setting.js의 breakPointWidth()가 반환하던 값
export type Breakpoint = "mo" | "tb" | "pc";

// 화면 크기별 경로: { mo: "...", tb: "...", pc: "..." }
export type ResponsiveSrc = Record<Breakpoint, string>;
