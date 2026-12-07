/** Cartographic Editorial: a shop dossier that presents live business and offering data without invented social proof. */
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Compass, Map, MapPin, Phone, Star, Store, Tag } from "lucide-react";
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useShopItems, useShopReviews, useShops, shopToMap } from "@/hooks/useShops";
import { DEFAULT_CENTER, type Shop } from "@/data/catalog";

const fallbackImage = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1800&q=85";

export default function ShopDetails() {
  const { id } = useParams();
  const { shops, loading } = useShops();
  const shopRecord = shops.find((shop) => shop.id === id);
  const shop = useMemo<Shop | null>(() => shopRecord ? shopToMap(shopRecord, DEFAULT_CENTER[0], DEFAULT_CENTER[1]) : null, [shopRecord]);
  const { items, loading: itemsLoading } = useShopItems(id || null);
  const { reviews } = useShopReviews(id || null);
  const [selectedItem, setSelectedItem] = useState<(typeof items)[number] | null>(null);
  const selectedItemReviews = useMemo(
    () => (selectedItem ? reviews.filter((r) => r.item_id === selectedItem.id) : []),
    [reviews, selectedItem],
  );

  if (loading) return <main className="grid min-h-[calc(100vh-70px)] place-items-center"><div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" /></main>;
  if (!shop) return <main className="grid min-h-[calc(100vh-70px)] place-items-center px-5 text-center"><div><p className="atlas-label text-primary">Entry unavailable</p><h1 className="mt-2 font-display text-4xl">This place is not in the register.</h1><Link to="/explore" className="mt-5 inline-flex items-center gap-2 border border-foreground px-4 py-2 text-sm font-bold hover:bg-foreground hover:text-background"><ArrowLeft className="h-4 w-4" />Return to discovery</Link></div></main>;

  const latDisplay = Number(shop.lat || 0).toFixed(4);
  const lngDisplay = Number(shop.lng || 0).toFixed(4);

  return (
    <main className="contour-surface min-h-[calc(100vh-70px)]">
      <section className="relative overflow-hidden bg-[#102a31] text-white">
        <img src={shop.image || fallbackImage} alt={shop.name} className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102a31] via-[#102a31]/90 to-[#102a31]/30" />
        <div className="relative mx-auto max-w-[1440px] px-5 py-9 sm:px-8 lg:px-10 lg:py-14">
          <Link to="/explore" className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65 hover:text-[#7ed9ce]">
            <ArrowLeft className="h-3.5 w-3.5" />Back to the register
          </Link>
          <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="atlas-label text-[#7ed9ce]">{shop.category} / {shop.isSample ? "Sample listing" : `Entry ${String(shop.id || "").slice(0, 6).toUpperCase()}`}</p>
              <h1 className="mt-3 max-w-3xl font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.82] tracking-[-0.06em]">{shop.name}</h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/70">{shop.description || "This local business is building its listing details."}</p>
            </div>
            <div className="grid min-w-[230px] grid-cols-2 border border-white/15 bg-black/20 backdrop-blur-sm">
              <div className="p-4">
                <p className="atlas-label text-white/50">Status</p>
                <p className={`mt-2 text-sm font-bold ${shop.isOpen ? "text-[#7ed9ce]" : "text-white"}`}>{shop.isSample ? "Sample listing" : shop.isOpen ? "Open now" : "Closed"}</p>
              </div>
              <div className="border-l border-white/15 p-4">
                <p className="atlas-label text-white/50">Price level</p>
                <p className="mt-2 text-sm font-bold">{shop.priceLevel || "—"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-10 lg:py-14">
        <section>
          <div className="border-b border-border pb-5">
            <p className="atlas-label text-primary">The offerings</p>
            <h2 className="mt-2 font-display text-4xl tracking-[-0.04em]">From this storefront</h2>
          </div>
          {itemsLoading ? (
            <div className="grid min-h-52 place-items-center">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            </div>
          ) : items.length ? (
            <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2">
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="bg-card p-5 text-left transition hover:bg-muted/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <div className="mb-4 h-40 w-full overflow-hidden border border-border bg-muted">
                    <img src={item.image || shop.image || fallbackImage} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="atlas-label text-muted-foreground">Item {String(index + 1).padStart(2, "0")}</p>
                      <h3 className="mt-1 font-display text-2xl tracking-[-0.035em]">{item.name}</h3>
                    </div>
                    <span className="font-mono text-sm font-medium text-primary">
                      ₹{Number(item.price || 0).toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-3 min-h-10 text-sm leading-6 text-muted-foreground">
                    {item.description || "Description pending from the business."}
                  </p>
                  {item.is_popular && (
                    <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
                      <Tag className="h-3 w-3" />Popular selection
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-6 border border-dashed border-border bg-muted/25 p-8 text-sm text-muted-foreground">
              {shop.isSample ? "Sample listings do not include merchant offerings." : "This business has not added its current offerings yet."}
            </div>
          )}
        </section>

        <aside className="space-y-5">
          <div className="atlas-card p-5">
            <p className="atlas-label text-primary">Locate</p>
            <div className="mt-5 space-y-4">
              <p className="flex gap-3 text-sm font-semibold">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {shop.address}
              </p>
              <p className="flex gap-3 text-sm text-muted-foreground">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Coordinates: {latDisplay}, {lngDisplay}
              </p>
              {shop.phone && (
                <a href={`tel:${shop.phone}`} className="flex gap-3 text-sm font-bold text-foreground hover:text-primary">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {shop.phone}
                </a>
              )}
            </div>
            <Link to="/map" className="mt-6 flex items-center justify-between border border-border px-3 py-3 text-xs font-extrabold hover:border-primary hover:text-primary">
              <span className="flex items-center gap-2"><Map className="h-4 w-4" />Open full map</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="border border-primary/20 bg-primary/[0.06] p-5">
            <Store className="h-5 w-5 text-primary" />
            <h3 className="mt-4 font-display text-2xl">Own this place?</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Merchant access lets a business keep its listing, location, and offerings current.</p>
            <Link to="/merchant/auth" className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-primary">Merchant access <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </aside>
      </div>
      <Dialog open={Boolean(selectedItem)} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="sm:max-w-md">
          {selectedItem && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl tracking-[-0.03em]">{selectedItem.name}</DialogTitle>
              </DialogHeader>
              <div className="h-56 w-full overflow-hidden border border-border bg-muted">
                <img src={selectedItem.image || shop.image || fallbackImage} alt={selectedItem.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-lg font-semibold text-primary">
                  ₹{Number(selectedItem.price || 0).toFixed(2)}
                </span>
                {selectedItem.is_popular && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-primary">
                    <Tag className="h-3 w-3" />Popular selection
                  </span>
                )}
              </div>
              <p className="text-sm leading-6 text-muted-foreground">
                {selectedItem.description || "Description pending from the business."}
              </p>
              <div className="border-t border-border pt-4">
                <p className="atlas-label text-primary">Customer reviews ({selectedItemReviews.length})</p>
                {selectedItemReviews.length > 0 ? (
                  <div className="mt-3 max-h-48 space-y-3 overflow-y-auto pr-1">
                    {selectedItemReviews.map((rev) => (
                      <div key={rev.id} className="border border-border bg-muted/30 p-3">
                        <div className="flex items-center justify-between text-xs">
                          <strong className="text-foreground">{rev.author}</strong>
                          <span className="inline-flex items-center gap-1 font-mono text-primary">
                            <Star className="h-3 w-3 fill-current" />{rev.rating}/5
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-muted-foreground">No reviews for this item yet.</p>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
