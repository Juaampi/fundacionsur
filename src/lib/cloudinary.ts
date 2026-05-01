import { v2 as cloudinary } from "cloudinary";

import { hasCloudinaryEnv } from "@/lib/env";

function getCloudinary() {
  if (!hasCloudinaryEnv()) {
    return null;
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  return cloudinary;
}

export async function uploadToCloudinary(
  file: File,
  folder: "files" | "images",
) {
  const client = getCloudinary();
  if (!client) {
    throw new Error("Cloudinary no está configurado.");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const resourceType = folder === "images" ? "image" : "raw";
  const publicId = `fundacionsur/${folder}/${crypto.randomUUID()}`;

  const result = await new Promise<{
    secure_url: string;
    public_id: string;
  }>((resolve, reject) => {
    const stream = client.uploader.upload_stream(
      {
        public_id: publicId,
        resource_type: resourceType,
      },
      (error, output) => {
        if (error || !output) {
          reject(error ?? new Error("No se pudo subir el archivo."));
          return;
        }

        resolve({
          secure_url: output.secure_url,
          public_id: output.public_id,
        });
      },
    );

    stream.end(buffer);
  });

  return {
    url: result.secure_url,
    path: result.public_id,
  };
}

export async function destroyCloudinaryAsset(publicId: string | null | undefined) {
  if (!publicId) return;

  const client = getCloudinary();
  if (!client) return;

  await client.uploader.destroy(publicId, { resource_type: "image" }).catch(() => null);
  await client.uploader.destroy(publicId, { resource_type: "raw" }).catch(() => null);
}
