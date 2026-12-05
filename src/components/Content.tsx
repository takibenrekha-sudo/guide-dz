import { GraduationCap, Layers, Globe, Pill, Presentation, Stethoscope, BookOpen } from "lucide-react";
import { CHAPTERS } from "../constants";

/* ---------- Chiffres clés ---------- */

const STATS = [
  { value: "1 500+", label: "DCI référencées" },
  { value: "4 000+", label: "spécialités" },
  { value: "26", label: "chapitres par spécialité" },
  { value: "322", label: "pages en grand format A4" },
];

export function Stats() {
  return (
    <section aria-label="Chiffres clés" className="border-y border-line bg-white">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-line lg:grid-cols-4 xl:border-x xl:border-line">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse bg-white px-5 py-8 sm:px-8 sm:py-10">
            <dt className="mt-2 text-sm text-muted">{s.label}</dt>
            <dd className="font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Anatomie d'une fiche ---------- */

const COLUMNS = ["DCI", "Nom de marque", "Forme", "Dosage", "Conditionnement", "Laboratoire"];

// Lignes réelles, reproduites depuis la page 211 (chapitre 08).
const SAMPLE_ROWS = [
  ["Chlorhydrate de metformine", "Diabamine BGL", "Comprimé pelliculé", "500 mg", "B/50", "Biogalenic"],
  ["Chlorhydrate de metformine", "Diaguanid", "Comprimé pelliculé sécable", "1000 mg", "B/30", "Groupe Saidal"],
  ["Chlorhydrate de metformine", "Glucophage 850", "Comprimé pelliculé", "850 mg", "B/30 et B/90", "Merck Santé S.A.S"],
];

export function Anatomy() {
  return (
    <section id="contenu" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 grid-cols-1 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Le contenu</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl">
              Chaque médicament, présenté <span className="italic">de la même façon.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Des tableaux standardisés et homogènes, pensés pour une consultation rapide — en révision
              universitaire comme au comptoir ou à l'hôpital.
            </p>
            <ul className="mt-8 space-y-3 text-[15px] text-ink-soft">
              {[
                "La DCI et toutes ses spécialités commercialisées",
                "Formes pharmaceutiques et dosages disponibles",
                "Conditionnements et laboratoire détenteur de la décision d'enregistrement",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <figure className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_60px_-30px_rgb(13_38_43/0.25)]">
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <p className="text-xs font-semibold tracking-wide text-[#3d5f17] uppercase">
                  Chapitre 08 · Diabètes et métabolisme glucidique
                </p>
                <p className="text-xs text-muted tabular-nums">p. 211</p>
              </div>
              <div className="px-5 pt-4 pb-1 text-sm text-muted">
                Biguanide&nbsp;: <span className="text-ink">Metformine</span>
              </div>
              <div className="overflow-x-auto px-5 pb-5" tabIndex={0} aria-label="Extrait de tableau, défilable horizontalement">
                <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr>
                      {COLUMNS.map((c) => (
                        <th
                          key={c}
                          scope="col"
                          className="bg-[#3d5f17] px-3 py-2.5 text-[11px] font-semibold tracking-wide text-white uppercase first:rounded-tl-md last:rounded-tr-md"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SAMPLE_ROWS.map((row) => (
                      <tr key={row[1] + row[3]} className="border-b border-line last:border-0">
                        {row.map((cell, i) => (
                          <td key={i} className={`px-3 py-3 align-top ${i === 1 ? "font-semibold text-ink" : "text-ink-soft"}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <figcaption className="mt-4 text-sm text-muted">
              Extrait reproduit fidèlement depuis le guide. Chaque chapitre a son propre code couleur.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ---------- Organisation ---------- */

const PILLARS = [
  {
    icon: BookOpen,
    title: "26 chapitres par spécialité",
    text: "Dermatologie, ophtalmologie, toxicologie, douleur et anesthésie… chaque discipline a son chapitre.",
  },
  {
    icon: Layers,
    title: "Classés par classe thérapeutique",
    text: "À l'intérieur de chaque chapitre, un classement rigoureux qui facilite le raisonnement pharmacologique.",
  },
  {
    icon: Globe,
    title: "Vision locale et internationale",
    text: "La nomenclature algérienne, complétée par des DCI pas encore commercialisées localement.",
  },
];

export function Organisation() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-40 size-[520px] rounded-full bg-teal/40 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-lime uppercase">L'organisation</p>
          <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight sm:text-5xl">
            Une structure hybride, <span className="text-lime italic">pensée pour la pratique.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">
            Spécialités médicales d'un côté, classes thérapeutiques de l'autre&nbsp;: cette double
            organisation relie la compréhension pharmacologique au raisonnement clinique.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-ink p-8">
              <Icon className="size-6 text-lime" aria-hidden="true" strokeWidth={1.6} />
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <p className="text-sm text-white/55">Quelques chapitres présents dans les extraits</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {CHAPTERS.map((c) => (
              <li
                key={c.n}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-2 pr-4 pl-2 text-sm"
              >
                <span
                  className="grid size-7 place-items-center rounded-full text-[11px] font-semibold tabular-nums text-white"
                  style={{ backgroundColor: c.color }}
                >
                  {c.n}
                </span>
                {c.name}
              </li>
            ))}
            <li className="inline-flex items-center rounded-full border border-dashed border-white/25 px-4 py-2 text-sm text-white/60">
              + 21 autres chapitres
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Pour qui ---------- */

const AUDIENCES = [
  {
    icon: GraduationCap,
    title: "Étudiants",
    sub: "Pharmacie et médecine",
    text: "Réviser les classes thérapeutiques et retrouver les molécules en un coup d'œil.",
  },
  {
    icon: Pill,
    title: "Pharmaciens",
    sub: "Officine et hôpital",
    text: "Passer de la DCI aux spécialités disponibles, avec formes et dosages.",
  },
  {
    icon: Stethoscope,
    title: "Médecins",
    sub: "Et praticiens de santé",
    text: "Vérifier ce qui existe réellement sur le marché algérien avant de prescrire.",
  },
  {
    icon: Presentation,
    title: "Enseignants",
    sub: "Et formateurs",
    text: "Un support structuré et standardisé pour accompagner les cours.",
  },
];

export function Audiences() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">Pour qui</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.08] font-medium tracking-tight text-ink sm:text-5xl">
              Conçu pour les besoins réels <span className="italic">des étudiants et des soignants.</span>
            </h2>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map(({ icon: Icon, title, sub, text }) => (
            <article
              key={title}
              className="group rounded-2xl border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-teal/30 hover:shadow-[0_20px_40px_-24px_rgb(13_38_43/0.3)]"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-teal-tint text-teal">
                <Icon className="size-5" aria-hidden="true" strokeWidth={1.8} />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-ink">{title}</h3>
              <p className="text-sm text-muted">{sub}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
