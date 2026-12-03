import { useEffect, type ReactNode } from "react";
import { content as c } from "./content";

type LinkProps = {
  href: string;
  children: ReactNode;
  product?: boolean;
  label?: string;
};

function A({ href, children, product, label }: LinkProps) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={product ? "link-product" : "link"}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex w-full flex-col gap-4" aria-label={title}>
      <h2 className="type m-0">{title}</h2>
      <div className="flex flex-col gap-4 pl-6">{children}</div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    document.title = c.siteTitle;
  }, []);

  const { intro, education, destinations, studio, collaborations, footer } = c;
  const { product } = education;

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[540px] flex-col px-6 pt-6 sm:px-8 sm:pt-8">
      <main className="flex w-full flex-col gap-12 pb-12 pt-0 sm:py-8">
        <p className="type-small m-0 text-black/50">{c.opening}</p>

        <div className="flex w-full flex-col gap-12">
          {/* Introduction */}
          <section className="flex w-full flex-col gap-4" aria-label="Introduction">
            <h1 className="type m-0">{intro.name}</h1>
            <div className="type flex flex-col gap-0 pl-6">
              <p className="m-0">{intro.role}</p>
              <p className="m-0 mt-4">{intro.credibility}</p>
              <p className="m-0 mt-4">
                {intro.socialsLead}{" "}
                {intro.socials.map((s, i) => (
                  <span key={s.label}>
                    <A href={s.href}>{s.label}</A>
                    {i < intro.socials.length - 1 ? ", " : "."}
                  </span>
                ))}
              </p>
            </div>
          </section>

          {/* Education */}
          <section className="flex w-full flex-col gap-4" aria-label={education.heading}>
            <h2 className="type m-0">{education.heading}</h2>
            <div className="flex flex-col gap-4 pl-6">
              <p className="type m-0">
                {education.lead}{" "}
                <A href={education.resources.href} product>
                  {education.resources.label}
                </A>
              </p>

              <article className="card" aria-label={`${product.label}: ${product.title}`}>
                <div className="flex w-full flex-1 flex-col gap-4 sm:w-auto">
                  <p className="type-small m-0 text-black/50">{product.label}</p>
                  <div className="type">
                    <p className="m-0">
                      <A href={product.href} product>
                        {product.title}
                      </A>
                    </p>
                    <p className="m-0 mt-[1.3em]">{product.lines[0]}</p>
                    <p className="m-0">{product.lines[1]}</p>
                    <p className="m-0 mt-[1.3em]">{product.note}</p>
                  </div>
                </div>

                <a
                  href={product.href}
                  className="book"
                  aria-label={`View ${product.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="book-back" aria-hidden="true">
                    <span className="book-pages" />
                  </span>
                  <span className="book-front type" aria-hidden="true">
                    <span className="book-rule" />
                    <span>
                      <span className="book-title block">{product.cover.title}</span>
                      <span className="book-author mt-2 block">{product.cover.author}</span>
                    </span>
                  </span>
                </a>
              </article>
            </div>
          </section>

          {/* Additional destinations */}
          <nav className="type pl-6" aria-label="Work">
            <p className="m-0">
              {destinations.work.lead}{" "}
              <A href={destinations.work.href}>{destinations.work.label}</A>
            </p>
          </nav>

          {/* Studio */}
          <Section title={studio.heading}>
            <p className="type m-0">
              {studio.lead} <A href={studio.link.href}>{studio.link.label}</A>. {studio.tail}
            </p>
          </Section>

          {/* Collaborations */}
          <Section title={collaborations.heading}>
            <p className="type m-0">
              {collaborations.lead}{" "}
              <A href={`mailto:${collaborations.email}`}>{collaborations.email}</A>{" "}
              {collaborations.tail}
            </p>
          </Section>
        </div>
      </main>

      <footer className="type-small mt-auto flex w-full items-center justify-between pb-8 pt-8 text-black/50">
        <p className="m-0">{footer.left}</p>
        <p className="m-0">{footer.right}</p>
      </footer>
    </div>
  );
}
