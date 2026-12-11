import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ArrowIcon from '../components/ArrowIcon.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

// Shows a service card with its own project image.
function ServiceCard({ service, index }) {
  const number = String(index + 1).padStart(2, '0');

  return <article className="overflow-hidden border border-line bg-paper">
    <div className="relative aspect-[1.65] overflow-hidden bg-[#e9ede4]">
      <img className="h-full w-full object-cover" src={service.imageUrl} alt={`${service.title} project`} />
    </div>
    <div className="flex min-h-[225px] flex-col p-[25px] max-[760px]:min-h-0 max-[760px]:p-[22px]">
      <span className="mb-4 text-[11px] font-bold tracking-[.12em] text-green">{number}</span>
      <h2 className="mb-3 font-display text-[21px] font-semibold leading-[1.25] tracking-[-.03em]">{service.title}</h2>
      <p className="mb-6 text-[13px] leading-6 text-muted">{service.description}</p>
      <Link className="mt-auto inline-flex items-center gap-2 self-start border-b border-[#aebdb0] pb-[5px] text-[13px] font-bold text-green no-underline" to="/request-quote">Request a quote <ArrowIcon /></Link>
    </div>
  </article>;
}

// Shows the service list and a link to start an enquiry.
export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load the services managed in the admin workspace.
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/services`)
      .then((response) => {
        if (!response.ok) throw new Error('Services are unavailable right now. Please try again soon.');
        return response.json();
      })
      .then((result) => { if (active) setServices(result.services || []); })
      .catch(() => { if (active) setError('We couldn’t load our services right now. Please try again soon.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return <main>
    <section className="bg-[#eef0e8] px-[max(10vw,32px)] pt-[75px] pb-[60px] max-[760px]:px-[26px] max-[760px]:pt-[58px] max-[760px]:pb-[42px]">
      <p className="eyebrow">Services</p>
      <h1 className="mb-[22px] max-w-[760px] font-serif text-[clamp(44px,6vw,68px)] leading-[1.06] font-medium tracking-[-.045em]">How we can help</h1>
      <p className="m-0 max-w-[580px] text-[15px] text-muted">From the first plan to the finishing touches, we bring care and clear communication to every project.</p>
    </section>

    <section className="bg-paper px-[max(10vw,32px)] py-[80px] max-[760px]:px-[26px] max-[760px]:py-[55px]">
      <div className="mb-9">
        <p className="eyebrow">What we do</p>
        <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.15] font-medium tracking-[-.035em]">Built around your project.</h2>
      </div>
      <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {loading && <p className="col-span-full py-8 text-sm text-muted">Loading services…</p>}
        {!loading && error && <p role="alert" className="col-span-full rounded border border-line bg-white px-5 py-6 text-sm text-muted">{error}</p>}
        {!loading && !error && services.length === 0 && <p className="col-span-full rounded border border-line bg-white px-5 py-6 text-sm text-muted">Our services are being updated. Please check back soon.</p>}
        {!loading && !error && services.map((service, index) => <ServiceCard key={service._id || service.title} service={service} index={index} />)}
      </div>
    </section>

    <section className="flex items-center justify-between gap-[25px] bg-green px-[max(10vw,32px)] py-[54px] text-white max-[760px]:items-start max-[760px]:flex-col max-[760px]:px-[26px] max-[760px]:py-[42px]">
      <div>
        <p className="mb-[10px] text-[10px] font-bold uppercase tracking-[.16em] text-lime">Ready to get started?</p>
        <h2 className="m-0 font-serif text-[42px] leading-[1.15] font-medium tracking-[-.035em] max-[760px]:text-[37px]">Tell us about your project.</h2>
      </div>
      <Link className="inline-flex min-h-[52px] items-center justify-center gap-[23px] rounded-[3px] border border-paper bg-paper px-[22px] text-[14px] font-semibold text-green no-underline transition duration-200 hover:-translate-y-px hover:bg-[#e6ecdf]" to="/request-quote">Request a quote <ArrowIcon /></Link>
    </section>
  </main>;
}
