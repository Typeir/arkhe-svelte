import type { Snippet } from 'svelte';
/**
 * Props of Quote.
 *
 * @interface QuoteProps
 * @property {Snippet} children - Quoted text, then an optional `cite` naming the source.
 */
export interface QuoteProps {
    children: Snippet;
}
/**
 * Renders a block quotation on a ruled edge. A `cite` element among its
 * children is drawn as the source line. Renders on a server.
 */
declare const Quote: import("svelte").Component<QuoteProps, {}, "">;
type Quote = ReturnType<typeof Quote>;
export default Quote;
