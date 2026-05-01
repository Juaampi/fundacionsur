import { NextResponse } from "next/server";

import { destroyCloudinaryAsset, uploadToCloudinary } from "@/lib/cloudinary";
import { deleteContent, updateContent } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { hasCmsEnv } from "@/lib/env";
import type { ContentStatus } from "@/types";

type Params = {
  params: Promise<{ id: string }>;
};

export async function PUT(request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  if (!hasCmsEnv()) {
    return NextResponse.json(
      { error: "Faltan variables de Neon, Cloudinary o admin." },
      { status: 500 },
    );
  }

  const { id } = await params;
  const formData = await request.formData();
  const title = String(formData.get("title") ?? "");
  const description = String(formData.get("description") ?? "");
  const category = String(formData.get("category") ?? "");
  const date = String(formData.get("date") ?? "");
  const status = String(formData.get("status") ?? "draft") as ContentStatus;
  const existingFileUrl = String(formData.get("existing_file_url") ?? "");
  const existingFilePath = String(formData.get("existing_file_path") ?? "");
  const existingImageUrl = String(formData.get("existing_image_url") ?? "");
  const existingImagePath = String(formData.get("existing_image_path") ?? "");
  const file = formData.get("file");
  const image = formData.get("image");

  let fileAsset = { url: existingFileUrl, path: existingFilePath || null };
  let imageAsset = existingImageUrl
    ? { url: existingImageUrl, path: existingImagePath || null }
    : null;

  if (file instanceof File && file.size > 0) {
    if (existingFilePath) {
      await destroyCloudinaryAsset(existingFilePath);
    }
    fileAsset = await uploadToCloudinary(file, "files");
  }

  if (image instanceof File && image.size > 0) {
    if (existingImagePath) {
      await destroyCloudinaryAsset(existingImagePath);
    }
    imageAsset = await uploadToCloudinary(image, "images");
  }

  const item = await updateContent(id, {
    title,
    description,
    category,
    date,
    file_url: fileAsset.url,
    file_path: fileAsset.path,
    image_url: imageAsset?.url ?? null,
    image_path: imageAsset?.path ?? null,
    status,
  });

  return NextResponse.json({ item });
}

export async function DELETE(_request: Request, { params }: Params) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  const { id } = await params;
  const item = await deleteContent(id);

  await destroyCloudinaryAsset(item.file_path);
  await destroyCloudinaryAsset(item.image_path);

  return NextResponse.json({ item });
}
