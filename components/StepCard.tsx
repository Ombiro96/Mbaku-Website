interface StepCardProps {
  number: number;
  title: string;
  description: string;
  icon?: string;
  id?: string;
}

export default function StepCard({ number, title, description, icon, id }: StepCardProps) {
  return (
    <div id={id} className="relative flex gap-6">
      {/* Step number + connector */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-12 h-12 rounded-full bg-[#0074c5] flex items-center justify-center text-white font-bold text-lg shadow-[0_0_20px_#0074c540] z-10">
          {number}
        </div>
        <div className="flex-1 w-px bg-gradient-to-b from-[#0074c5] to-transparent mt-3" aria-hidden="true" />
      </div>

      {/* Content */}
      <div className="pb-12 flex-1">
        {icon && (
          <span className="text-2xl mb-3 block" aria-hidden="true">
            {icon}
          </span>
        )}
        <h3 className="text-xl font-semibold text-[#f0f4ff] mb-2">{title}</h3>
        <p className="text-[#9ba3bf] leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
