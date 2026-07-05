import z from "zod";
import { fromZodError } from "zod-validation-error";
import { FADER_SHAPES } from "./types";
import { cos2, sin2 } from "@db/services/lib/math/trig";
import sleep from "src/lib/sleep";

const MAX_FADE = 20;

const schema = z.object({
  // Duration in seconds
  duration: z.number().lte(MAX_FADE),
  direction: z.enum(["in", "out"]),
  callback: z.function({
    input: [z.number()],
    output: z.promise(z.any()).or(z.any()),
  }),
  shape: z.enum(FADER_SHAPES).default("linear"),
});

type Options = z.input<typeof schema>;

export async function fade(options: Options) {
  try {
    const parsed = schema.parse(options);
    const duration = Math.floor(parsed.duration * 1000);
    const start = Date.now();
    const end = start + duration;

    // creating and storing out fade function in memory so we don't
    // have to go through if statement in each loop
    let fn: () => number;

    const fadeIn = parsed.direction === "in";

    switch (parsed.shape) {
      case "linear":
        fn = () => (fadeIn ? 0 : 1) - (Date.now() - start) / duration;
      // Default is s-curve
      default:
        if (fadeIn) {
          fn = () =>
            sin2(Math.sin(Math.PI / 2) * ((Date.now() - start) / duration));
        } else {
          fn = () =>
            cos2(Math.sin(Math.PI / 2) * ((Date.now() - start) / duration));
        }
    }

    // loop until fade completes
    while (Date.now() < end) {
      parsed.callback(fn());
      await sleep(10);
    }

    parsed.callback(parsed.direction === "in" ? 1 : 0);
  } catch (error) {
    if (error instanceof z.ZodError) throw fromZodError(error);
    throw error;
  }
}
