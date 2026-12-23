# Project rules

- Import newly updated floor-plan images through Lovable Assets JSON pointers so replacements receive unique URLs and do not reuse cached files.
- Explicitly export route-local values shared by head metadata and split page components so TanStack route splitting can resolve them.
- Keep the investment amount, and any validity dates when applicable, in a browser-safe data module with rule tests, so the displayed price has a single source of truth.
- Serve landscape video clips and their posters through Lovable Assets pointers; native inline video preserves the original framing and playback controls without another player dependency.