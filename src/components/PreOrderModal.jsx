import { useState, useEffect } from "react";
import { X, MessageCircle, Minus, Plus } from "lucide-react";
import { BRAND, PRODUCTS } from "../data/amooraData";

export default function PreOrderModal({ isOpen, initialProduct, onClose }) {
  const [selectedId, setSelectedId] = useState(PRODUCTS[0].id);
  const [qty, setQty] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("Kurir Instan (Cooler Bag)");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (initialProduct) {
      setSelectedId(initialProduct.id);
    }
  }, [initialProduct]);

  if (!isOpen) return null;

  const product = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0];
  const total = product.price * qty;

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Halo Admin *${BRAND.name}*, saya ingin Pre-Order:`,
      ``,
      `• *Nama:* ${customerName || "-"}`,
      `• *Produk:* ${product.name}`,
      `• *Jumlah:* ${qty}x (${product.priceFormatted})`,
      `• *Estimasi Total:* Rp${total.toLocaleString("id-ID")}`,
      `• *Metode Pengiriman:* ${deliveryMethod}`,
    ];
    if (notes.trim()) {
      lines.push(`• *Catatan / Ucapan:* ${notes.trim()}`);
    }
    lines.push(``, `Mohon info slot jadwal PO terdekat ya. Terima kasih!`);

    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="shimmer-border relative w-full max-w-lg rounded-3xl bg-[#22140D] p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 cursor-pointer rounded-full border border-[#C89B6E]/25 p-2 text-[#EADBC8] transition hover:bg-[#331F14]"
          aria-label="Tutup"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="text-xs font-semibold tracking-[0.2em] text-[#C89B6E] uppercase">
          Pre-Order WhatsApp
        </span>
        <h3 className="font-display mt-1 text-3xl font-bold text-[#F7EFE6]">
          Pesan Amoora Segar
        </h3>
        <p className="mt-1 text-sm text-[#EADBC8]/75">
          Dipanggang segar setelah slot PO terkonfirmasi. Layanan admin{" "}
          {BRAND.adminHours}.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#DFB78C] uppercase">
              Pilih Produk
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PRODUCTS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer rounded-2xl border p-3 text-left transition ${
                      active
                        ? "border-[#DFB78C] bg-[#331F14] text-[#F7EFE6]"
                        : "border-[#C89B6E]/20 bg-[#160D08]/60 text-[#EADBC8]/75 hover:border-[#C89B6E]/45"
                    }`}
                  >
                    <div className="text-xs font-semibold leading-snug">
                      {item.name.replace(" (Single Serving)", "")}
                    </div>
                    <div className="mt-1 text-xs font-bold text-[#DFB78C]">
                      {item.priceFormatted}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#DFB78C] uppercase">
                Nama Pemesan
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Raisa"
                className="w-full rounded-xl border border-[#C89B6E]/25 bg-[#160D08] px-3.5 py-2.5 text-sm text-[#F7EFE6] placeholder:text-[#EADBC8]/35 focus:border-[#DFB78C] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#DFB78C] uppercase">
                Jumlah
              </label>
              <div className="flex items-center justify-between rounded-xl border border-[#C89B6E]/25 bg-[#160D08] px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="cursor-pointer rounded-lg p-1.5 text-[#DFB78C] hover:bg-[#331F14]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-semibold text-[#F7EFE6]">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="cursor-pointer rounded-lg p-1.5 text-[#DFB78C] hover:bg-[#331F14]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#DFB78C] uppercase">
              Metode Pengiriman
            </label>
            <select
              value={deliveryMethod}
              onChange={(e) => setDeliveryMethod(e.target.value)}
              className="w-full rounded-xl border border-[#C89B6E]/25 bg-[#160D08] px-3.5 py-2.5 text-sm text-[#F7EFE6] focus:border-[#DFB78C] focus:outline-none"
            >
              <option value="Kurir Instan (Cooler Bag)">
                Kurir Instan / Ojek Online (dengan Cooler Bag)
              </option>
              <option value="Ambil di Titik Pickup / Booth Bazaar">
                Ambil Langsung (Titik Pickup / Booth Bazaar)
              </option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium tracking-wider text-[#DFB78C] uppercase">
              Catatan / Pesan Kartu Ucapan (Opsional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Misal: Untuk hampers ulang tahun, tulis ucapan 'Happy Birthday!'..."
              className="w-full rounded-xl border border-[#C89B6E]/25 bg-[#160D08] px-3.5 py-2 text-sm text-[#F7EFE6] placeholder:text-[#EADBC8]/35 focus:border-[#DFB78C] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#C89B6E]/20 bg-[#160D08]/80 px-4 py-3">
            <span className="text-xs text-[#EADBC8]/75">Estimasi Total</span>
            <span className="font-display text-2xl font-bold text-[#DFB78C]">
              Rp{total.toLocaleString("id-ID")}
            </span>
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C89B6E] to-[#DFB78C] px-6 py-3.5 text-sm font-bold text-[#160D08] shadow-lg shadow-[#C89B6E]/25 transition hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" />
            Kirim Pesanan ke WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}

