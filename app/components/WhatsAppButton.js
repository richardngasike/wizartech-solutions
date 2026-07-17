import { FaWhatsapp } from "react-icons/fa6";
import { CONTACT } from "../data";

export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${CONTACT.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}
