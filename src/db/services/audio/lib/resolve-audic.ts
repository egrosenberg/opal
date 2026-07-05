import Audic from "audic";
import sleep from "src/lib/sleep";

const TIMEOUT = 10000;

/**
 * Ensure an audic is resolved
 * @param audic
 * @returns
 */
export async function resolveAudic(audic: Audic) {
  if (!isNaN(audic?.duration)) return audic as Audic & AudioNode;
  const timeout = Date.now() + TIMEOUT;
  return new Promise<Audic & AudioNode>(async (resolve, reject) => {
    while (Date.now() < timeout) {
      if (!isNaN(audic?.duration)) resolve(audic as Audic & AudioNode);
      await sleep(50);
    }
    audic?.destroy();
    reject("Audic failed to load in time");
  });
}
