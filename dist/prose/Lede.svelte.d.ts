import type { Snippet } from 'svelte';
/**
 * Props of Lede.
 *
 * @interface LedeProps
 * @property {Snippet} children - Paragraph text.
 */
export interface LedeProps {
    children: Snippet;
}
/**
 * Renders a lede: the opening paragraph of a page, larger and quieter than the
 * text under it. Renders on a server.
 */
declare const Lede: import("svelte").Component<LedeProps, {}, "">;
type Lede = ReturnType<typeof Lede>;
export default Lede;
