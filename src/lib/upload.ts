// Free image hosting + automatic resizing via Cloudinary unsigned uploads.
const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD;
const preset = process.env.NEXT_PUBLIC_CLOUDINARY_PRESET;

export const uploadsEnabled = Boolean(cloud && preset);

export async function uploadImage(file: File): Promise<string> {
  if (!cloud || !preset) throw new Error("Cloudinary is not configured");
  const fd = new FormData();
  fd.append("file", file);
  fd.append("upload_preset", preset);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: fd });
  if (!r.ok) throw new Error("Upload failed");
  const j = await r.json();
  // f_auto,q_auto,w_1000 gives small, fast images on every device
  return (j.secure_url as string).replace("/upload/", "/upload/f_auto,q_auto,w_1000/");
}
