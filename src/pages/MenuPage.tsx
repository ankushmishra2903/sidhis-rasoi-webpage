import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuCard from "@/components/MenuCard";
import { getMenuItemsByCategory } from "@/data/menu";
import { Helmet } from "react-helmet";

const MenuPage = () => {
  const categories = getMenuItemsByCategory();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Menu | Sidhi's Rasoi</title>
        <meta name="description" content="Explore our menu of authentic Bihari dishes like Litti Chokha, Chura Matar, Ghugni." />
      </Helmet>
      <Header />

      {/* Header */}
      <section className="bg-deep-plum py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-soft-mauve mb-2">Our Menu</h1>
          <p className="text-golden text-lg">Authentic Bihari Flavors</p>
        </div>
      </section>

      {/* Menu */}
      <section className="container mx-auto px-4 py-12">
        {Object.entries(categories).map(([category, items]) => (
          <div key={category} className="mb-12">
            <div className="section-divider mb-6" />
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">{category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ))}
      </section>

      <Footer />
    </div>
  );
};

export default MenuPage;
