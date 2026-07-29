import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImage(
  file: Buffer,
  folder: string = "products"
): Promise<{ url: string; publicId: string }> {
  const result = await cloudinary.uploader.upload(
    `data:image/jpeg;base64,${file.toString("base64")}`,
    { folder: `afd-milano/${folder}` }
  );

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
}

export function getOptimizedUrl(
  publicId: string,
  options: { width?: number; height?: number; quality?: number } = {}
): string {
  return cloudinary.url(publicId, {
    width: options.width,
    height: options.height,
    quality: options.quality || "auto",
    fetch_format: "auto",
    crop: "limit",
  });
}
