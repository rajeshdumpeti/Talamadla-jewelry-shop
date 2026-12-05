export function SectionHead({ title, body, id }: { title: string; body?: string; id?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="text-4xl sm:text-5xl">{title}</h2>
      {body && <p className="mt-4 text-lg leading-8 text-pearl/70">{body}</p>}
    </div>
  )
}
