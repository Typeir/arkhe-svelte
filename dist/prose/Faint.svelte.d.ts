import type { Snippet } from 'svelte';
/**
 * Props of Faint.
 *
 * @interface FaintProps
 * @property {Snippet} children - Aside text.
 */
export interface FaintProps {
    children: Snippet;
}
/** Renders a faint inline aside in small secondary text. Renders on a server. */
declare const Faint: import("svelte").Component<FaintProps, {}, "">;
type Faint = ReturnType<typeof Faint>;
export default Faint;
