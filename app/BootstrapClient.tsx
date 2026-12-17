 


 "use client";

import { useEffect } from "react";

export default function BootstrapClient() {
  useEffect(() => {
    // @ts-ignore: bootstrap's JS file has no type declarations
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}