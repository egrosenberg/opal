import { NextRequest } from "next/server";
import { getRouteParams } from "../options-transforms";
import { database } from "@db/index";
import { tracks } from "@db/tables/tracks";

export async function GET(request: NextRequest) {
  try {
    const { name, options } = await getRouteParams(request);

    switch (name) {
      case "test":
        const db = database();
        await db
          .insert(tracks)
          .values({ path: "C:/_.mp3" })
          .onConflictDoNothing();

        const data = await db.select().from(tracks);

        return Response.json({ data });
      default:
        throw new Error(`Unknown route: '${name}'`);
    }
  } catch (e) {
    const error = e as Error;
    return Response.json({ error: error.message }, { status: 400 });
  }
}
