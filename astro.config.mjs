// @ts-check
import { defineConfig } from 'astro/config';

import preact from "@astrojs/preact";

// https://astro.build/config
export default defineConfig({
  // below is where I would add the netlify url if I had one
  // site: "netlify url"

  integrations: [preact()]
});