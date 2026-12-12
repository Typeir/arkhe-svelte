import type { Snippet } from 'svelte';
/**
 * Props of DefinitionList.
 *
 * @interface DefinitionListProps
 * @property {Snippet} children - `dt` and `dd` elements, in pairs.
 */
export interface DefinitionListProps {
    children: Snippet;
}
/**
 * Renders a definition list: a native `dl` drawn as two columns, terms beside
 * their descriptions. Renders on a server.
 */
declare const DefinitionList: import("svelte").Component<DefinitionListProps, {}, "">;
type DefinitionList = ReturnType<typeof DefinitionList>;
export default DefinitionList;
