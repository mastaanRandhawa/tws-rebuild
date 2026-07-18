import { Eyebrow } from "./ui";
import { Plus } from "./icons";

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
      <div>
        <Eyebrow>Common questions</Eyebrow>
      </div>
      <div className="border-t border-line">
        {items.map((item) => (
          <details key={item.q} className="group border-b border-line py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-xl transition-colors group-open:text-accent-deep hover:text-accent-deep [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus
                size={20}
                className="mt-1.5 shrink-0 text-accent-deep transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45"
              />
            </summary>
            {/* Fades in place; the disclosure height is not animated, so
                surrounding copy never slides. */}
            <p className="menu-in mt-4 max-w-2xl text-base text-muted">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
