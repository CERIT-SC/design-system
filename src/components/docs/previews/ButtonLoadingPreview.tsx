"use client";

import { Button } from "../../../../lib/components/primitives/button";

// Client wrapper: `loading` installs a click handler, which a Server Component cannot serialise.
export function ButtonLoadingPreview() {
  return <Button loading>Saving</Button>;
}

export default ButtonLoadingPreview;
