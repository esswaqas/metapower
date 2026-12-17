import { waLink } from "../../lib/whatsapp";

export default function WhatsAppButton({ message, label = "Order on WhatsApp", className = "" }:
  { message: string; label?: string; className?: string }) {
  return (
    <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className={`mp-wa ${className}`}>
      <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M13.6 2.3A7.9 7.9 0 0 0 1.1 11.9L0 16l4.2-1.1a7.9 7.9 0 0 0 3.8 1h0a7.9 7.9 0 0 0 5.6-13.6zM8 14.5a6.6 6.6 0 0 1-3.4-.9l-.2-.1-2.5.6.7-2.4-.2-.3A6.6 6.6 0 1 1 8 14.5zm3.6-4.9c-.2-.1-1.2-.6-1.4-.6-.2-.1-.3-.1-.4.1l-.6.8c-.1.1-.2.2-.4.1a5.4 5.4 0 0 1-2.7-2.4c-.2-.3.2-.3.6-1.1.1-.1 0-.2 0-.3l-.6-1.5c-.2-.4-.3-.3-.4-.3h-.4a.7.7 0 0 0-.5.2 2.2 2.2 0 0 0-.7 1.6c0 1 .7 1.9.8 2 .1.1 1.4 2.2 3.5 3 1.3.6 1.8.6 2.5.5.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1z"/>
      </svg>
      {label}
    </a>
  );
}