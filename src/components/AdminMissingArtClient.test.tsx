import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "vitest-axe";
import { AdminMissingArtClient } from "./AdminMissingArtClient";
import { AXE_PAGE_OPTIONS, makeCard } from "@/test/l4-fixtures";

vi.mock("@/components/CardDetailModal", () => ({
  CardDetailModal: ({ card, onClose }: { card: { title: string }; onClose: () => void }) => (
    <button data-testid="modal" onClick={onClose}>
      {card.title}
    </button>
  ),
}));

let status = 200;
let body: unknown;
const listCalls = () =>
  vi.mocked(fetch).mock.calls.map(([url]) => String(url)).filter((url) => url.startsWith("/api/admin/cards/missing-art"));

beforeEach(() => {
  status = 200;
  body = { cards: [{ ...makeCard(1), cardId: "c1" }, { ...makeCard(2), cardId: "c2" }], total: 150, hasMore: true };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      const list = url.startsWith("/api/admin/cards/missing-art");
      return { ok: !list || status === 200, status: list ? status : 200, json: async () => (list ? body : {}) };
    }),
  );
});

describe("AdminMissingArtClient", () => {
  it("lists the cards with the total, without axe violations", async () => {
    const { container } = render(<AdminMissingArtClient />);
    expect(await screen.findByRole("button", { name: "Illustrer Card 1" })).toBeInTheDocument();
    expect(screen.getByText("150 carte(s) sans image")).toBeInTheDocument();
    expect(await axe(container, AXE_PAGE_OPTIONS)).toHaveNoViolations();
  });

  it("loads more, and goes back to the first page when a filter changes", async () => {
    const user = userEvent.setup();
    render(<AdminMissingArtClient />);
    await user.click(await screen.findByRole("button", { name: "Afficher plus" }));
    await waitFor(() => expect(listCalls().at(-1)).toContain("page=2"));
    await user.selectOptions(screen.getByLabelText("Rareté"), "MYTHIC");
    await waitFor(() => expect(listCalls().at(-1)).toBe("/api/admin/cards/missing-art?page=1&rarity=MYTHIC"));
  });

  it("refetches the list when the card is closed, so a card just illustrated leaves it", async () => {
    const user = userEvent.setup();
    render(<AdminMissingArtClient />);
    await user.click(await screen.findByRole("button", { name: "Illustrer Card 1" }));
    body = { cards: [{ ...makeCard(2), cardId: "c2" }], total: 1, hasMore: false };
    await user.click(screen.getByTestId("modal"));
    await waitFor(() => expect(screen.queryByRole("button", { name: "Illustrer Card 1" })).toBeNull());
  });

  it("is for admins only", async () => {
    status = 403;
    render(<AdminMissingArtClient />);
    expect(await screen.findByText("Réservé aux administrateurs.")).toBeInTheDocument();
  });
});
