type SectionTitleProps = {
  title: string;
};

export default function SectionTitle({ title }: SectionTitleProps) {
  return (
    <div className="mb-8 flex items-center justify-center gap-4">
      <span className="h-0.5 w-12 rounded-full bg-maroon sm:w-20" />
      <h2 className="text-center text-2xl font-extrabold text-ink sm:text-3xl">{title}</h2>
      <span className="h-0.5 w-12 rounded-full bg-maroon sm:w-20" />
    </div>
  );
}
