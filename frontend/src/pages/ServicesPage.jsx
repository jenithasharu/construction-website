import { Link } from 'react-router-dom';
import ArrowIcon from '../components/ArrowIcon.jsx';
import residentialImage from '../assets/residential.jpg.jpg';
import villaImage from '../assets/villa.jpg.jpg';
import commercialImage from '../assets/commercial.jpg.jpg';
import renovationImage from '../assets/renovation.jpg.jpg';
import interiorImage from '../assets/interior.jpg.jpg';
import architectureImage from '../assets/architecture.jpg.jpg';

// Lists the services Northline can help with.
const services = [
  {
    title: 'Residential Construction',
    description: 'Thoughtful new homes, planned around your needs and built for everyday life.',
    image: residentialImage,
  },
  {
    title: 'Luxury Villa Construction',
    description: 'Distinctive villas shaped around your vision, with care in every detail.',
    image: villaImage,
  },
  {
    title: 'Commercial Building Construction',
    description: 'Practical, welcoming spaces designed to support your business.',
    image: commercialImage,
  },
  {
    title: 'Home Renovation',
    description: 'Give your home a fresh start while making the most of what you love.',
    image: renovationImage,
  },
  {
    title: 'Interior Design',
    description: 'Bring rooms together with considered finishes, materials, and details.',
    image: interiorImage,
  },
  {
    title: 'Architectural Planning',
    description: 'Turn early ideas into clear plans for a well-considered project.',
    image: architectureImage,
  },
];

// Shows a service card with its own project image.
function ServiceCard({ service, index }) {
  const number = String(index + 1).padStart(2, '0');

  return <article className="overflow-hidden border border-line bg-paper">
    <div className="relative aspect-[1.65] overflow-hidden bg-[#e9ede4]">
      <img className="h-full w-full object-cover" src={service.image} alt={`${service.title} project`} />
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
        {services.map((service, index) => <ServiceCard key={service.title} service={service} index={index} />)}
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
