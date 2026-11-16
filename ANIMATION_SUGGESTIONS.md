# Animation Improvement Suggestions

Based on a read of `PortfolioContent.tsx`, `Navbar.tsx`, `QuoteText.tsx` and `TechStack.tsx`.
The intro sequence works well: photo pops in, slides to its slot, cards stagger, then the navbar.

## Fixes

1. **Add `prefers-reduced-motion`.** Nothing respects it now. The infinite marquee and spinning floral can bother some visitors. Wrap animations in `gsap.matchMedia()` (supported by `useGSAP`) and skip the infinite loops or shorten the intro when reduced motion is on.
2. **Fix navbar timing.** `delay: 1.8` is hardcoded to "after the photo" and drifts if the photo timeline changes. Build one master timeline in `PortfolioContent` and add the navbar tweens with a label. Use `y: -100` instead of `y: 100`, since the navbar sits at the top.
3. **Avoid layout flash.** Cards render visible until GSAP hides them with `from`. Start them with `invisible` (or `visibility: hidden` in CSS) and let `autoAlpha` reveal them, so SSR doesn't flash them for a frame. Remove the `console.error` calls in the navbar.
4. **Stop using `.rounded-3xl` as a selector.** `.from(".rounded-3xl:not(.pfp)")` breaks when a card is restyled. Use a `data-card` attribute or a `.card` class.

## Polish

5. **Hover micro-interactions.** Add a slight lift (`y: -4`) and glow on the glass cards. Make a highlight follow the cursor through a CSS variable set on `pointermove`, using `gsap.quickTo` to keep it cheap.
6. **Nav link underline.** Animate `scaleX` from 0 to 1 on hover, with `transform-origin` flipping left to right. Pure CSS.
7. **Marquee in TechStack.** Slow or pause on hover (`tween.timeScale(0.2)`, eased). Add edge fade masks with a CSS `mask-image` gradient.
8. **Floral spin.** Replace the linear 360° loop with a slow scroll- or pointer-reactive rotation.

## Later

9. **Page transitions** between `/projects`, `/about` and `/contact`. The App Router has no built-in exit animations, so use the View Transitions API (`document.startViewTransition`). It is native and needs no dependency.
10. **ScrollTrigger on the projects page.** Reveal each project as it enters the viewport, with the same `y` + `autoAlpha` pattern already in use.

## Suggested order

Start with **1, 2 and 6**: small diffs, biggest gain.
