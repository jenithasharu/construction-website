import EnquiryForm from '../components/EnquiryForm.jsx';

// Shows the enquiry form beside the contact details.
export default function ContactPage() {
  return <main>
    <section className="bg-[#eef0e8] px-[max(10vw,32px)] pt-[75px] pb-[60px] max-[760px]:px-[26px] max-[760px]:pt-[58px] max-[760px]:pb-[42px] [&>p:first-child]:mb-[18px] [&>p:first-child]:text-[10px] [&>p:first-child]:font-bold [&>p:first-child]:uppercase [&>p:first-child]:tracking-[.16em] [&>p:first-child]:text-green [&>h1]:mb-[22px] [&>h1]:max-w-[760px] [&>h1]:font-serif [&>h1]:text-[clamp(44px,6vw,68px)] [&>h1]:leading-[1.06] [&>h1]:font-medium [&>h1]:tracking-[-.045em] max-[760px]:[&>h1]:text-[49px] [&>p:last-child]:m-0 [&>p:last-child]:max-w-[580px] [&>p:last-child]:text-[15px] [&>p:last-child]:text-muted"><p className="eyebrow">Contact / Request a quote</p><h1>Request a quote</h1><p>Share a few details and we'll be in touch to talk through your project. The fields below are a starting point and can be tailored to your process.</p></section>
    <section className="grid grid-cols-[minmax(0,1.5fr)_minmax(240px,.72fr)] items-start gap-[5vw] px-[max(10vw,32px)] pt-[74px] pb-[100px] min-[761px]:max-[950px]:gap-[4vw] min-[761px]:max-[950px]:px-[6vw] max-[760px]:grid-cols-1 max-[760px]:gap-[25px] max-[760px]:px-5 max-[760px]:pt-[46px] max-[760px]:pb-[68px]">
      <EnquiryForm />
      <aside className="rounded-[4px] border border-line bg-paper p-[28px] max-[760px]:p-[23px]">
        <p className="eyebrow">Get in touch</p>
        <h2 className="mb-6 font-serif text-[30px] leading-[1.15] font-medium tracking-[-.035em]">Contact information</h2>
        <div className="divide-y divide-line [&>div]:py-4 [&>div:first-child]:pt-0 [&_span]:mb-1 [&_span]:block [&_span]:text-[10px] [&_span]:font-bold [&_span]:uppercase [&_span]:tracking-[.12em] [&_span]:text-muted [&_a]:text-[14px] [&_a]:text-ink [&_a]:no-underline [&_p]:m-0 [&_p]:text-[14px] [&_p]:leading-6">
          <div><span>Phone</span><a href="tel:+10000000000">+1 (000) 000-0000</a></div>
          <div><span>Email</span><a href="mailto:hello@example.com">hello@example.com</a></div>
          <div><span>WhatsApp</span><a href="https://wa.me/910000000000" target="_blank" rel="noreferrer">+91 00000 00000</a></div>
          <div><span>Office address</span><p>123 Builder Lane<br />Your Town, ST 00000</p></div>
        </div>
        <p className="mt-5 text-[11px] leading-5 text-[#808981]">Contact details shown are placeholder text.</p>
      </aside>
    </section>
  </main>;
}
