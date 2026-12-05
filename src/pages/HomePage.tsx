import type { NavigateOptions, PageRoute } from '../types/navigation';
import { SiteImage } from '../components/SiteImage';

interface HomePageProps {
  onNavigate: (route: PageRoute, options?: NavigateOptions) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <>
      {/* Centered Statement + Visual Hero */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
            Rural Architecture &amp; Craft Collective · Karnataka
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface max-w-3xl text-balance">
            Climate-resilient learning spaces built with local hands
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            We collaborate with village councils, local masons, and civic donors to design naturally cooled schools, libraries, and artisan workshops across the Western Ghats.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="/programs"
              onClick={(e) => handleLink(e, 'programs')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Explore our programs</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <a
              href="/about"
              onClick={(e) => handleLink(e, 'about')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-light-outline bg-light-surface-container-lowest text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Read our story</span>
            </a>
          </div>

          <div className="w-full pt-4">
            <SiteImage
              src="/src/assets/images/hero_courtyard_1796477820631.jpg"
              alt="Sunlit rural school courtyard pavilion built with laterite stone and bamboo trusses in Karnataka"
              fallbackIcon="foundation"
              fallbackLabel="Malnad Studio Courtyard Pavilion"
              className="w-full h-64 md:h-96 object-cover rounded-lg border border-light-outline-variant shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Organization Overview & Impact Numbers */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Honest materials, shared ownership
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Every Malnad Studio project begins by listening to teachers, parents, and elders in the village. Instead of trucking in concrete from distant cities, we train local building guilds in compressed laterite, lime plaster, and bamboo joinery—keeping project budgets inside the community.
            </p>
            <div className="pt-2">
              <a
                href="/about"
                onClick={(e) => handleLink(e, 'about')}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
              >
                <span>Meet the studio &amp; guilds</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums">
                14
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Village campuses built across four districts
              </span>
            </div>
            <div className="p-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-accent tabular-nums">
                380+
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Local masons and carpenters trained
              </span>
            </div>
            <div className="p-6 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-2">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums">
                2,400
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Rural students learning daily in cool spaces
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials / Impact Quotes */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Voices from the field
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xl">
                How educators and civic partners experience the spaces we build together.
              </p>
            </div>
            <a
              href="/programs"
              onClick={(e) => handleLink(e, 'programs')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded-sm"
            >
              <span>See all 4 programs</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <blockquote className="p-6 md:p-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-6">
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                “Even in April heat, our new laterite classrooms stay four degrees cooler than the old tin-roofed hall. Attendance in the afternoon session jumped within the first month.”
              </p>
              <footer className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-label text-label-md shrink-0">
                  KR
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">Kavitha Rao</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Headmistress, Thirthahalli Government High School
                  </p>
                </div>
              </footer>
            </blockquote>

            <blockquote className="p-6 md:p-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-6">
              <p className="font-body text-body-lg text-light-on-surface text-pretty">
                “Malnad Studio publishes every rupee spent on timber, wages, and transport. As a civic donor, seeing local artisans lead the construction gave us complete confidence.”
              </p>
              <footer className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center font-label text-label-md shrink-0">
                  SM
                </span>
                <div>
                  <p className="font-title text-title-md text-light-on-surface">Siddharth Menon</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Trustee, Sahyadri Civic Foundation
                  </p>
                </div>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </>
  );
}
