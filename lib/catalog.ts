import { createClient } from "@/lib/supabase/server";

export type Jersey = {
  jersey_id: number;
  jersey_name: string;
  img_url_home: string | null;
  img_url_away: string | null;
  price: number;
  description: string | null;
  team?: { team_name: string; league?: { league_name: string } | null } | null;
};

export async function getJerseys(): Promise<Jersey[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("jerseys")
    .select("jersey_id, jersey_name, img_url_home, img_url_away, price, description, team:teams(team_name, league:leagues(league_name))")
    .order("jersey_id");
  if (error) {
    console.error("Could not load jersey catalog:", error.message);
    return [];
  }
  return (data ?? []) as unknown as Jersey[];
}
