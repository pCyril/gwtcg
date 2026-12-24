import { prisma } from "@/lib/prisma";
import { COLLECTION_PAGE_SIZE, type CollectionQueryOptions } from "@/lib/game/collectionQuery";

/**
 * Cards of the whole corpus without any illustration, rarest first. `page` is
 * cumulative, like in queryCollection: everything from the top through that page.
 */
export async function listCardsWithoutArt({
  family,
  rarity,
  professions,
  search,
  page,
}: Pick<CollectionQueryOptions, "family" | "rarity" | "professions" | "search" | "page">) {
  const where = {
    ...(family ? { family } : {}),
    ...(rarity ? { rarity } : {}),
    ...(professions.length ? { profession: { in: professions } } : {}),
    wikiPage: {
      imageUrls: { isEmpty: true },
      ...(search ? { title: { contains: search, mode: "insensitive" as const } } : {}),
    },
  };

  const [cards, total] = await Promise.all([
    prisma.card.findMany({
      where,
      include: { wikiPage: true },
      // The Rarity enum is declared from COMMON to MYTHIC, and Postgres sorts enums in that order.
      orderBy: [{ rarity: "desc" }, { wikiPage: { title: "asc" } }, { id: "asc" }],
      take: page * COLLECTION_PAGE_SIZE,
    }),
    prisma.card.count({ where }),
  ]);

  return {
    cards: cards.map((card) => ({
      cardId: card.id,
      wikiPageId: card.wikiPageId,
      rarity: card.rarity,
      family: card.family,
      campaign: card.campaign,
      profession: card.profession,
      title: card.wikiPage.title,
      extract: card.wikiPage.extract,
      url: card.wikiPage.url,
      imageUrls: card.wikiPage.imageUrls,
      attributes: card.attributes,
    })),
    total,
    hasMore: cards.length < total,
  };
}
