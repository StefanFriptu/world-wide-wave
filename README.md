# Tortuga Bytes

The landing page for [tortugabytes.dev](https://tortugabytes.dev): a
minimalist site for Tortuga Bytes, a one-person software engineering company.

Built with Astro, Tailwind CSS v4 and a procedural WebGL2 raymarched coastal
scene, with no 3D engine dependencies.

## Development

Requires [Bun](https://bun.sh).

```sh
bun install
bun run dev      # local dev server
bun run build    # static build into dist/
bun run preview  # serve the build
bun test         # unit tests
```

Copy, experience and contact links live in `src/config/site.ts`.
