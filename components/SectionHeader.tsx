type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  headingLevel?: 1 | 2;
};

export function SectionHeader({ eyebrow, title, description, align = "left", headingLevel = 2 }: SectionHeaderProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Heading className="mt-3 font-serif text-3xl leading-tight text-ink md:text-5xl">{title}</Heading>
      {description ? <p className="mt-5 text-base leading-8 text-ink/70 md:text-lg">{description}</p> : null}
    </div>
  );
}
