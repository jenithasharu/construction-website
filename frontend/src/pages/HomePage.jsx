import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero.jsx';
import ArrowIcon from '../components/ArrowIcon.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

// Shows a service preview card.
function ServiceCard({ service, index }) {
  return <article className="overflow-hidden border border-line bg-paper">
    <div className="aspect-[1.65] overflow-hidden bg-[#e9ede4]">
      <img className="h-full w-full object-cover" src={service.imageUrl} alt={`${service.title} project`} />
    </div>
    <div className="min-h-[190px] p-[24px] max-[760px]:min-h-0 max-[760px]:p-[22px]">
      <span className="text-[11px] font-bold tracking-[.12em] text-green">{String(index + 1).padStart(2, '0')}</span>
      <h3 className="mt-4 mb-2 font-display text-[20px] font-semibold leading-[1.25] tracking-[-.03em]">{service.title}</h3>
      <p className="m-0 text-[13px] leading-6 text-muted">{service.description}</p>
    </div>
  </article>;
}

// Shows a project preview card.
function ProjectCard({ project }) {
  return <article className="overflow-hidden border border-line bg-paper">
    <div className="aspect-[1.65] overflow-hidden bg-[#e9ede4]">
      <img className="h-full w-full object-cover" src={project.imageUrl} alt={`${project.title} project`} />
    </div>
    <div className="min-h-[205px] p-[24px] max-[760px]:min-h-0 max-[760px]:p-[22px]">
      <span className="mb-3 inline-block bg-[#e9ede4] px-3 py-[6px] text-[10px] font-bold uppercase tracking-[.12em] text-green">{project.category}</span>
      <p className="mb-2 text-[11px] text-muted">{project.location}</p>
      <h3 className="mb-2 font-display text-[20px] font-semibold leading-[1.25] tracking-[-.03em]">{project.title}</h3>
      <p className="m-0 truncate text-[13px] leading-6 text-muted">{project.description}</p>
    </div>
  </article>;
}

