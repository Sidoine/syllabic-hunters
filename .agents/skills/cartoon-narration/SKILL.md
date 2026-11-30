---
name: cartoon-narration
description: Write and generate French narration for each Cartoon Studio scene, keeping voice files measurable and synchronized with clips.
---

# Cartoon Narration

Write natural French narration that advances the scene and matches the visible action. Keep each line short enough to fit the supported single-clip duration. Avoid adding action that the storyboard does not show, and preserve approved names and pronunciation.

Generate the narration audio with the repository's `generate-voice` skill and one consistent narrator profile. For a one-off scene, use its `--text`, `--name`, `--speaker`, and `--out-dir` options; the generator adds a prompt hash to the resulting WAV filename. Keep the resulting filename with the scene, or update the corresponding import in `src/data/cartoonStudio.ts` when changing a bundled default. The studio can also store a per-project audio upload. Listen for pronunciation, pacing, clipping, silence, and volume; regenerate any line that is unclear.

Measure the final WAV after generation and record that duration for the scene before preparing its video. The clip must cover the full narration. If the line exceeds the supported video duration, shorten the text or split the scene rather than cutting off the narration.
