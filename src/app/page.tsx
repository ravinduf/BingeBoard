import { redirect } from "next/navigation";

import { getHomeRedirectPath } from "@/lib/auth-redirect";

export default function Home() {
  redirect(getHomeRedirectPath());
}
