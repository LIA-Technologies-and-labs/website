export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
};

export function TeamGrid({ members }: { members: TeamMember[] }) {
  if (members.length === 0) return null;

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="text-3xl font-semibold tracking-tight">The people behind LIA</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article key={member.name}>
              {member.photo && (
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  className="aspect-square w-full rounded-lg object-cover"
                />
              )}
              <h3 className="mt-4 text-lg font-medium">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
              <p className="mt-3 text-sm text-muted-foreground">{member.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
