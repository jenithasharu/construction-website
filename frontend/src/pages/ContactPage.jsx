import { Link } from 'react-router-dom';
import ArrowIcon from '../components/ArrowIcon.jsx';

// Shows the contact details and a link to the enquiry form.
export default function ContactPage() {
  return <main className="bg-[#eef0e8] px-[max(10vw,32px)] py-[80px] max-[760px]:px-[26px] max-[760px]:py-[55px]">
    <section className="mx-auto max-w-[680px] rounded-[4px] border border-line bg-paper p-[36px] shadow-[0_10px_30px_rgba(32,41,35,.06)] max-[760px]:p-[24px]">
      <p className="eyebrow">Contact</p>
      <h1 className="mb-7 font-serif text-[clamp(36px,5vw,48px)] leading-[1.12] font-medium tracking-[-.04em]">Contact information</h1>
      <div className="divide-y divide-line [&>div]:py-4 [&>div:first-child]:pt-0 [&_span]:mb-1 [&_span]:block [&_span]:text-[10px] [&_span]:font-bold [&_span]:uppercase [&_span]:tracking-[.12em] [&_span]:text-muted [&_a]:text-[14px] [&_a]:text-ink [&_a]:no-underline [&_p]:m-0 [&_p]:text-[14px] [&_p]:leading-6">
        <div><span>Phone</span><a href="tel:+10000000000">+1 (000) 000-0000</a></div>
        <div><span>Email</span><a href="mailto:hello@example.com">hello@example.com</a></div>
        <div><span>WhatsApp</span><a href="https://wa.me/910000000000" target="_blank" rel="noreferrer">+91 00000 00000</a></div>
        <div><span>Office address</span><p>123 Builder Lane<br />Your Town, ST 00000</p></div>
      </div>
      <Link className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-[23px] rounded-[3px] border border-green bg-green px-[22px] text-[14px] font-semibold text-white no-underline transition duration-200 hover:-translate-y-px hover:bg-green-dark" to="/request-quote">Request a quote <ArrowIcon /></Link>
    </section>
  </main>;
}
