export default function SectionHeading({ id, title, eyebrow, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-px w-8 bg-neon/60" />
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-neon">{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
      >
        <span className="text-neon">./</span>
        {title}
      </h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-muted">{description}</p> : null}
    </div>
  )
}
