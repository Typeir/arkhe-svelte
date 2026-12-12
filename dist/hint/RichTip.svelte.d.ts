import type { Snippet } from 'svelte';
/**
 * Props of RichTip.
 *
 * @interface RichTipProps
 * @property {string} id - Id its targets name through `richTipAttrs`.
 * @property {boolean} [inline] - Renders a `span`, for a tip inside running text. Defaults to a `div`.
 * @property {Snippet} children - Tip content; non-interactive.
 */
export interface RichTipProps {
    id: string;
    inline?: boolean;
    children: Snippet;
}
/**
 * The element that holds a rich delegated tip, its content rendered on the
 * server like any other markup. It is a hidden hint popover: the targets that
 * name it are described by it while it is hidden, and `TipLayer` shows it, in
 * place, anchored to the target. Its content is never cloned or moved, and
 * holds no links or controls (an ARIA tooltip).
 */
declare const RichTip: import("svelte").Component<RichTipProps, {}, "">;
type RichTip = ReturnType<typeof RichTip>;
export default RichTip;
