import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/auth";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { getAllContents, getPublishedContents, insertContent } from "@/lib/db";
import { hasCmsEnv, hasDatabaseEnv } from "@/lib/env";
import type { ContentStatus } from "@/types";

export async function GET(request: Request) {
  if (!hasDatabaseEnv()) {
    return NextResponse.json({ items: null, configured: false });
  }

  const { searchParams } = new URL(request.url);
  const scope = searchParams.get("scope");
  const session = await getAdminSession();

  const items =
    scope === "admin" && session
      ? await getAllContents()
      : await getPublishedContents();

  return NextResponse.json({ items, configured: true });
}

export async function POST(request: Request) {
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

  if (!title || !description || !category || !date) {
    return NextResponse.json(
      { error: "Faltan campos obligatorios." },
      { status: 400 },
    );
  }

  let fileAsset = existingFileUrl
    ? { url: existingFileUrl, path: existingFilePath || null }
    : null;
  let imageAsset = existingImageUrl
    ? { url: existingImageUrl, path: existingImagePath || null }
    : null;

  if (file instanceof File && file.size > 0) {
    fileAsset = await uploadToCloudinary(file, "files");
  }

  if (image instanceof File && image.size > 0) {
    imageAsset = await uploadToCloudinary(image, "images");
  }

  if (!fileAsset?.url) {
    return NextResponse.json(
      { error: "El archivo principal es obligatorio." },
      { status: 400 },
    );
  }

  const item = await insertContent({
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
