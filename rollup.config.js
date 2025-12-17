import typescript from "@rollup/plugin-typescript";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import postcss from "rollup-plugin-postcss";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pkg = require("./package.json");

export default {
  input: "src/React360Viewer.tsx",
  output: [
    {
      file: pkg.main,
      exports: "named",
      format: "esm",
      strict: false,
    },
  ],
  plugins: [
    resolve(),
    commonjs(),
    typescript({
      tsconfig: "./tsconfig.json",
      declaration: false,
    }),
    postcss({
      extensions: [".css"],
    }),
  ],
  external: ["react", "react-dom"],
};
