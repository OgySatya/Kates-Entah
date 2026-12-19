import { supabase } from "./supabase";

export async function uploadImage(file: File) {
  // Validate image
  if (!file.type.startsWith("image/")) {
    throw new Error("Please select an image file");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be smaller than 5MB");
  }

  // Generate unique filename
  const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

  const { data, error } = await supabase.storage
    .from("foto")
    .upload(fileName, file);

  if (error) throw error;

  // Get public URL
  const { data: urlData } = supabase.storage
    .from("images")
    .getPublicUrl(data.path);

  return {
    name: data.path,
    url: urlData.publicUrl,
  };
}
