import { useState } from 'react';
import { Link } from 'react-router-dom';
import ArrowIcon from '../components/ArrowIcon.jsx';
import residentialOne from '../assets/project-residential-1.jpg';
import residentialTwo from '../assets/project-residential-2.jpg';
import residentialThree from '../assets/project-residential-3.jpg';
import villaOne from '../assets/project-villa-1.jpg';
import villaTwo from '../assets/project-villa-2.jpg';
import villaThree from '../assets/project-villa-3.jpg';

const projects = [
  {
    category: 'Residential',
    location: 'Portland, Oregon',
    name: 'The Cedar House',
    description: 'A warm, light-filled home made for family life.',
    image: villaOne,
  },
  {
    category: 'Luxury Villa',
    location: 'Santa Barbara, California',
    name: 'Modern Terrace Villa',
    description: 'A contemporary villa built around a spacious outdoor terrace.',
    image: residentialOne,
  },
  {
    category: 'Residential',
    location: 'Bend, Oregon',
    name: 'Pine Ridge Home',
    description: 'A modern home shaped around its woodland setting.',
    image: villaTwo,
  },
  {
    category: 'Luxury Villa',
    location: 'Scottsdale, Arizona',
    name: 'Desert Garden Villa',
    description: 'An inviting villa with indoor and outdoor living.',
    image: residentialTwo,
  },
  {
    category: 'Residential',
    location: 'Boise, Idaho',
    name: 'Willow Creek House',
    description: 'A practical family home with room to grow.',
    image: villaThree,
  },
  {
    category: 'Luxury Villa',
    location: 'Palm Springs, California',
    name: 'Sierra Vista Villa',
    description: 'A bright, relaxed escape with thoughtful details.',
    image: residentialThree,
  },
];

const filters = ['All', 'Residential', 'Luxury Villa'];

// Shows a project photo and its key details.
function ProjectCard({ project }) {
  return <article className="overflow-hidden border border-line bg-paper">
    <div className="aspect-[1.65] overflow-hidden bg-[#e9ede4]">
      <img className="h-full w-full object-cover" src={project.image} alt={`${project.name} project`} />
    </div>
    <div className="flex min-h-[245px] flex-col p-[25px] max-[760px]:min-h-0 max-[760px]:p-[22px]">
      <span className="mb-3 self-start bg-[#e9ede4] px-3 py-[6px] text-[10px] font-bold uppercase tracking-[.12em] text-green">{project.category}</span>
      <p className="mb-2 text-[11px] text-muted">{project.location}</p>
      <h2 className="mb-2 font-display text-[21px] font-semibold leading-[1.25] tracking-[-.03em]">{project.name}</h2>
      <p className="mb-6 truncate text-[13px] leading-6 text-muted">{project.description}</p>
      <Link className="mt-auto inline-flex items-center gap-2 self-start border-b border-[#aebdb0] pb-[5px] text-[13px] font-bold text-green no-underline" to="/request-quote">Request a quote <ArrowIcon /></Link>
    </div>
  </article>;
}

// Shows projects and lets visitors filter by category.
export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return <main>
    <section className="bg-[#eef0e8] px-[max(10vw,32px)] pt-[75px] pb-[60px] max-[760px]:px-[26px] max-[760px]:pt-[58px] max-[760px]:pb-[42px]">
      <p className="eyebrow">Projects</p>
      <h1 className="mb-[22px] max-w-[760px] font-serif text-[clamp(44px,6vw,68px)] leading-[1.06] font-medium tracking-[-.045em]">A look at our work</h1>
      <p className="m-0 max-w-[580px] text-[15px] text-muted">Explore a selection of homes and villas shaped around the people who live in them.</p>
    </section>

    <section className="bg-paper px-[max(10vw,32px)] py-[80px] max-[760px]:px-[26px] max-[760px]:py-[55px]">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 className="m-0 font-serif text-[clamp(32px,4vw,46px)] leading-[1.15] font-medium tracking-[-.035em]">Built with care.</h2>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((filter) => <button
            className={`rounded-[3px] border px-4 py-[9px] text-[12px] font-semibold transition ${activeFilter === filter ? 'border-green bg-green text-white' : 'border-line bg-paper text-muted hover:text-ink'}`}
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >{filter}</button>)}
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
        {visibleProjects.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  </main>;
}
