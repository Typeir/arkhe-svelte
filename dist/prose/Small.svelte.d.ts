import type { Snippet } from 'svelte';
/**
 * Props of Small.
 *
 * @interface SmallProps
 * @property {Snippet} children - Paragraph text.
 */
export interface SmallProps {
    children: Snippet;
}
/** Renders a small secondary paragraph. Renders on a server. */
declare const Small: import("svelte").Component<SmallProps, {}, "">;
type Small = ReturnType<typeof Small>;
export default Small;
