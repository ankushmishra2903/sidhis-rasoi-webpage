import { MapPin, Clock, Phone, AlertTriangle, Instagram } from "lucide-react";
import logo from "@/assets/name_logo.png";

const Footer = () => {
  return (
    <footer className="bg-deep-plum text-soft-mauve">
      <div className="container mx-auto px-4 pt-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <img src={logo} alt="Sidhi's Rasoi" className="h-16 w-auto mb-3 brightness-0 invert opacity-90" />
            <p className="text-soft-mauve/70 text-sm leading-relaxed">
              Bringing the authentic flavors of Bihar to Raipur, Chhattisgarh.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-golden">
              <AlertTriangle className="w-4 h-4" />
              <span>Takeaway & Pickup Only</span>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-3 text-golden">Hours & Contact</h4>
            <div className="space-y-2 text-sm text-soft-mauve/70">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-golden" />
                <span>01:00 PM – 12:00 AM</span>
              </div>
              <p className="pl-6 text-terracotta font-medium">Tuesday Closed</p>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-golden" />
                <a href="tel:8889522235" className="hover:text-golden transition-colors">8889522235</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-golden" />
                <a href="https://maps.app.goo.gl/gcCLubG1SYmcQpkJ8" target="_blank" rel="noopener noreferrer"
                  className="hover:text-golden transition-colors">Get Directions</a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-3 text-golden">Order Online</h4>
            <div className="space-y-3">
              <a href="https://link.zomato.com/xqzv/rshare?id=12765453930563f4c" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-soft-mauve/10 hover:bg-soft-mauve/20 rounded-lg px-4 py-3 transition-colors">
                <span className="text-2xl">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/75/Zomato_logo.png"
                    alt="Zomato"
                    className="h-8 w-auto inline"
                  />
                </span>
                <div>
                  <p className="font-semibold text-soft-mauve text-sm">Zomato</p>
                  <p className="text-soft-mauve/50 text-xs">Delivery available</p>
                </div>
              </a>
              <a href="https://www.swiggy.com/direct/brand/746462?source=swiggy-direct&subSource=generic" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-soft-mauve/10 hover:bg-soft-mauve/20 rounded-lg px-4 py-3 transition-colors">
                <span className="text-2xl">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
                    alt="Swiggy"
                    className="h-8 w-auto inline"
                  />
                </span>
                <div>
                  <p className="font-semibold text-soft-mauve text-sm">Swiggy</p>
                  <p className="text-soft-mauve/50 text-xs">Delivery available</p>
                </div>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold mb-3 text-golden">Follow Us</h4>
            <div className="space-y-3">
              <a href="https://www.instagram.com/sidhisrasoi/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-soft-mauve/10 hover:bg-soft-mauve/20 rounded-lg px-4 py-3 transition-colors">
                <Instagram className="w-5 h-5 text-golden" />
                <div>
                  <p className="font-semibold text-soft-mauve text-sm">Instagram</p>
                  <p className="text-soft-mauve/50 text-xs">@sidhisrasoi</p>
                </div>
              </a>
              <a href="https://www.facebook.com/sidhisrasoi/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 bg-soft-mauve/10 hover:bg-soft-mauve/20 rounded-lg px-4 py-3 transition-colors">
                <svg className="w-5 h-5 text-golden" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <div>
                  <p className="font-semibold text-soft-mauve text-sm">Facebook</p>
                  <p className="text-soft-mauve/50 text-xs">Sidhi's Rasoi</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-soft-mauve/10 mt-8 px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-soft-mauve/80 text-xs text-center md:text-left">

            {/* Left */}
            <div className="pt-6 pb-0 md:pb-6">
              © {new Date().getFullYear()} Sidhi's Rasoi. All rights reserved. <br className="md:hidden" />
              <span className="opacity-70">FSSAI Lic: 20526079000213</span>
            </div>

            {/* Divider (only desktop) */}
            <div className="border-l border-b w-full md:w-0 border-soft-mauve/20 h-0 md:h-8"></div>

            {/* Right */}
            <div className="pb-6 pt-0 md:pt-6">
              Developed & Managed by <span className="font-medium text-soft-mauve">Ankush Mishra</span> <br className="md:hidden" />
              Phone:{" "}
              <a
                href="https://wa.me/917974704221"
                target="_blank"
                rel="noopener noreferrer"
                className="text-soft-mauve hover:underline"
              >
                +91 7974704221
              </a>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
