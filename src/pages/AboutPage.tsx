import { SiteImage } from '../components/SiteImage';

export function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="py-12 md:py-16 px-4 md:px-6 border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto flex flex-col gap-4">
          <span className="font-label text-label-md text-accent">Our Practice</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface max-w-3xl text-balance">
            Building civic spaces that belong to their landscape
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Malnad Studio is a non-profit architecture and craft collective uniting rural artisans, structural engineers, and community educators across Karnataka.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 md:py-16 px-4 md:px-6 bg-light-surface-container-low">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="p-6 md:p-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-4">
            <div className="w-11 h-11 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                flag
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">Our mission</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              To design and construct durable, passively cooled schools, libraries, and community workshops using locally quarried stone, reclaimed timber, and village-led labour—keeping skills and capital rooted in rural districts.
            </p>
          </article>

          <article className="p-6 md:p-8 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-4">
            <div className="w-11 h-11 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                visibility
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface">Our vision</h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              A rural Karnataka where every village has a dignified, climate-resilient gathering space, and where traditional building artisans are recognized as essential stewards of sustainable architecture.
            </p>
          </article>
        </div>
      </section>

      {/* How It Started Story Block */}
      <section className="py-12 md:py-16 px-4 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <SiteImage
              src="/src/assets/images/about_craft_1796477821409.jpg"
              alt="Local carpenters and masons shaping timber beams in an open-air village workshop"
              fallbackIcon="carpenter"
              fallbackLabel="Thirthahalli Artisan Workshop"
              className="w-full h-72 md:h-96 object-cover rounded-lg border border-light-outline-variant shadow-sm"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              How it started
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              In 2019, heavy monsoon rains damaged the roof of a small reading room in Thirthahalli. Rather than patching it with corrugated metal, three young architects teamed up with retired carpenter Narasimha Murthy and six village apprentices to rebuild the roof with bamboo trusses and Mangalore tiles.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Word traveled across neighbouring panchayats. What began as a single rainy-season repair grew into Malnad Studio—now a full-time practice running four community programs across Shivamogga, Chikmagalur, Uttara Kannada, and Mysuru.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-light-outline-variant">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-accent tabular-nums">2019</span>
                <span className="font-body text-body-sm text-light-on-surface">
                  First reading room in Thirthahalli
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-accent tabular-nums">2022</span>
                <span className="font-body text-body-sm text-light-on-surface">
                  Artisan Guild apprenticeship launched
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-accent tabular-nums">2025</span>
                <span className="font-body text-body-sm text-light-on-surface">
                  14th rural campus completed
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
