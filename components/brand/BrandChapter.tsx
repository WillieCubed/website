import type { MDXComponents, MDXContent } from 'mdx/types';
import {
  Children,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  isValidElement,
} from 'react';

import BrandShell from '@/components/brand/BrandShell';
import SectionHeading from '@/components/brand/SectionHeading';

import type { BrandPage, BrandPageSection } from '@/lib/brand/pages';

/** Markers for the headings in a chapter's MDX. The chapter draws them. */
function H2(_props: ComponentProps<'h2'>) {
  return null;
}
function H3(_props: ComponentProps<'h3'>) {
  return null;
}

/** Every paragraph of a chapter is set the same way. */
function Text({ children }: ComponentProps<'p'>) {
  return <p className="brand-text">{children}</p>;
}

/** The only text styles a chapter's MDX can produce. */
const COMPONENTS: MDXComponents = { h2: H2, h3: H3, p: Text };

const slug = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

interface Part {
  id: string;
  label: string;
  body: ReactNode[];
}

interface Section extends Part {
  parts: Part[];
}

function headingText(element: ReactElement<ComponentProps<'h2'>>) {
  const label = element.props.children;
  if (typeof label !== 'string')
    throw new Error('A brand chapter heading must be plain text');
  return label;
}

/**
 * The content of a chapter's MDX, grouped under its headings. MDX compiles
 * to a function that returns its top-level elements, so calling it gives the
 * headings and what follows each one.
 */
function outline(Content: MDXContent, path: string): Section[] {
  let tree = Content({ components: COMPONENTS }) as ReactElement<{
    children?: ReactNode;
  }>;
  if (typeof tree.type === 'function')
    tree = (tree.type as (props: object) => typeof tree)(tree.props);
  const sections: Section[] = [];
  const seen = new Set<string>();
  const claim = (label: string) => {
    const id = slug(label);
    if (seen.has(id))
      throw new Error(`${path} has two headings called ${label}`);
    seen.add(id);
    return id;
  };
  for (const node of Children.toArray(tree.props.children)) {
    const section = sections.at(-1);
    if (isValidElement<ComponentProps<'h2'>>(node) && node.type === H2) {
      const label = headingText(node);
      sections.push({ id: claim(label), label, body: [], parts: [] });
    } else if (!section) {
      throw new Error(`${path} must start with a second-level heading`);
    } else if (isValidElement<ComponentProps<'h3'>>(node) && node.type === H3) {
      const label = headingText(node);
      section.parts.push({ id: claim(label), label, body: [] });
    } else {
      (section.parts.at(-1) ?? section).body.push(node);
    }
  }
  return sections;
}

interface BrandChapterProps {
  page: BrandPage;
  /** The chapter's MDX: second and third-level headings, text, and examples. */
  Content: MDXContent;
}

/**
 * A brand chapter. The title and subtitle come from the page, and the body
 * comes from MDX whose headings become the sections, their links, and the
 * list of what is on the page.
 */
export default function BrandChapter({ page, Content }: BrandChapterProps) {
  const sections = outline(Content, page.path);
  const listed: BrandPageSection[] = sections.map(({ id, label, parts }) => ({
    id,
    label,
    children: parts.map((part) => ({ id: part.id, label: part.label })),
  }));
  return (
    <BrandShell
      page={{ ...page, sections: listed }}
      header={
        <header className="brand-chapter-title">
          <h1 id="chapter-title" tabIndex={-1}>
            {page.label}
          </h1>
          {page.subtitle && <p>{page.subtitle}</p>}
        </header>
      }
    >
      <article className="brand-chapter" aria-labelledby="chapter-title">
        {sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <SectionHeading id={section.id}>{section.label}</SectionHeading>
            {section.body}
            {section.parts.map((part) => (
              <section
                key={part.id}
                className="brand-part"
                aria-labelledby={part.id}
              >
                <SectionHeading id={part.id} level="sub">
                  {part.label}
                </SectionHeading>
                {part.body}
              </section>
            ))}
          </section>
        ))}
      </article>
    </BrandShell>
  );
}
