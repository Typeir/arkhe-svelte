import type { Snippet } from 'svelte';
/**
 * Props of Pager.
 *
 * @interface PagerProps
 * @property {string} label - Accessible name of the navigation, in the page's language.
 * @property {Snippet} children - Links, in order.
 */
export interface PagerProps {
    label: string;
    children: Snippet;
}
/**
 * Renders a row of links to sibling pages under a rule. Renders on a server, so its accessible name
 * is a prop.
 */
declare const Pager: import("svelte").Component<PagerProps, {}, "">;
type Pager = ReturnType<typeof Pager>;
export default Pager;
