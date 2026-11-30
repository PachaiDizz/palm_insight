import { supabase } from "./supabaseClient";

export async function hasCompletedOnboarding(userId: string): Promise<boolean> {
  const { data, error } = await supabase
    .from("plantations")
    .select("id")
    .eq("user_id", userId)
    .limit(1);

  if (error || !data || data.length === 0) return false;
  return true;
}

export async function getUserPlantation(userId: string) {
  const { data } = await supabase
    .from("plantations")
    .select("*")
    .eq("user_id", userId)
    .limit(1)
    .single();

  return data;
}

export async function getAllUserPlantations(userId: string) {
  const { data } = await supabase
    .from("plantations")
    .select("*")
    .eq("user_id", userId)
    .order("block", { ascending: true });

  return data || [];
}

export async function getUserTeamLeaders(userId: string, plantationId?: string | null) {
  let query = supabase.from("team_leaders").select("*").eq("user_id", userId);
  if (plantationId) query = query.eq("plantation_id", plantationId);

  const { data } = await query;
  return data || [];
}
