import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, X, Instagram, ChevronLeft, ChevronRight } from "lucide-react";
import { dishPages, menuItems } from "@/data/menu";
import MenuCard from "@/components/MenuCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";

import littiPacks from "@/assets/litti-packs.png";
import littiRoasting from "@/assets/litti-roasting.png";
import littiPlate8 from "@/assets/litti-plate-8.jpg";
import littiPlate2 from "@/assets/litti-plate-2.jpg";
import thekuaPlate from "@/assets/thekua-plate.png";
import thekuaPackaging from "@/assets/thekua-packaging.png";
import matterGhuguni from "@/assets/matter-ghuguni.jpg";
import chanaGhuguni from "@/assets/chana-ghuguni.jpg";

// Gallery images per dish
const dishGallery: Record<string, string[]> = {
  "litti-chokha": [
    littiPacks,
    littiRoasting,
    littiPlate8,
    littiPlate2,
  ],
  thekua: [
    thekuaPlate,
    thekuaPackaging,
  ],
  "chana-ghugni": [
    chanaGhuguni,
  ],
  "matar-ghugni": [
    matterGhuguni,
  ],
  "chura-matar": [
  ],
};
const DishDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const dish = dishPages.find((d) => d.slug === slug);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  if (!dish) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">Dish Not Found</h1>
          <Link to="/" className="text-primary hover:underline">← Back to Home</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedItems = menuItems.filter((item) =>
    item.slug.includes(dish.slug)
  );

  const gallery = dishGallery[dish.slug] || [dish.image];
  const currentIndex = dishPages.findIndex((d) => d.slug === slug);
  const prevDish = currentIndex > 0 ? dishPages[currentIndex - 1] : null;
  const nextDish = currentIndex < dishPages.length - 1 ? dishPages[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={dish.image} alt={dish.title} className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 hero-gradient opacity-80" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-primary-foreground/5 animate-spin-slow" />
          <div className="absolute bottom-0 left-0 right-0">
            <svg viewBox="0 0 1440 60" fill="none" className="w-full"><path d="M0 30C360 60 720 0 1080 30C1260 45 1380 20 1440 30V60H0V30Z" fill="hsl(var(--background))" /></svg>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-4">
          <div className="animate-slide-up">
            <h1 className="font-display text-4xl md:text-6xl font-extrabold text-primary-foreground mb-3 drop-shadow-lg">{dish.title}</h1>
            <p className="text-primary-foreground/80 text-lg md:text-xl font-light">{dish.tagline}</p>
            <div className="h-[2px] w-24 mx-auto mt-4 rounded-full animate-shimmer" />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 py-12 max-w-3xl">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline text-sm mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-3">About {dish.title}</h2>
            <p className="text-muted-foreground leading-relaxed">{dish.description}</p>
          </div>

          <div className="bg-secondary/60 rounded-xl p-6 border-l-4 border-primary">
            <h3 className="font-display text-xl font-bold text-foreground mb-3">🌟 Why It's Famous</h3>
            <p className="text-muted-foreground leading-relaxed">{dish.whyFamous}</p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">📍 Origin</h3>
            <p className="text-muted-foreground">{dish.origin}</p>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="container mx-auto px-4 pb-12 max-w-4xl">
        <h2 className="font-display text-2xl font-bold text-foreground mb-4">📸 Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {gallery.map((img, i) => (
            <button key={i} onClick={() => setLightboxImg(img)}
              className="aspect-square rounded-xl overflow-hidden border-2 border-border hover:border-primary transition-all duration-300 card-hover group">
              <img src={img} alt={`${dish.title} photo ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
            </button>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-6 bg-secondary/60 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 border border-border">
          <div className="text-center sm:text-left">
            <p className="font-display font-semibold text-foreground">See more photos & videos on our social media!</p>
            <p className="text-muted-foreground text-sm">Follow us for daily updates, reels & behind-the-scenes</p>
          </div>
          <div className="flex gap-3">
            <a href="https://www.instagram.com/sidhisrasoi/" target="_blank" rel="noopener noreferrer"
              className="brand-gradient text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2">
              <Instagram className="w-4 h-4" /> Instagram
            </a>
            <a href="https://www.facebook.com/sidhisrasoi/" target="_blank" rel="noopener noreferrer"
              className="bg-card border border-border text-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-muted transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxImg && (
        <div className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}>
          <button className="absolute top-4 right-4 bg-background/80 p-2 rounded-full hover:bg-background transition-colors" onClick={(e) => { e.stopPropagation(); setLightboxImg(null); }}>
            <X className="w-6 h-6 text-foreground" />
          </button>
          {/* Prev/Next in lightbox */}
          <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/60 hover:bg-background/80 p-2 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); const idx = gallery.indexOf(lightboxImg); setLightboxImg(gallery[(idx - 1 + gallery.length) % gallery.length]); }}>
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/60 hover:bg-background/80 p-2 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); const idx = gallery.indexOf(lightboxImg); setLightboxImg(gallery[(idx + 1) % gallery.length]); }}>
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
          <img src={lightboxImg} alt={dish.title} className="max-w-full max-h-[85vh] rounded-xl object-contain animate-scale-in" />
          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/60 px-4 py-1.5 rounded-full text-sm text-foreground">
            {gallery.indexOf(lightboxImg) + 1} / {gallery.length}
          </div>
        </div>
      )}

      {/* Related Menu Items */}
      {relatedItems.length > 0 && (
        <section className="bg-secondary/40 py-12">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl font-bold text-center mb-6 text-foreground">Order {dish.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {relatedItems.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center max-w-3xl mx-auto">
          {prevDish ? (
            <Link to={`/dish/${prevDish.slug}`} className="flex items-center gap-2 text-sm text-primary hover:underline">
              <ArrowLeft className="w-4 h-4" /> {prevDish.title}
            </Link>
          ) : <div />}
          {nextDish ? (
            <Link to={`/dish/${nextDish.slug}`} className="flex items-center gap-2 text-sm text-primary hover:underline">
              {nextDish.title} <ArrowRight className="w-4 h-4" />
            </Link>
          ) : <div />}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DishDetail;
