import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  // One fixed string: same bytes on every run, no randomness, no timestamps.
  "THE MILO FORMULA: LOCK CHARACTER, SOUND & QUALITY. " +
  "CHARACTER LOCK: Milo = small orange tabby cat, big green eyes, blue knitted scarf. " +
  "Same sheet + ref image + seed 42 in every prompt, verbatim. " +
  "TOOLCHAIN: Midjourney v6 --ar 9:16 --seed 42 --style raw for stills; " +
  "Runway Gen-4 image-to-video, motion 5/10, slow push-in; " +
  "ElevenLabs for voices; CapCut 24fps edit. " +
  "WORKFLOW: sheet > stills > motion > voice > sound > edit > QC. " +
  "PROMPT TEMPLATE: [CHARACTER]+[ACTION]+[PLACE]+[LIGHT]+[STYLE]+seed 42. " +
  "SCENE PROMPTS: S1 'Milo walks alone in drizzle, lantern unlit, grey-blue light'; " +
  "S2 'lantern glows warm yellow, rain turns to sparkle, piano swells'; " +
  "S3 'Milo shares light with friends under one big umbrella, warm meow'. " +
  "SOUND LOCK: one voice per character; Milo warm meow, same ElevenLabs voice, pitch locked; " +
  "rain loop + piano 60bpm, music fades under dialogue. " +
  "QUALITY LOCK: 9:16, 24fps, Pixar-style 3D, soft warm lighting, smooth motion, " +
  "no flicker, consistent scarf/eyes; re-render drift.";

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
