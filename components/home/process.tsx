import Image from "next/image";

const steps = [
  {
    title: "Vous nous appelez",
    text: "Par téléphone ou par écrit, avec quelques photos si vous pouvez. Si besoin, on passe voir les lieux. Le devis est gratuit et sans engagement.",
  },
  {
    title: "On fixe la date",
    text: "Selon vos contraintes : une vente à signer, une remise de clés, des travaux qui commencent. Quand c'est urgent, on peut intervenir sous 48 h.",
  },
  {
    title: "On trie, on évacue, on nettoie",
    text: "Meubles lourds, pianos, étages sans ascenseur, ruelles étroites : on gère la manutention. Vous récupérez des lieux vides et propres.",
  },
];

export function ProcessHome() {
  return (
    <section className="relative bg-maquis-900 py-24 text-plaque lg:py-32">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.6rem,5.6vw,4.5rem)] font-bold leading-[0.95]">
            Comment ça se passe
          </h2>
          <p className="mt-5 max-w-[28rem] text-[1.125rem] text-plaque/75">
            Un seul interlocuteur du premier appel jusqu'à la remise des clés. Vous n'avez rien
            à porter.
          </p>
          <div className="relative mt-10 hidden aspect-square max-w-[26rem] overflow-hidden rounded-md lg:block">
            <Image
              src="/chantiers/camion-charge.webp"
              alt="Le camion d'Ò Débarras chargé de meubles et d'encombrants"
              fill
              sizes="26rem"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-t border-plaque/15 py-9 first:border-t-0 first:pt-0 sm:grid-cols-[6rem_1fr]"
            >
              <span
                aria-hidden
                className="font-display text-[4rem] font-bold leading-[0.8] text-lichen/60 sm:text-[5rem]"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-[2rem] font-bold leading-none">{s.title}</h3>
                <p className="mt-3 max-w-[32rem] text-plaque/75">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
