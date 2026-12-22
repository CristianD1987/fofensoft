import { permanentRedirect } from "next/navigation";

// Lowercase alias for the static page in public/Matei-gift. This can't be a
// next.config redirect: those match case-insensitively and would loop.
export function GET() {
  permanentRedirect("/Matei-gift");
}
