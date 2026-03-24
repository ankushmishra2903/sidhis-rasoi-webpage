import { Clock, MapPin, Phone, AlertTriangle, Instagram, ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Banner */}
      <section className="relative bg-deep-plum py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
        </div>
        <div className="container mx-auto px-3 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-soft-mauve mb-3">About Sidhi's Rasoi</h1>
          <p className="text-golden text-lg font-medium">The Taste of Bihar in Raipur</p>
        </div>
      </section>

      {/* Our Story */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="section-divider mb-8" />
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">Our Story</h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Sidhi's Rasoi</strong> was born out of a deep love for Bihar's rich culinary heritage.
              Far from home in Raipur, Chhattisgarh, we missed the authentic flavors of our motherland — the smoky aroma
              of litti roasting over coal, the earthy taste of chokha mashed with mustard oil, the sweetness of homemade thekua.
            </p>
            <p>
              We realized that many Biharis and food lovers in Raipur shared the same longing. So we started
              <strong className="text-foreground"> Sidhi's Rasoi — The Taste of Bihar</strong> — a cloud kitchen dedicated to
              bringing the most authentic Bihari dishes to your doorstep, made with traditional recipes passed down through generations.
            </p>
            <p>
              Every dish at Sidhi's Rasoi is crafted with love, using the finest ingredients and time-honored cooking techniques.
              From our signature Litti Chokha (dry, fried, and ghee-loaded) to the crunchy Thekua, spicy Ghugni, and classic
              Chura Matar — each bite is a journey back to Bihar.
            </p>
            <p>
              We believe food is more than just sustenance — it's a bridge that connects us to our roots, our culture, and our memories.
              Every meal from Sidhi's Rasoi carries the warmth of a Bihari kitchen and the love of home-cooked food.
            </p>
          </div>
          <div className="section-divider mt-8" />
        </div>
      </section>

      {/* Info Cards */}
      <section className="bg-secondary/40 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-xl p-6 text-center card-hover">
              <Clock className="w-10 h-10 text-primary mx-auto mb-3" />
              <h3 className="font-display font-bold text-foreground mb-2">Opening Hours</h3>
              <p className="text-muted-foreground text-sm">01:00 PM – 12:00 AM</p>
              <p className="text-destructive font-medium text-sm mt-1">Tuesday Closed</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 text-center card-hover">
              <AlertTriangle className="w-10 h-10 text-golden mx-auto mb-3" />
              <h3 className="font-display font-bold text-foreground mb-2">Service Type</h3>
              <p className="text-muted-foreground text-sm">Takeaway & Pickup Only</p>
              <p className="text-muted-foreground text-sm mt-1">No Sitting Arrangement</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 text-center card-hover">
              <MapPin className="w-10 h-10 text-terracotta mx-auto mb-3" />
              <h3 className="font-display font-bold text-foreground mb-2">Location</h3>
              <p className="text-muted-foreground text-sm">Kushalpur Chowk, Raipur</p>
              <a href="https://maps.app.goo.gl/gcCLubG1SYmcQpkJ8" target="_blank" rel="noopener noreferrer"
                className="text-primary text-sm font-medium inline-flex items-center gap-1 mt-1 hover:underline">
                Get Directions <ArrowRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Social */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">Connect With Us</h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="https://www.instagram.com/sidhisrasoi/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-6 py-4 card-hover">
              <Instagram className="w-6 h-6 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-card-foreground text-sm">Instagram</p>
                {/* <p className="text-muted-foreground text-xs">@sidhisrasoi</p> */}
              </div>
            </a>
            <a href="https://www.facebook.com/sidhisrasoi/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-6 py-4 card-hover">
              <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <div className="text-left">
                <p className="font-semibold text-card-foreground text-sm">Facebook</p>
                {/* <p className="text-muted-foreground text-xs">Sidhi's Rasoi</p> */}
              </div>
            </a>
            <a href="tel:8889522235" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-6 py-4 card-hover">
              <Phone className="w-5 h-5 text-primary" />

              <div className="text-left">
                <p className="font-semibold text-card-foreground text-sm">Call Us</p>
                {/* <p className="text-muted-foreground text-xs">+91 8889522235</p> */}

              </div>
            </a>
            <a href="https://wa.me/918889522235?text=Hello, I'm interested in ordering!" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-6 py-4 card-hover">
              <FaWhatsapp className="w-5 h-5 text-primary" />

              <div className="text-left">
                <p className="font-semibold text-card-foreground text-sm">WhatsApp</p>
                {/* <p className="text-muted-foreground text-xs">+91 8889522235</p> */}

              </div>
            </a>
          </div>
          <h2 className="font-display text-3xl font-bold text-foreground mb-6">Order Online</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://link.zomato.com/xqzv/rshare?id=12765453930563f4c" target="_blank" rel="noopener noreferrer"
              className="bg-card border border-border rounded-xl px-5 py-4 flex items-center gap-3 card-hover">
              <span className="text-3xl">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/75/Zomato_logo.png"
                  alt="Zomato"
                  className="h-8 w-auto inline"
                />
              </span>
              <div className="text-left">
                <p className="font-semibold text-card-foreground text-sm">From Zomato</p>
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
              <div className="text-left">
                <p className="font-semibold text-card-foreground text-sm">From Swiggy</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
