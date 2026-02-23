// Server Component — no 'use client'.
// rsc-boundaries.md: page.tsx stays as RSC; only pushes 'use client' to ValentineCardClient.
// file-conventions.md: components in _components/ (private, non-routable folder).

import FloatingHearts from "./_components/FloatingHearts";
import ValentineCardClient from "./_components/ValentineCardClient";

export default function ValentinePage() {
  return (
    <>
      {/* RSC: server-rendered static HTML, zero client JS */}
      <FloatingHearts />

      {/* Client boundary: only this subtree ships interactive JS to the browser */}
      <ValentineCardClient />
    </>
  );
}
