import { Link } from "react-router-dom";
import { ShoppingCart, Clock, MapPin, AlertTriangle, ArrowRight, Star, Quote, Instagram } from "lucide-react";
import { dishPages } from "@/data/menu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSlider from "@/components/HeroSlider";
import { Helmet } from "react-helmet";

const testimonials = [
  {
    name: "Rahul Mishra",
    rating: 5,
    text: "Best Litti Chokha I've had outside Bihar! The ghee litti takes me straight back to Patna. Authentic taste, amazing quality!",
    location: "Raipur",
  },
  {
    name: "Priya Sinha",
    rating: 5,
    text: "Finally found real Bihari food in Raipur. The Thekua is exactly like my grandmother used to make. Highly recommended!",
    location: "Raipur",
  },
  {
    name: "Amit Kumar",
    rating: 4,
    text: "Ordered for our family — the Family Pack was perfect. Chana Ghugni and Chura Matar were outstanding. Will order again!",
    location: "Raipur",
  },
  {
    name: "Sneha Verma",
    rating: 5,
    text: "The flavors are so authentic! Every bite of the Matar Ghugni reminded me of street food in Patna. Absolutely loved it.",
    location: "Raipur",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Bihari Food in Raipur | Sidhi's Rasoi</title>
        <meta name="description" content="Order authentic Bihari food in Raipur. Fresh Litti Chokha, Ghugni, Thekua available." />
      </Helmet>
      <Header />

      {/* Hero with Image Slider */}
      <section className="relative h-[85vh] min-h-[500px] overflow-hidden">
        <HeroSlider />

        {/* Content overlay */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-32 md:pb-40 pointer-events-none">
          {/* Info badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-6 pointer-events-auto animate-slide-up" style={{ animationDelay: "0.3s", opacity: 0 }}>
            <div className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-md px-4 py-2.5 rounded-full text-sm border border-primary-foreground/10 text-primary-foreground">
              <Clock className="w-4 h-4 text-golden" />
              <span>1 PM – 12 AM</span>
              <span className="w-1 h-1 rounded-full bg-primary-foreground/40" />
              <span>Tuesday Off</span>
            </div>
            <div className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-md px-4 py-2.5 rounded-full text-sm border border-primary-foreground/10 text-primary-foreground">
              <AlertTriangle className="w-4 h-4 text-golden" />
              <span>Takeaway & Pickup Only</span>
            </div>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4 pointer-events-auto animate-slide-up" style={{ animationDelay: "0.45s", opacity: 0 }}>
            <Link to="/menu"
              className="group relative golden-gradient px-8 py-3.5 rounded-xl font-bold text-foreground shadow-lg hover:shadow-golden/30 transition-all duration-300 hover:scale-105 flex items-center gap-2 overflow-hidden">
              <span className="relative flex z-10"><ShoppingCart className="w-4 h-4" /> &nbsp; Order Now</span>
              <div className="absolute inset-0 animate-shimmer opacity-50" />
            </Link>
            <a href="https://maps.app.goo.gl/gcCLubG1SYmcQpkJ8" target="_blank" rel="noopener noreferrer"
              className="bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20 px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-foreground/20 hover:border-golden/30 transition-all duration-300 hover:scale-105 flex items-center gap-2 text-primary-foreground">
              <MapPin className="w-4 h-4" /> Get Directions
            </a>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full">
            <path d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z" fill="hsl(var(--background))" />
          </svg>
        </div>
      </section>

      {/* Order Platforms */}
      <section className="container mx-auto px-4 -mt-6 relative z-50">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
          <a href="https://link.zomato.com/xqzv/rshare?id=12765453930563f4c" target="_blank" rel="noopener noreferrer"
            className="bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-3 card-hover">
            <span className="text-3xl">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/75/Zomato_logo.png"
                alt="Zomato"
                className="h-8 w-auto inline"
              />
            </span>
            <div>
              <p className="font-semibold text-card-foreground text-sm">Order on Zomato</p>
            </div>
          </a>
          <a href="https://www.swiggy.com/direct/brand/746462?source=swiggy-direct&subSource=generic" target="_blank" rel="noopener noreferrer"
            className="bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-3 card-hover">
            <span className="text-3xl">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
                alt="Swiggy"
                className="h-8 w-auto inline"
              />
            </span>
            <div>
              <p className="font-semibold text-card-foreground text-sm">Order on Swiggy</p>
            </div>
          </a>
        </div>
      </section>

      {/* Our Story */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="section-divider mb-8" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Sidhi's Rasoi</strong> was born out of a deep love for Bihar's rich culinary heritage.
              Far from home in Raipur, Chhattisgarh, we missed the authentic flavors of our motherland — the smoky aroma
              of litti roasting over coal, the earthy taste of chokha mashed with mustard oil, the sweetness of homemade thekua.
            </p>
            <p>
              Every dish at Sidhi's Rasoi is crafted with love, using the finest ingredients and time-honored cooking techniques.
              From our signature Litti Chokha to the crunchy Thekua — each bite is a journey back to Bihar.
            </p>
          </div>
          <Link to="/about" className="inline-flex items-center gap-2 text-primary font-medium mt-6 hover:underline">
            Read More About Us <ArrowRight className="w-4 h-4" />
          </Link>
          <div className="section-divider mt-8" />
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="bg-secondary/40 py-16">
        <div className="container text-center mx-auto px-4">
          <h2 className="font-display text-3xl font-bold mb-2 text-foreground">Our Signature Dishes</h2>
          <p className="text-muted-foreground mb-10">Discover the flavors of Bihar</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {dishPages.map((dish, i) => (
              <Link key={dish.slug} to={`/dish/${dish.slug}`}
                className="group bg-card border border-border rounded-xl overflow-hidden card-hover text-center animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="h-32 overflow-hidden">
                  <img src={dish.image} alt={dish.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                </div>
                <div className="p-3">
                  <h3 className="font-display font-semibold text-sm text-card-foreground">{dish.title}</h3>
                  <p className="text-xs text-primary flex items-center justify-center gap-1 mt-1">
                    Starting Form  <ArrowRight className="w-3 h-3" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
          
          <Link to="/menu" className="inline-flex  items-center gap-2 text-primary font-medium mt-6 hover:underline">
            Full Menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Customer Reviews */}
      {/* <section className="container mx-auto px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-center mb-2 text-foreground">What Our Customers Say</h2>
        <p className="text-center text-muted-foreground mb-10">Real reviews from our happy customers</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-5 card-hover relative animate-fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}>
              <Quote className="w-8 h-8 text-primary/15 absolute top-4 right-4" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-golden text-golden" />
                ))}
                {Array.from({ length: 5 - t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-border" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="border-t border-border pt-3">
                <p className="font-semibold text-card-foreground text-sm">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section> */}

      <section className="container mx-auto px-4 py-16">
  
  {/* Heading */}
  <div className="text-center mb-10">
    <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
      Customer Reviews
    </h2>
    <p className="text-muted-foreground">
      Rated by our happy customers ⭐
    </p>
  </div>

  {/* Reviews */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
    {testimonials.map((t, i) => (
      <div
        key={i}
        className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg transition-all duration-300 relative group"
      >
        {/* Quote icon */}
        <Quote className="w-8 h-8 text-primary/10 absolute top-4 right-4" />

        {/* User Info */}
        <div className="flex items-center gap-3 mb-3">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
            {t.name.charAt(0)}
          </div>

          <div>
            <p className="font-semibold text-sm text-foreground leading-none">
              {t.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.location}
            </p>
          </div>
        </div>

        {/* Stars */}
        <div className="flex gap-0.5 mb-2">
          {Array.from({ length: 5 }).map((_, j) => (
            <Star
              key={j}
              className={`w-4 h-4 ${
                j < t.rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Review */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-4">
          "{t.text}"
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs text-green-600 font-medium">
            ✔ Verified
          </span>
        </div>
      </div>
    ))}
  </div>
</section>

      <Footer />
    </div>
  );
};

export default Index;
