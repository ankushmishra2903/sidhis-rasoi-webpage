import { Link } from "react-router-dom";
import { ShoppingCart, MapPin, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import logo from "@/assets/long_logo.png";
import CartDrawer from "@/components/CartDrawer";

import { useEffect } from "react";


const getLiveStatus = () => {
  const now = new Date();
  const day = now.getDay(); 
  const hours = now.getHours();

  // Tuesday Closed
  if (day === 2) {
    return { text: "Closed Today", color: "bg-red-500" };
  }

  // Open between 1PM - 12AM
  if (hours >= 13 && hours < 24) {
    // Closing soon (11PM - 12AM)
    if (hours >= 23) {
      return { text: "Closing Soon", color: "bg-yellow-500" };
    }

    return { text: "Open Now", color: "bg-green-500" };
  }

  return { text: "Closed", color: "bg-red-500" };
};


const Header = () => {
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const status = getLiveStatus();

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className={`w-full mx-auto px-4 py-1 flex items-center ${status.color} text-white justify-center`}>        
        <span className="text-sm font-semibold ">
          ● {status.text}
        </span>
      </div>
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Sidhi's Rasoi" className="h-12 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
           
            <button onClick={() => setCartOpen(true)}
              className="relative brand-gradient px-4 py-2 rounded-lg text-primary-foreground font-medium text-sm flex items-center gap-2 hover:opacity-90 transition-opacity">
              <ShoppingCart className="w-4 h-4" /> Cart
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-golden text-foreground text-xs flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
          </nav>

          <div className="flex md:hidden items-center gap-3">
            <button onClick={() => setCartOpen(true)} className="relative p-2">
              <ShoppingCart className="w-9 h-9 brand-gradient rounded text-white p-2" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </button>
            
          </div>
        </div>
      </header>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
};

export default Header;
