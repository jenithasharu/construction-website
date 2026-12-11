import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ArrowIcon from '../components/ArrowIcon.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

const filters = ['All', 'Residential', 'Luxury Villa'];

// Shows a project photo and its key details.
function ProjectCard({ project }) {
  return <article className="overflow-hidden border border-line bg-paper">
    <div className="aspect-[1.65] overflow-hidden bg-[#e9ede4]">
      <img className="h-full w-full object-cover" src={project.imageUrl} alt={`${project.title} project`} />
    </div>
    <div className="flex min-h-[245px] flex-col p-[25px] max-[760px]:min-h-0 max-[760px]:p-[22px]">
      <span className="mb-3 self-start bg-[#e9ede4] px-3 py-[6px] text-[10px] font-bold uppercase tracking-[.12em] text-green">{project.category}</span>
      <p className="mb-2 text-[11px] text-muted">{project.location}</p>
      <h2 className="mb-2 font-display text-[21px] font-semibold leading-[1.25] tracking-[-.03em]">{project.title}</h2>
      <p className="mb-6 truncate text-[13px] leading-6 text-muted">{project.description}</p>
      <Link className="mt-auto inline-flex items-center gap-2 self-start border-b border-[#aebdb0] pb-[5px] text-[13px] font-bold text-green no-underline" to="/request-quote">Request a quote <ArrowIcon /></Link>
    </div>
  </article>;
}

// Shows projects and lets visitors filter by category.
export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Load project cards from the backend.
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/api/projects`)
      .then((response) => {
        if (!response.ok) throw new Error('Project request failed');
        return response.json();
      })
      .then((result) => { if (active) setProjects(result.projects || []); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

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
        {loading && <p className="col-span-full py-8 text-sm text-muted">Loading projects...</p>}
        {!loading && error && <p role="alert" className="col-span-full rounded border border-line bg-white px-5 py-6 text-sm text-muted">We couldn't load our projects right now. Please try again soon.</p>}
        {!loading && !error && visibleProjects.length === 0 && <p className="col-span-full rounded border border-line bg-white px-5 py-6 text-sm text-muted">{projects.length === 0 ? 'Our projects are being updated. Please check back soon.' : 'There are no projects in this category yet.'}</p>}
        {!loading && !error && visibleProjects.map((project) => <ProjectCard key={project._id || project.title} project={project} />)}
      </div>
    </section>
  </main>;
}
