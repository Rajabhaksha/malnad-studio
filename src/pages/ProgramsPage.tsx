import type { NavigateOptions, PageRoute } from '../types/navigation';
import { SiteImage } from '../components/SiteImage';

interface ProgramsPageProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

interface ProgramItem {
  id: string;
  icon: string;
  iconStyle: 'secondary' | 'accent';
  title: string;
  description: string;
  ctaLabel: string;
  inquirySubject: string;
}

const PROGRAMS: ProgramItem[] = [
  {
    id: 'campuses',
    icon: 'school',
    iconStyle: 'secondary',
    title: 'Rural school campuses',
    description:
      'Naturally ventilated classrooms built from compressed laterite blocks and bamboo trusses. Designed to stay cool through peak summer heat without mechanical air conditioning.',
    ctaLabel: 'Sponsor a classroom',
    inquirySubject: 'Sponsor a classroom — Rural school campuses',
  },
  {
    id: 'apprenticeships',
    icon: 'carpenter',
    iconStyle: 'accent',
    title: 'Artisan guild apprenticeships',
    description:
      'Six-month paid fellowships for village masons and carpenters covering lime plaster, joinery, and structural timber. Graduates lead regional builds at fair union wages.',
    ctaLabel: 'Support a fellow',
    inquirySubject: 'Support a fellow — Artisan guild apprenticeships',
  },
  {
    id: 'reading-rooms',
    icon: 'menu_book',
    iconStyle: 'secondary',
    title: 'Community reading rooms',
    description:
      'Solar-lit neighborhood libraries stocked with Kannada and English books for students and families. Open evenings and weekends as shared study halls.',
    ctaLabel: 'Inquire about libraries',
    inquirySubject: 'Inquire about libraries — Community reading rooms',
  },
  {
    id: 'research-lab',
    icon: 'science',
    iconStyle: 'accent',
    title: 'Local material research lab',
    description:
      'Open-source testing of regional soil mixes, natural waterproofing, and low-carbon lime mortars. Findings are published freely for public works engineers.',
    ctaLabel: 'Request research notes',
    inquirySubject: 'Request research notes — Local material research lab',
  },
];

export function ProgramsPage({ onNavigate }: ProgramsPageProps) {
  const handleProgramInquiry = (
    e: React.MouseEvent<HTMLAnchorElement>,
    inquirySubject: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate('contact', { inquirySubject });
  };

  return (
    <>
      {/* Page Header */}
      <section className="py-12 md:py-16 px-4 md:px-6 border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto flex flex-col gap-4">
          <span className="font-label text-label-md text-accent">Services &amp; Programs</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface max-w-3xl text-balance">
            Four core initiatives across architecture and craft
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Each program pairs climate-responsive design with paid local training so villages gain both lasting infrastructure and new livelihoods.
          </p>
        </div>
      </section>

      {/* 4 Programs Grid (2x2 on desktop, 1 column on mobile) */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-light-surface-container-low">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="p-6 md:p-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-4">
                <div
                  className={
                    program.iconStyle === 'secondary'
                      ? 'w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0'
                      : 'w-12 h-12 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0'
                  }
                >
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {program.icon}
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {program.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {program.description}
                </p>
              </div>
              <footer>
                <a
                  href="/contact"
                  onClick={(e) => handleProgramInquiry(e, program.inquirySubject)}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
                >
                  <span>{program.ctaLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Project Spotlight */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <SiteImage
              src="/src/assets/images/programs_library_1796477821201.jpg"
              alt="Bright rural community library interior with timber bookshelves and louvered windows"
              fallbackIcon="menu_book"
              fallbackLabel="Sringeri Community Reading Room"
              className="w-full h-64 md:h-80 object-cover rounded-lg border border-light-outline-variant shadow-sm"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-sm text-accent tabular-nums">
              Featured · Chikmagalur District
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Sringeri Community Reading Room
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Built in 14 weeks by 12 local artisans, this timber-louvered pavilion serves 180 students every week and runs entirely on rooftop solar.
            </p>
            <div className="pt-2">
              <a
                href="/contact"
                onClick={(e) =>
                  handleProgramInquiry(
                    e,
                    'Plan a similar project — Sringeri Community Reading Room'
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span>Plan a similar project</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
