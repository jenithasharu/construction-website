import { Link } from 'react-router-dom';
import ArrowIcon from '../components/ArrowIcon.jsx';
import residentialImage from '../assets/residential.jpg.jpg';

// Shows a small icon for each company highlight.
function HighlightIcon({ type }) {
  const paths = {
    quality: <><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" /></>,
    timing: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>,
    trust: <><path d="m12 3 7 3v5c0 4.6-2.9 8-7 10-4.1-2-7-5.4-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  };

  return <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

// Introduces the company and what clients can expect.
export default function AboutPage() {
  return <main>
    <section className="grid grid-cols-2 items-center gap-[7vw] bg-[#eef0e8] px-[max(10vw,32px)] py-[75px] max-[760px]:grid-cols-1 max-[760px]:gap-8 max-[760px]:px-[26px] max-[760px]:py-[55px]">
      <div>
        <p className="eyebrow">About Northline</p>
        <h1 className="mb-[22px] max-w-[600px] font-serif text-[clamp(44px,6vw,68px)] leading-[1.06] font-medium tracking-[-.045em]">Good building starts with trust.</h1>
        <p className="m-0 max-w-[540px] text-[15px] leading-7 text-muted">We are a local construction team that believes a well-built space begins with listening. From first plans to the final details, we keep the process clear and treat every home as if it were our own.</p>
      </div>
      <div className="aspect-[1.25] overflow-hidden bg-[#e9ede4]">
        <img className="h-full w-full object-cover" src={residentialImage} alt="A finished Northline residential project" />
      </div>
    </section>

    <section className="bg-paper px-[max(10vw,32px)] py-[80px] max-[760px]:px-[26px] max-[760px]:py-[55px]">
      <div className="mb-9">
        <p className="eyebrow">What guides us</p>
        <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.15] font-medium tracking-[-.035em]">A better building experience.</h2>
      </div>
      <div className="grid grid-cols-3 gap-4 max-[760px]:grid-cols-1">
        <article className="border border-line bg-paper p-[26px]">
          <span className="mb-6 grid size-11 place-items-center rounded-full bg-[#e9ede4] text-green"><HighlightIcon type="quality" /></span>
          <h3 className="mb-2 font-display text-[20px] font-semibold">Quality</h3>
          <p className="m-0 text-[13px] leading-6 text-muted">We choose reliable materials and give the small details the same care as the big ones.</p>
        </article>
        <article className="border border-line bg-paper p-[26px]">
          <span className="mb-6 grid size-11 place-items-center rounded-full bg-[#e9ede4] text-green"><HighlightIcon type="timing" /></span>
          <h3 className="mb-2 font-display text-[20px] font-semibold">On-time delivery</h3>
          <p className="m-0 text-[13px] leading-6 text-muted">We plan each stage carefully and keep you informed as the work moves forward.</p>
        </article>
        <article className="border border-line bg-paper p-[26px]">
          <span className="mb-6 grid size-11 place-items-center rounded-full bg-[#e9ede4] text-green"><HighlightIcon type="trust" /></span>
          <h3 className="mb-2 font-display text-[20px] font-semibold">Trusted execution</h3>
          <p className="m-0 text-[13px] leading-6 text-muted">Our team takes responsibility for the work and communicates openly at every step.</p>
        </article>
      </div>
    </section>

    <section className="grid auto-rows-fr grid-cols-2 items-stretch gap-5 bg-[#e9ede4] px-[max(10vw,32px)] py-[80px] max-[760px]:grid-cols-1 max-[760px]:px-[26px] max-[760px]:py-[55px]">
      <article className="flex h-full flex-col rounded-[4px] border border-line bg-white p-[36px] shadow-[0_10px_30px_rgba(32,41,35,.06)] max-[760px]:p-[26px]">
        <p className="eyebrow">Our mission</p>
        <h2 className="mb-4 font-serif text-[32px] leading-tight font-medium tracking-[-.035em]">Make building feel clear.</h2>
        <p className="m-0 max-w-[440px] text-[14px] leading-7 text-muted">We bring good people, sound planning, and skilled work together to make each project feel considered from day one.</p>
      </article>
      <article className="flex h-full flex-col rounded-[4px] border border-line bg-white p-[36px] shadow-[0_10px_30px_rgba(32,41,35,.06)] max-[760px]:p-[26px]">
        <p className="eyebrow">Our vision</p>
        <h2 className="mb-4 font-serif text-[32px] leading-tight font-medium tracking-[-.035em]">Build places made to last.</h2>
        <p className="m-0 max-w-[440px] text-[14px] leading-7 text-muted">We want every space we create to serve its people well and bring lasting value to the community around it.</p>
      </article>
    </section>

    <section className="flex items-center justify-between gap-[25px] bg-green px-[max(10vw,32px)] py-[54px] text-white max-[760px]:items-start max-[760px]:flex-col max-[760px]:px-[26px] max-[760px]:py-[42px]">
      <div>
        <p className="mb-[10px] text-[10px] font-bold uppercase tracking-[.16em] text-lime">Have a project in mind?</p>
        <h2 className="m-0 font-serif text-[42px] leading-[1.15] font-medium tracking-[-.035em] max-[760px]:text-[37px]">Let’s build something lasting.</h2>
      </div>
      <Link className="inline-flex min-h-[52px] items-center justify-center gap-[23px] rounded-[3px] border border-paper bg-paper px-[22px] text-[14px] font-semibold text-green no-underline transition duration-200 hover:-translate-y-px hover:bg-[#e6ecdf]" to="/request-quote">Request a quote <ArrowIcon /></Link>
    </section>
  </main>;
}
