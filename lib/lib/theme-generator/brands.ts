import type { ColorRole } from "./types";

/** Seeds of the e-INFRA CZ palette; values mirror the :root block of lib_public/setup.css. */
const EINFRA_SEEDS: Record<ColorRole, string> = {
  neutral: "#625e76",
  primary: "#2f2557",
  secondary: "#d9d6e6",
  tertiary: "#d3eef3",
  info: "#7ecdf8",
  success: "#1cc16f",
  warning: "#f7ce5b",
  error: "#f65a4f",
};

export { EINFRA_SEEDS };
