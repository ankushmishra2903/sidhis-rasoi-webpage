import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { X } from "lucide-react";


const WhatsAppFloat: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [name, setName] = useState<string>("");
  const [query, setQuery] = useState<string>("");

  const phoneNumber: string = "918889522235"; // +91 included

  const handleSubmit = (): void => {
    if (!name.trim() || !query.trim()) {
      alert("Please fill all fields");
      return;
    }

    const message: string = `Hi Sidhi's Rasoi 👋\nName: ${name}\nQuery: ${query}`;
    const encodedMessage: string = encodeURIComponent(message);

    const url: string = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(url, "_blank");
  };

  return (
    <>
      {/* Floating Button */}
      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={() => setOpen(true)}
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all"
        >
          <FaWhatsapp size={30} />
        </button>
      </div>

      {/* Popup Form */}
      {open && (
        <div className="fixed bottom-20 right-5 w-72 bg-white shadow-xl rounded-xl p-4 z-50 animate-in fade-in slide-in-from-bottom-2">
          
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-sm">Chat with us</h3>
            <X
              className="cursor-pointer"
              onClick={() => setOpen(false)}
              size={18}
            />
          </div>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-2 rounded mb-2 text-sm outline-none focus:ring-2 focus:ring-green-400"
            value={name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setName(e.target.value)
            }
          />

          <textarea
            placeholder="Your Query"
            className="w-full border p-2 rounded mb-3 text-sm outline-none focus:ring-2 focus:ring-green-400 resize-none"
            rows={3}
            value={query}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setQuery(e.target.value)
            }
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-green-500 text-white py-2 rounded-full hover:bg-green-600 transition"
          >
            Send on WhatsApp
          </button>
        </div>
      )}
    </>
  );
};

export default WhatsAppFloat;