// Shows the home page sections below the hero.
export default function HomePage() {
  const [services, setServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState(false);
  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(false);

  // Load the latest service cards from the backend.
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/services`)
      .then((response) => {
        if (!response.ok) throw new Error('Service request failed');
        return response.json();
      })
      .then((result) => { if (active) setServices(result.services || []); })
      .catch(() => { if (active) setServicesError(true); })
      .finally(() => { if (active) setServicesLoading(false); });
    return () => { active = false; };
  }, []);

  // Load the latest project cards from the backend.
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/projects`)
      .then((response) => {
        if (!response.ok) throw new Error('Project request failed');
        return response.json();
      })
      .then((result) => { if (active) setProjects(result.projects || []); })
      .catch(() => { if (active) setProjectsError(true); })
      .finally(() => { if (active) setProjectsLoading(false); });
    return () => { active = false; };
  }, []);

  return <main>
    <Hero />

    <section className="grid grid-cols-2 items-center gap-[10vw] bg-paper px-[max(10vw,32px)] py-[85px] max-[760px]:grid-cols-1 max-[760px]:gap-5 max-[760px]:px-[26px] max-[760px]:py-[58px]">
      <div>
        <p className="eyebrow">A little about us</p>
        <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.15] font-medium tracking-[-.035em]">Good work begins with listening.</h2>
      </div>
      <div className="max-w-[500px] text-[15px] leading-7 text-muted">
        <p className="mt-0 mb-5">We take time to understand what matters to you, then bring care and clear communication to every part of the build.</p>
        <Link className="inline-flex items-center gap-1 border-b border-[#aebdb0] pb-[5px] text-[14px] font-bold text-green no-underline" to="/about">Learn more <ArrowIcon /></Link>
      </div>
    </section>

    <section className="bg-[#e9ede4] px-[max(10vw,32px)] py-[80px] max-[760px]:px-[26px] max-[760px]:py-[58px]">
      <div className="mb-9 flex items-end justify-between gap-5 max-[760px]:items-start max-[760px]:flex-col">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.15] font-medium tracking-[-.035em]">Room to make it yours.</h2>
        </div>
        <Link className="inline-flex items-center gap-1 border-b border-[#aebdb0] pb-[5px] text-[13px] font-bold text-green no-underline" to="/services">View all services <ArrowIcon /></Link>
      </div>
      <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {servicesLoading && <p className="col-span-full py-8 text-sm text-muted">Loading services…</p>}
        {!servicesLoading && servicesError && <p role="alert" className="col-span-full rounded border border-line bg-paper px-5 py-6 text-sm text-muted">We couldn’t load our services right now. Please try again soon.</p>}
        {!servicesLoading && !servicesError && services.length === 0 && <p className="col-span-full rounded border border-line bg-paper px-5 py-6 text-sm text-muted">Our services are being updated. Please check back soon.</p>}
        {!servicesLoading && !servicesError && services.slice(0, 3).map((service, index) => <ServiceCard key={service._id || service.title} service={service} index={index} />)}
      </div>
    </section>

    <section className="bg-paper px-[max(10vw,32px)] py-[80px] max-[760px]:px-[26px] max-[760px]:py-[58px]">
      <div className="mb-9">
        <p className="eyebrow">Why choose us</p>
        <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.15] font-medium tracking-[-.035em]">A steady team, from start to finish.</h2>
      </div>
      <div className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        <article className="border-t border-[#bdc8bc] pt-5"><span className="text-[11px] font-bold tracking-[.12em] text-green">01</span><h3 className="mt-3 mb-2 font-display text-[18px] font-semibold">Quality</h3><p className="m-0 text-[13px] leading-6 text-muted">Careful work and dependable materials at every stage.</p></article>
        <article className="border-t border-[#bdc8bc] pt-5"><span className="text-[11px] font-bold tracking-[.12em] text-green">02</span><h3 className="mt-3 mb-2 font-display text-[18px] font-semibold">On-time delivery</h3><p className="m-0 text-[13px] leading-6 text-muted">Clear plans help keep work moving and expectations aligned.</p></article>
        <article className="border-t border-[#bdc8bc] pt-5"><span className="text-[11px] font-bold tracking-[.12em] text-green">03</span><h3 className="mt-3 mb-2 font-display text-[18px] font-semibold">Trusted execution</h3><p className="m-0 text-[13px] leading-6 text-muted">A reliable team takes responsibility for each detail.</p></article>
        <article className="border-t border-[#bdc8bc] pt-5"><span className="text-[11px] font-bold tracking-[.12em] text-green">04</span><h3 className="mt-3 mb-2 font-display text-[18px] font-semibold">Clear communication</h3><p className="m-0 text-[13px] leading-6 text-muted">You stay informed as your project takes shape.</p></article>
      </div>
    </section>

    <section className="bg-[#e9ede4] px-[max(10vw,32px)] py-[80px] max-[760px]:px-[26px] max-[760px]:py-[58px]">
      <div className="mb-9 flex items-end justify-between gap-5 max-[760px]:items-start max-[760px]:flex-col">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.15] font-medium tracking-[-.035em]">Made to last.</h2>
        </div>
        <Link className="inline-flex items-center gap-1 border-b border-[#aebdb0] pb-[5px] text-[13px] font-bold text-green no-underline" to="/projects">View all projects <ArrowIcon /></Link>
      </div>
      <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {projectsLoading && <p className="col-span-full py-8 text-sm text-muted">Loading projects...</p>}
        {!projectsLoading && projectsError && <p role="alert" className="col-span-full rounded border border-line bg-paper px-5 py-6 text-sm text-muted">We couldn't load our projects right now. Please try again soon.</p>}
        {!projectsLoading && !projectsError && projects.length === 0 && <p className="col-span-full rounded border border-line bg-paper px-5 py-6 text-sm text-muted">Our projects are being updated. Please check back soon.</p>}
        {!projectsLoading && !projectsError && projects.slice(0, 3).map((project) => <ProjectCard key={project._id || project.title} project={project} />)}
      </div>
    </section>

    <section className="flex items-center justify-between gap-[25px] bg-green px-[max(10vw,32px)] py-[54px] text-white max-[760px]:items-start max-[760px]:flex-col max-[760px]:px-[26px] max-[760px]:py-[42px]">
      <div>
        <p className="mb-[10px] text-[10px] font-bold uppercase tracking-[.16em] text-lime">Have a project in mind?</p>
        <h2 className="m-0 font-serif text-[42px] leading-[1.15] font-medium tracking-[-.035em] max-[760px]:text-[37px]">Let's make a start.</h2>
      </div>
      <Link className="inline-flex min-h-[52px] items-center justify-center gap-[23px] rounded-[3px] border border-paper bg-paper px-[22px] text-[14px] font-semibold text-green no-underline transition duration-200 hover:-translate-y-px hover:bg-[#e6ecdf]" to="/request-quote">Request a quote <ArrowIcon /></Link>
    </section>
  </main>;
}
