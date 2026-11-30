---
name: cartoon-production
description: Coordinate a complete animated story for the Cartoon Studio in this repository, from its scenario and storyboard through media generation and final assembly.
---

# Cartoon Studio Production

Use this skill when creating or revising a complete cartoon project in this game. The studio pipeline is defined in `src/data/cartoonStudio.ts` and `src/screens/CartoonStudio.tsx`.

## Production flow

Keep each project's scenario and media attached to that project. Work through the studio stages in order:

1. Define the project scenario, scene order, narration, and image and motion prompts. Use [cartoon-storyboard](../cartoon-storyboard/SKILL.md).
2. Generate and review a storyboard image for every scene. Use [cartoon-image-generation](../cartoon-image-generation/SKILL.md).
3. Write and generate narration audio for each scene. Use [cartoon-narration](../cartoon-narration/SKILL.md).
4. Generate a motion clip for every scene with the matching image, duration, and aspect ratio. Use [comfyui-video-generation](../comfyui-video-generation/SKILL.md).
5. Generate and review instrumental background music with the full film duration. Use [cartoon-music-generation](../cartoon-music-generation/SKILL.md).
6. Assemble clips, narration, captions, and music, then follow [cartoon-assembly](../cartoon-assembly/SKILL.md) for the final checks.

Do not mark a stage complete until its required asset is present and reviewed. Editing an upstream scene input invalidates the dependent approvals for that scene. Keep project media, narration timing, and scene order consistent throughout the pipeline.

## Project-specific continuity

For “La victoire de la région Lecture”, keep the established order: village approach to the castle, confrontation, direct victory in scene 3, the King returning home with his demons in scene 4, then the village celebration with no King in scene 5. Do not show the player-selected hero's identity; use only the approved back-facing silhouette in the opening scene. For other projects, follow their own scenario and character choices.
