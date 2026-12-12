import { supabase } from "../utils/supabase";

export const getAllRecords = async () => {
    const records = await supabase.from("study-record").select("*");
    return records.data;
}

export const addRecord = async(title, time) => {
    await supabase.from("study-record").insert({title: title, time: time});
}

export const deleteRecord = async(id) => {
    await supabase.from("study-record").delete().eq("id", id);
}