import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard = ({ item }: MenuCardProps) => {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(item, qty);
    setQty(1);
  };

  return (
    <div className="bg-card rounded-xl overflow-hidden card-hover border border-border">
      <div className="relative h-44 overflow-hidden">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute top-2 left-2">
          <span className="inline-flex items-center justify-center w-5 h-5 border-2 border-primary rounded-sm bg-primary/10">
            <span className="w-2 h-2 rounded-full bg-primary" />
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display font-semibold text-card-foreground text-sm leading-tight mb-1">{item.name}</h3>
        <p className="text-muted-foreground text-xs line-clamp-2 mb-3">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-primary text-lg">₹{item.price}</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-2 py-1 hover:bg-muted transition-colors">
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-2 py-1 hover:bg-muted transition-colors">
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <button onClick={handleAdd}
              className="brand-gradient text-primary-foreground px-4 py-1.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
