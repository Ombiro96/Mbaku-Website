interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div" | "article";
  contained?: boolean;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
  as: Tag = "section",
  contained = true,
}: SectionWrapperProps) {
  return (
    <Tag id={id} className={`py-20 lg:py-28 ${className}`}>
      {contained ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
      ) : (
        children
      )}
    </Tag>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-[#0074c5] mb-3">
      {children}
    </p>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f0f4ff] leading-tight ${className}`}>
      {children}
    </h2>
  );
}

export function SectionSubheading({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-lg text-[#9ba3bf] leading-relaxed ${className}`}>
      {children}
    </p>
  );
}
