import DecryptText from "@/components/bits/decrypt-text";
import KineticTitle from "@/components/bits/kinetic-title";
import BlurText from "@/components/bits/blur-text";

type Props = {
  eyebrow: string;
  title: string;
  lede?: string;
  meta?: string[];
};

export default function PageHead({ eyebrow, title, lede, meta }: Props) {
  return (
    <section className="page-head">
      <div className="wrap">
        <p className="eyebrow">
          <DecryptText text={eyebrow} />
        </p>
        <KineticTitle as="h1" className="page-title" text={title} startDelay={80} />
        {lede && <BlurText as="p" className="page-lede" text={lede} />}
        {meta && meta.length > 0 && (
          <div className="page-meta">
            {meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
