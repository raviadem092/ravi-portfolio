type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  italic: string;
  description?: string;
  id: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  italic,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className ?? ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id}>{title} <em>{italic}</em></h2>
      {description && <p>{description}</p>}
    </div>
  );
}
