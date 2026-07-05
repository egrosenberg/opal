import { NextRequest } from "next/server";
import { getRouteParams } from "../options-transforms";
import { getRegistry } from "@db/services/audio/register/registry";
getRegistry();

export async function POST(request: NextRequest) {
  try {
    const { name, options } = await getRouteParams(request);

    switch (name) {
      case "test":
        await getRegistry().play();
        return Response.json({ data: "Success" });
      case "fade-out":
        await getRegistry().fadeOut();
        return Response.json({ data: null });
      case "skip": {
        await getRegistry().skip();
        return Response.json({ data: null });
      }
      default:
        throw new Error(`Unknown route: '${name}'`);
    }
  } catch (e) {
    const error = e as Error;
    return Response.json({ error: error.message }, { status: 400 });
  }
}
