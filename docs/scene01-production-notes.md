# Scene 01 production notes (2026-12-23/24 WIB)

- ComfyUI installed in Colab T4; Wan 2.1 VACE 1.3B preview fp16 (wan2.1_vace_1.3B_preview_fp16.safetensors), UMT5-XXL fp8 scaled text encoder, Wan 2.1 VAE. Note: Wan 2.1 image-to-video proper is 14B; the 1.3B model that accepts a reference image in ComfyUI is VACE 1.3B, so that was used.
- Keyframe: reference/keyframes/scene01.webp (1152x2048). Prompt: prompts/scene01-image-to-video.txt, negative: prompts/negative.txt.
- First attempt 480x832, 81 frames, 20 steps, --lowvram: interrupted after ~26 min without finishing (T4 too slow at those settings).
- Successful clip: 384x672 (9:16), 81 frames at 16 fps (5.06 s, 85 frames incl. reference in WebP), 16 steps, cfg 6, shift 8, fp8 weight dtype, seed 12345, ~12.7 min on T4 (39 s/it). Three native clips to reach 15.3 s would take roughly 40 min of GPU time; instead the single clip was ping-pong looped (forward+reverse) and trimmed to 15.292 s for the final. This is an extension, not three separately generated clips.
- The VACE output starts from the photoreal keyframe and morphs to cartoon; the first 20 frames were dropped in the final mux so the final is consistently cartoon style. Motion is subtle; character consistency is imperfect (hair/face drift).
- SFX synthesized locally with numpy/ffmpeg (no external samples, no music): morning warung ambience (filtered pink noise), bird chirps (sine sweeps), chair scrapes (noise bursts at 7.15 s and 11.45 s), glass clinks (decaying sine partials).
- Voice lines (edge-tts +5%, silence-trimmed) placed at frames 0, 177, 281 (24 fps), 0.8 s gaps. Mix loudness normalized with ffmpeg loudnorm two-pass to about -16 LUFS, true peak -1.5 dBTP target.
- Final: scene01_final.mp4, 1080x1920 (upscaled from 384x672), 24 fps, 15.292 s, h264+aac. Wan clip: scene01_wan_clip.mp4, 384x672, 16 fps. Video and voice files are not committed to git.
- Scripts: scripts/comfy_wan_vace.py (ComfyUI API workflow), scripts/push-colab.py (push, token removed from remote after push).
