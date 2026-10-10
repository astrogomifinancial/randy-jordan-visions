import { createFileRoute, redirect } from "@tanstack/react-router";

// Film is no longer a portfolio category; keep old links working.
export const Route = createFileRoute("/film")({
  beforeLoad: () => { throw redirect({ to: "/work", statusCode: 301 }); },
});
