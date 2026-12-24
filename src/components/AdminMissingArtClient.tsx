"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CardTile, CARD_TILE_OVERLAY_CLASS, type CardData } from "@/components/CardTile";
import { CardDetailModal } from "@/components/CardDetailModal";
import { CollectionSearchInput } from "@/components/CollectionSearchInput";
import { FilterSelect, ProfessionFilter } from "@/components/CollectionFilters";
import { RARITY_STYLES, rarityLabelKey, familyLabelKey, type RarityKey } from "@/lib/game/rarityStyles";
import { useLocale } from "@/lib/i18n/LocaleContext";

const FAMILY_KEYS = ["SKILL", "BOSS", "HERO_NPC", "LOCATION", "ITEM", "WEAPON", "ARMOR", "LORE"];
const RARITY_KEYS = Object.keys(RARITY_STYLES) as RarityKey[];

interface MissingArt {
  cards: CardData[];
  total: number;
  hasMore: boolean;
}

export function AdminMissingArtClient() {
  const { t } = useLocale();
  const [filters, setFilters] = useState({ family: "", rarity: "", professions: [] as string[], q: "", page: 1 });
  // Bumped to refetch the list with unchanged filters.
  const [version, setVersion] = useState(0);
  const [data, setData] = useState<MissingArt | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [forbidden, setForbidden] = useState(false);
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);

  useEffect(() => {
    let ignore = false;
    const params = new URLSearchParams({ page: String(filters.page) });
    if (filters.family) params.set("family", filters.family);
    if (filters.rarity) params.set("rarity", filters.rarity);
    if (filters.professions.length) params.set("professions", filters.professions.join(","));
    if (filters.q) params.set("q", filters.q);

    fetch(`/api/admin/cards/missing-art?${params}`)
      .then(async (res) => {
        if (ignore) return;
        if (res.status === 403) {
          setForbidden(true);
          return;
        }
        if (!res.ok) throw new Error();
        const next = await res.json();
        if (ignore) return;
        setData(next);
        setFailed(false);
      })
      .catch(() => {
        if (!ignore) setFailed(true);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [filters, version]);

  function updateFilters(changes: Partial<typeof filters>) {
    setLoading(true);
    setFilters((prev) => ({ ...prev, page: 1, ...changes }));
  }

  // An illustration may just have been uploaded from the modal: the card then leaves the list.
  function closeCard() {
    setSelectedCard(null);
    setVersion((v) => v + 1);
  }

  if (forbidden) {
    return (
      <main className="py-10 text-neutral-400">
        {t("admin.forbidden")}{" "}
        <Link href="/" className="underline hover:text-neutral-200">
          {t("admin.backHome")}
        </Link>
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-6 py-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t("admin.missingArt.title")}</h1>
        <p role="status" className="text-sm text-neutral-400">
          {data ? t("admin.missingArt.count", { count: data.total }) : loading ? t("common.loading") : ""}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <FilterSelect
          label={t("collection.filter.familyLabel")}
          value={filters.family}
          onChange={(family) =>
            updateFilters({ family, professions: family === "SKILL" ? filters.professions : [] })
          }
        >
          <option value="">{t("collection.allFamilies")}</option>
          {FAMILY_KEYS.map((key) => (
            <option key={key} value={key}>
              {t(familyLabelKey(key))}
            </option>
          ))}
        </FilterSelect>
        <FilterSelect
          label={t("collection.filter.rarityLabel")}
          value={filters.rarity}
          onChange={(rarity) => updateFilters({ rarity })}
        >
          <option value="">{t("collection.allRarities")}</option>
          {RARITY_KEYS.map((key) => (
            <option key={key} value={key}>
              {t(rarityLabelKey(key))}
            </option>
          ))}
        </FilterSelect>
      </div>

      {filters.family === "SKILL" && (
        <ProfessionFilter
          selected={filters.professions}
          onToggle={(profession) =>
            updateFilters({
              professions: filters.professions.includes(profession)
                ? filters.professions.filter((p) => p !== profession)
                : [...filters.professions, profession],
            })
          }
        />
      )}

      <CollectionSearchInput value={filters.q} onChange={(q) => updateFilters({ q })} />

      <div role="alert" className="-mt-6">
        {failed && <p className="mt-6 text-sm text-red-400">{t("common.unknownError")}</p>}
      </div>

      {data && data.cards.length > 0 && (
        <ul role="list" className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {data.cards.map((card) => (
            <li key={card.cardId} className="relative">
              <button
                type="button"
                onClick={() => setSelectedCard(card)}
                aria-label={t("admin.missingArt.open", { title: card.title })}
                className={CARD_TILE_OVERLAY_CLASS}
              />
              <CardTile card={card} underOverlay />
            </li>
          ))}
        </ul>
      )}

      {data?.hasMore && (
        <button
          type="button"
          onClick={() => {
            if (!loading) updateFilters({ page: filters.page + 1 });
          }}
          aria-disabled={loading || undefined}
          className="self-center rounded border border-neutral-700 px-4 py-1.5 text-sm text-neutral-200 hover:border-neutral-500 aria-disabled:opacity-50"
        >
          {loading ? t("common.loading") : t("admin.missingArt.more")}
        </button>
      )}

      {selectedCard && <CardDetailModal card={selectedCard} onClose={closeCard} />}
    </main>
  );
}
