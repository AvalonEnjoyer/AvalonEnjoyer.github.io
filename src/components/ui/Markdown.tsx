import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
const documents = import.meta.glob('../../content/projects/*.md', {
  query: '?raw',
  import: 'default',
});
export default function Markdown({ slug }: { slug: string }) {
  const [content, setContent] = useState('');
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    const document = documents[`../../content/projects/${slug}.md`];
    if (document)
      document()
        .then((text) => {
          if (active) setContent(text as string);
        })
        .catch(() => {
          if (active) setError(true);
        });
    return () => {
      active = false;
    };
  }, [slug]);
  if (error)
    return (
      <p role="alert">
        The project notes couldn’t be loaded. Please refresh the page or visit the repository above.
      </p>
    );
  if (!content) return <p role="status">Loading project notes…</p>;
  return (
    <div className="prose">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => (
            <a
              href={href}
              {...(href?.startsWith('https://')
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              {children}
            </a>
          ),
          img: ({ src, alt }) => (
            <img
              src={src?.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src}
              alt={alt || ''}
              loading="lazy"
              decoding="async"
            />
          ),
          table: ({ children }) => (
            <div
              className="table-scroll"
              role="region"
              aria-label="Project data table"
              tabIndex={0}
            >
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
