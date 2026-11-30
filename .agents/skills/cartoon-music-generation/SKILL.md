---
name: cartoon-music-generation
description: Create and review instrumental background music for a Cartoon Studio project, sized to the completed film.
---

# Cartoon Music Generation

Create one instrumental bed that supports the whole cartoon without masking narration. Match the project's emotional arc and use a restrained arrangement under speech. Do not add lyrics, sung words, or competing dialogue.

Calculate the target from the assembled scene durations, including any clip tail beyond the narration. Inspect the active ComfyUI ACE-Step workflow and set its real duration input; a duration written only in the prompt does not control output length. After generation, measure the audio file, listen for abrupt starts or endings, and ensure it can cover the film without an audible cutoff. If the workflow returns a different duration, correct or regenerate the track before approval.
