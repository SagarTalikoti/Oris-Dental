# Dental Luxury Template — Engineering & Visual Guardrails

## Visual Identity (Non-Negotiable)
- **Hero Surface:** Soft sky-blue gradient `#6CA6E8` to `#76B5F0` inside a large rounded container (`rounded-[36px]`) over a subtle pastel aqua-mint outer background.
- **Primary Accent:** Chartreuse lime `#E1FC69` with dark navy `#111827` text only (never white text on lime).
- **Clinical Royal Blue:** `#144685` to `#1E5CA8` for service accordion cards, calculator panels, primary pills, and footer.
- **Typography:** Display headings in `Plus Jakarta Sans` (`tracking-[-0.03em]`), body in `Inter`. Never fall back to system default fonts or generic purple/indigo gradients.
- **Image Blending:** Every generated image in `public/images/` must match its surrounding card background color seamlessly (no harsh white boxes or mismatched edges). Use subtle CSS mask/radial fades if an image edge meets a colored background.

## Animation & 3D Rules
- Smooth scroll via `lenis` synced cleanly with Framer Motion.
- Use spring physics (`stiffness: 220, damping: 28`) for the 5-card Services horizontal accordion (`layout` animations).
- Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`). Respect `prefers-reduced-motion`.
- Inside the React Three Fiber 3D Dental Arch (`TreatmentCalculator`), disable scroll-wheel zoom on `OrbitControls` (`enableZoom={false}`) so page scrolling is never hijacked.

## White-Label & Code Quality Standards
- **Zero Hardcoded Clinic Data:** Every clinic name, doctor, price, phone number, address, and currency MUST live in `src/config/clinicConfig.ts`.
- Never use broken external stock URLs or placeholder `via.placeholder.com` links.
- After every major UI change, run `npm run build` and verify zero TypeScript, Vite, or runtime console errors.
- Always check mobile (`390px`) and desktop (`1440px`) viewports so no horizontal overflow occurs.