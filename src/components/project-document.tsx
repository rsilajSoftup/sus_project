import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h1: ({ children }) => <h1 className="font-display text-5xl leading-tight text-navy">{children}</h1>,
  h2: ({ children }) => (
    <h2 className="mt-14 border-t border-line pt-8 font-display text-3xl text-navy">{children}</h2>
  ),
  h3: ({ children }) => <h3 className="mt-8 font-display text-2xl text-navy">{children}</h3>,
  p: ({ children }) => <p className="mt-4 text-sm leading-7 text-ink">{children}</p>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-teal-mid underline decoration-teal/40 underline-offset-4"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7">{children}</ol>,
  li: ({ children, checked }) =>
    checked === null || checked === undefined ? (
      <li>{children}</li>
    ) : (
      <li className="list-none">{children}</li>
    ),
  strong: ({ children }) => <strong className="font-medium text-navy">{children}</strong>,
  em: ({ children }) => <em>{children}</em>,
  hr: () => <hr className="my-10 border-line" />,
  blockquote: ({ children }) => (
    <blockquote className="mt-4 border-l-2 border-teal pl-4 text-muted">{children}</blockquote>
  ),
  pre: ({ children }) => (
    <pre className="mt-4 overflow-x-auto rounded-3xl bg-navy p-5 font-mono text-sm leading-6 text-cream">{children}</pre>
  ),
  code: ({ className, children }) =>
    className ? (
      <code className="font-mono">{children}</code>
    ) : (
      <code className="rounded bg-cream-deep px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>
    ),
  table: ({ children }) => (
    <div className="mt-4 overflow-x-auto rounded-3xl ring-1 ring-line">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-navy text-cream">{children}</thead>,
  th: ({ children }) => <th className="px-4 py-3 font-medium">{children}</th>,
  td: ({ children }) => <td className="border-t border-line px-4 py-3 align-top leading-6">{children}</td>,
  input: ({ checked, type }) =>
    type === "checkbox" ? (
      <input type="checkbox" checked={Boolean(checked)} readOnly className="mr-2 accent-teal" />
    ) : (
      <input type={type} />
    ),
};

export function ProjectDocument({ source }: { source: string }) {
  return (
    <article>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {source}
      </ReactMarkdown>
    </article>
  );
}
