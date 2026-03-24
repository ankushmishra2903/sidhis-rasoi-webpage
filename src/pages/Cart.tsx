import { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowLeft, MapPin, Truck, ShoppingBag, Clock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const DELIVERY_CHARGE = 40;
const WHATSAPP_NUMBER = "918889522235";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart();
  const [step, setStep] = useState<"cart" | "checkout">("cart");
  const [name, setName] = useState("");
  const [orderType, setOrderType] = useState<"pickup" | "delivery">("pickup");
  const [address, setAddress] = useState("");
  const [time, setTime] = useState("");
  const [remark, setRemark] = useState("");

  const finalTotal = orderType === "delivery" ? totalPrice + DELIVERY_CHARGE : totalPrice;

  const handleOrder = () => {
    if (!name.trim()) return alert("Please enter your name");
    if (!time.trim()) return alert("Please select a time");
    if (orderType === "delivery" && !address.trim()) return alert("Please enter delivery address");

    let message = `🍽️ *New Order — Sidhi's Rasoi*\n\n`;
    message += `👤 *Name:* ${name}\n`;
    message += `📦 *Order Type:* ${orderType === "pickup" ? "Pickup" : "Delivery (Rapido Parcel)"}\n`;
    message += `⏰ *Time:* ${time}\n`;
    if (orderType === "delivery") message += `📍 *Address:* ${address}\n`;
    if (remark.trim()) message += `📝 *Remark:* ${remark}\n`;
    message += `\n--- *Items* ---\n`;
    items.forEach((ci) => {
      message += `• ${ci.item.name} × ${ci.quantity} = ₹${ci.item.price * ci.quantity}\n`;
    });
    message += `\n💰 *Subtotal:* ₹${totalPrice}`;
    if (orderType === "delivery") message += `\n🚚 *Delivery Charge:* ₹${DELIVERY_CHARGE} (via Rapido Parcel)`;
    message += `\n\n🧾 *Total:* ₹${finalTotal}`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
    clearCart();
    setStep("cart");
    setName(""); setAddress(""); setTime(""); setRemark("");
  };

  if (items.length === 0 && step === "cart") {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-display text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add some delicious Bihari dishes!</p>
          <Link to="/" className="brand-gradient text-primary-foreground px-6 py-3 rounded-xl font-semibold inline-block hover:opacity-90 transition-opacity">
            Browse Menu
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline text-sm mb-6">
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>

        {step === "cart" ? (
          <>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">Your Cart</h2>
            <div className="space-y-3 mb-6">
              {items.map((ci) => (
                <div key={ci.item.id} className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
                  <img src={ci.item.image} alt={ci.item.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-card-foreground text-sm truncate">{ci.item.name}</h3>
                    <p className="text-primary font-bold text-sm">₹{ci.item.price * ci.quantity}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-border rounded-lg overflow-hidden">
                      <button onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)} className="px-2 py-1 hover:bg-muted transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 py-1 text-sm font-medium">{ci.quantity}</span>
                      <button onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)} className="px-2 py-1 hover:bg-muted transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(ci.item.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-xl p-5">
              <div className="flex justify-between items-center text-lg font-bold text-foreground">
                <span>Subtotal</span>
                <span className="text-primary">₹{totalPrice}</span>
              </div>
              <button onClick={() => setStep("checkout")}
                className="w-full brand-gradient text-primary-foreground py-3 rounded-xl font-semibold mt-4 hover:opacity-90 transition-opacity">
                Proceed to Checkout
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-display text-2xl font-bold text-foreground mb-6">Confirm Order</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Your Name *</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name"
                  className="w-full border border-input rounded-lg px-4 py-2.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Order Type *</label>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => setOrderType("pickup")}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      orderType === "pickup" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
                    }`}>
                    <ShoppingBag className="w-4 h-4" /> Pickup
                  </button>
                  <button onClick={() => setOrderType("delivery")}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                      orderType === "delivery" ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
                    }`}>
                    <Truck className="w-4 h-4" /> Delivery
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  <Clock className="w-4 h-4 inline mr-1" /> Preferred Time *
                </label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)}
                  className="w-full border border-input rounded-lg px-4 py-2.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                <p className="text-xs text-muted-foreground mt-1">Open: 1:00 PM – 12:00 AM | Tuesday Closed</p>
              </div>

              {orderType === "delivery" && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    <MapPin className="w-4 h-4 inline mr-1" /> Delivery Address *
                  </label>
                  <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Enter full delivery address" rows={3}
                    className="w-full border border-input rounded-lg px-4 py-2.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                  <p className="text-xs text-terracotta font-medium mt-1">🛵 Delivery charge: ₹{DELIVERY_CHARGE} (via Rapido Parcel)</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Remarks (optional)</label>
                <textarea value={remark} onChange={(e) => setRemark(e.target.value)} placeholder="Any special instructions..." rows={2}
                  className="w-full border border-input rounded-lg px-4 py-2.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
              </div>

              <div className="bg-secondary/60 rounded-xl p-5 space-y-2">
                <h3 className="font-display font-semibold text-foreground">Order Summary</h3>
                {items.map((ci) => (
                  <div key={ci.item.id} className="flex justify-between text-sm text-muted-foreground">
                    <span>{ci.item.name} × {ci.quantity}</span>
                    <span>₹{ci.item.price * ci.quantity}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-2">
                  <div className="flex justify-between text-sm text-foreground">
                    <span>Subtotal</span><span>₹{totalPrice}</span>
                  </div>
                  {orderType === "delivery" && (
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Delivery (Rapido Parcel)</span><span>₹{DELIVERY_CHARGE}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg text-primary mt-1">
                    <span>Total</span><span>₹{finalTotal}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep("cart")}
                  className="flex-1 border border-border text-foreground py-3 rounded-xl font-medium hover:bg-muted transition-colors">← Back</button>
                <button onClick={handleOrder}
                  className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  </svg>
                  Order via WhatsApp
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Cart;
