import { redirect } from "next/navigation";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import EventOSApp from "@/components/EventOSApp";

export default async function AppPage() {
  if (!supabaseConfigured()) redirect("/login?next=/app");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/app");
  return <EventOSApp />;
}
