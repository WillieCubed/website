import type { MDXComponents } from 'mdx/types';

/** MDX files take their components from the page that renders them. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return components;
}
