---
name: cartoon-storyboard
description: Develop or revise a cartoon's scenario, scene sequence, narration, and image or motion descriptions for the game's Cartoon Studio.
---

# Cartoon Storyboard

Turn the project's premise into a clear sequence of drawable, animatable scenes. Keep the project summary in its own `CartoonProject.scenario` property and save per-scene narration, image prompt, and motion prompt on the matching scene.

For every scene, establish one location, one main action, and one emotional turn. Keep cause and effect clear between scenes. Write the image prompt for a single readable keyframe; write the motion prompt for one continuous shot that animates that keyframe. Avoid asking for several cuts, locations, or incompatible character expressions in one clip.

Keep narration concise enough for a single supported video clip. Measure the generated narration audio before choosing clip duration. Preserve established character designs and user-approved story changes. Do not reveal a player-selected hero's identity unless the user has chosen that character; use a back-facing silhouette only where the story calls for it.

For “La victoire de la région Lecture”, preserve the five-scene sequence in `src/data/cartoonStudio.ts`: village approach, confrontation, direct victory, King Chuuut returning home with his demons, and village celebration without the King.
