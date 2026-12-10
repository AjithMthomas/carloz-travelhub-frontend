import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "out/**", "dist/**", "comp/**", "node_modules/**", "next-env.d.ts", "scripts/**", ".taste-skill/**", "shots/**", "design/**", ".impeccable/**"] },
];

export default config;
