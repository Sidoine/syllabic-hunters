---
name: comfyui-video-generation
description: Generate or revise video clips with ComfyUI workflows, especially when clip duration must match narration or a storyboard frame.
---

# ComfyUI Video Generation

Use ComfyUI's actual workflow inputs to control clip duration and preserve the supplied storyboard. A duration written only in the text prompt does not change the model's frame count.

Use the repository helper before every generated clip:

```powershell
python .agents/skills/comfyui-video-generation/scripts/cartoon_video_check.py plan --image <storyboard-image> --narration-seconds <measured-audio-seconds>
python .agents/skills/comfyui-video-generation/scripts/cartoon_video_check.py verify --image <storyboard-image> --video <generated-clip.mp4> --narration-seconds <measured-audio-seconds>
```

The `plan` command reports the source dimensions, the nearest ComfyUI aspect-ratio preset, the duration value to enter, and MiniMax H3's expected frame-rounded output duration. Use ComfyUI's current slot listing to apply those values to the actual aspect-ratio and duration inputs; the helper does not assume node IDs or silently edit a workflow. Do not import a clip unless `verify` exits successfully. A failed check means regenerate with corrected slots.

## Workflow

1. Check the active ComfyUI server and available GPU memory before generation. Prefer the local free workflow when it can run on this machine. Do not switch to a paid API workflow without the user's explicit approval for that spend.
2. When the user provides storyboard images, choose an image-to-video workflow and set its first-frame input to the intended image. Use text-to-video only when there is no source frame to preserve.
3. Run `plan` on the source image and measured narration duration. Explicitly set the workflow's aspect-ratio slot to the reported preset; never rely on the template's default. For the current 16:9 storyboards, set `aspect_ratio` to `16:9 (Widescreen)` and choose dimensions at that ratio. Do not stretch or crop the storyboard frame to fit a default preset.
4. Inspect the selected template's notes and slots. Find the duration and aspect-ratio inputs from the current workflow instead of assuming fixed node addresses; ComfyUI templates can change their node and slot IDs.
5. Set the workflow's duration input to cover the narration, with a small ending margin. For MiniMax H3, target the narration duration plus about 0.5 seconds, respecting its 5–15 second range. If a narration exceeds the model limit, shorten it or split the scene before generation.
6. Put the desired action, camera movement, and visual continuity in the prompt, but do not treat prompt text as a substitute for setting the duration input. Avoid contradictory wording such as “3-second clip” when a longer duration is requested.
7. Generate one clip at a time when GPU memory is constrained. After generation, run `verify` to read the actual MP4 duration and encoded width and height. Confirm the duration covers the narration and the width-to-height ratio matches the source; regenerate with corrected workflow inputs if either check fails. Do not approve or import a file based on the requested ratio alone.

## MiniMax H3 duration

MiniMax H3 converts seconds into 24 fps frames and rounds upward to its 17-frame-block grid (`17k + 5`). The rendered file may therefore be slightly longer than the seconds value entered in ComfyUI. Check the output file's metadata instead of assuming that the entered value is the final duration.

For the current ComfyUI template, the duration input is inside a subgraph and may appear under an address such as `105.value_1` or `140.value_1`. These are examples only; always inspect the active template's slots and set the slot that represents duration in that fetched workflow.
