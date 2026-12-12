import type { Snippet } from 'svelte';
/**
 * Props of Breadcrumb.
 *
 * @interface BreadcrumbProps
 * @property {string} label - Accessible name of the navigation, in the page's language.
 * @property {Snippet} children - Links and separators, as authored.
 */
export interface BreadcrumbProps {
    label: string;
    children: Snippet;
}
/**
 * Renders the trail of links above a page title. Renders on a server, so its accessible name
 * is a prop.
 */
declare const Breadcrumb: import("svelte").Component<BreadcrumbProps, {}, "">;
type Breadcrumb = ReturnType<typeof Breadcrumb>;
export default Breadcrumb;
