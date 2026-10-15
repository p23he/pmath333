import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const katexMacros = {
  '\\R': '\\mathbb{R}',
  '\\N': '\\mathbb{N}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\defeq': '\\stackrel{\\text{def}}{=}',
  '\\triangleleq': '\\overset{\\Delta}\\leq',
  '\\trianglegeq': '\\overset{\\Delta}\\geq',
  '\\emptyset': '\\varnothing',
  '\\epsilon': '\\varepsilon',
  '\\dist': '\\text{dist}',
  '\\diam': '\\text{diam }',
};

export default defineConfig({
  plugins: [
    mdx({
      include: '**/*.mdx',
      exclude: 'node_modules/**',
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { macros: katexMacros }]],
    }),
    react(),
  ],
});
