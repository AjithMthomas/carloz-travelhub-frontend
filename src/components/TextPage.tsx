import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

/** A plain reading page: privacy, terms, credits. */
export function TextPage({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader base="/" />
      <main id="main">
        <section id="top" className="pb-20 pt-[calc(var(--nav-h)+72px)] lg:pb-28">
          <div className="wrap">
            <div className="max-w-[46rem]">
              <h1 className="display h1">{title}</h1>
              <p className="lead mt-6">{lead}</p>
              <div className="prose-page mt-12">{children}</div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter base="/" />
    </>
  );
}
