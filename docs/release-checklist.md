# Release checks

- Run npm test and npm run build using Node 22 (CI runtime).
- Verify home, tutorial and daily routes on desktop and a narrow mobile viewport.
- Type and edit a weighted answer; verify draft preview does not commit points.
- Switch dates rapidly; verify the final selected date owns the visible chain.
- Verify missing manifests show retry rather than creating incompatible legacy progress.
- Verify version 2, 3 and 4 puzzles retain their score direction and saved progress.
- Verify reset, hint limits, best restore, share, local statistics and reduced motion.
- Run the weighted benchmark before large answer-bank changes.

Browser automation and historical answer-bank snapshots remain follow-up work.
