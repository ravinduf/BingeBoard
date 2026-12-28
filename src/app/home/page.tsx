import { redirect } from "next/navigation";

import { getHomeAliasRedirectPath } from "@/lib/auth-redirect";

export const instant = false;

export default function HomeAliasPage() {
  redirect(getHomeAliasRedirectPath());
}
