import { Link } from "react-router-dom";
import { ShoppingCart, MapPin, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import logo from "@/assets/long_logo.png";
import CartDrawer from "@/components/CartDrawer";

const Header = () => {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Sidhi's Rasoi" className="h-12 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {/* <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">About Us</Link>
            <Link to="/menu" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Menu</Link> */}
           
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
