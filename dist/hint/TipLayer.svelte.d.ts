import type { Placement } from '@arkhe/core';
/**
 * Props of TipLayer.
 *
 * @interface TipLayerProps
 * @property {Placement} [placement] - Side. Defaults to `top`.
 * @property {number} [openDelay] - Milliseconds of hover before opening. Defaults to `400`.
 * @property {number} [closeDelay] - Milliseconds after the pointer leaves before closing. Defaults to `150`.
 */
export interface TipLayerProps {
    placement?: Placement;
    openDelay?: number;
    closeDelay?: number;
}
/**
 * The one client piece of delegated tips. Mounted once per root node, it shows
 * a tip for every element that carries the attributes of `tipAttrs` or
 * `richTipAttrs`, SVG marks included, with no component or machine per target:
 * on hover after the delay, on keyboard focus and on tap. A tap outside,
 * Escape, a scroll or leaving target and tip closes it. It portals the shared
 * plain tip and the proxy anchor into the environment's container once
 * mounted, so server markup holds neither.
 */
declare const TipLayer: import("svelte").Component<TipLayerProps, {}, "">;
type TipLayer = ReturnType<typeof TipLayer>;
export default TipLayer;
