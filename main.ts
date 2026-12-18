// World's Worst Alarm Clock: Wake the Cat — copies the artwork to the output dir.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = existsSync(join(here, "alarm.jpg")) ? join(here, "alarm.jpg") : join(process.cwd(), "alarm.jpg");
const image = readFileSync(source);

if (image.length >= 1048576) throw new Error(`alarm.jpg too large: ${image.length} bytes`);
if (image[0] !== 0xff || image[1] !== 0xd8) throw new Error("alarm.jpg is not a JPEG");
if (image[image.length - 2] !== 0xff || image[image.length - 1] !== 0xd9)
  throw new Error("alarm.jpg is truncated (missing JPEG end marker)");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "entry.png");
writeFileSync(dest, image);

const written = readFileSync(dest);
if (!written.equals(image)) throw new Error("written entry.png differs from alarm.jpg");
console.log(`alarm.jpg -> entry.png (${image.length} bytes)`);
