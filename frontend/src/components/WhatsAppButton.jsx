// Opens a WhatsApp chat in a new tab.
export default function WhatsAppButton() {
  return <a
    className="fixed right-6 bottom-6 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_18px_rgba(32,41,35,.22)] transition hover:-translate-y-1 hover:bg-[#1fb85a] focus:outline-none focus:ring-2 focus:ring-green focus:ring-offset-2 max-[760px]:right-4 max-[760px]:bottom-4"
    href="https://wa.me/910000000000"
    target="_blank"
    rel="noreferrer"
    aria-label="Chat with us on WhatsApp"
  >
    <svg className="size-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.87 9.87 0 0 0-8.42 15.02L2.3 21.5l4.6-1.2A9.86 9.86 0 1 0 12.04 2Zm0 17.92a8 8 0 0 1-4.08-1.12l-.3-.18-2.73.72.73-2.66-.2-.31a8.03 8.03 0 1 1 6.58 3.55Zm4.4-6.02c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.1 3.62.58.25 1.03.4 1.39.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  </a>;
}
