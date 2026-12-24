import { NextResponse } from "next/server";
import { getSessionUser, assertAdmin } from "@/lib/session";
import { parseCollectionQuery } from "@/lib/game/collectionQuery";
import { listCardsWithoutArt } from "@/lib/game/missingArt";

/** Admin list of every card that has no illustration yet, whoever owns it. */
export async function GET(request: Request) {
  const me = await getSessionUser();
  try {
    if (!me) throw new Error("NOT_ADMIN");
    assertAdmin(me);
  } catch {
    return NextResponse.json({ error: "NOT_ADMIN" }, { status: 403 });
  }

  return NextResponse.json(await listCardsWithoutArt(parseCollectionQuery(new URL(request.url).searchParams)));
}
