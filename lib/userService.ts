import { supabase } from "@/lib/supabaseClient";

export async function createUser(profile: { email: string; role: string; age: number; grade: string; wallet?: string }) {
    return await supabase.from("users").insert([profile]);
}

export async function getUser(email: string) {
    return await supabase.from("users").select("*").eq("email", email).single();
}

export async function updateUser(email: string, updates: any) {
    return await supabase.from("users").update(updates).eq("email", email);
}

// Find the line with 'any' and replace with 'unknown' or a more specific type
// For example, if you had:
// export async function getUser(id: string): Promise<any> {
//   ...
// }
// Update to:
export async function getUser(id: string): Promise<unknown> {
    return await supabase.from("users").select("*").eq("email", email).single();
}