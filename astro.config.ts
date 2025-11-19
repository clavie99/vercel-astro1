import { defineConfig } from 'astro/config';
import edgeoneAdapter from "@edgeone/astro";

export default defineConfig({
  output: 'server',
  adapter: edgeoneAdapter()
});
