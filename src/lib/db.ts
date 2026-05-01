import { neon } from "@neondatabase/serverless";

import { hasDatabaseEnv } from "@/lib/env";
import type { ClassContent } from "@/types";

function getClient() {
  if (!hasDatabaseEnv()) {
    return null;
  }

  return neon(process.env.DATABASE_URL!);
}

function mapRow(row: Record<string, unknown>): ClassContent {
  return {
    id: String(row.id),
    title: String(row.title),
    description: String(row.description),
    category: String(row.category),
    date: String(row.date),
    file_url: String(row.file_url),
    file_path: row.file_path ? String(row.file_path) : null,
    image_url: row.image_url ? String(row.image_url) : null,
    image_path: row.image_path ? String(row.image_path) : null,
    status: row.status === "published" ? "published" : "draft",
    created_at: row.created_at ? String(row.created_at) : undefined,
    updated_at: row.updated_at ? String(row.updated_at) : undefined,
  };
}

export async function getPublishedContents() {
  const sql = getClient();
  if (!sql) return null;

  const rows = await sql`
    select *
    from class_contents
    where status = 'published'
    order by date desc, created_at desc
  `;

  return rows.map(mapRow);
}

export async function getAllContents() {
  const sql = getClient();
  if (!sql) return null;

  const rows = await sql`
    select *
    from class_contents
    order by date desc, created_at desc
  `;

  return rows.map(mapRow);
}

export async function insertContent(input: Omit<ClassContent, "id" | "created_at" | "updated_at">) {
  const sql = getClient();
  if (!sql) throw new Error("DATABASE_URL no configurado.");

  const rows = await sql`
    insert into class_contents (
      title,
      description,
      category,
      date,
      file_url,
      file_path,
      image_url,
      image_path,
      status
    ) values (
      ${input.title},
      ${input.description},
      ${input.category},
      ${input.date},
      ${input.file_url},
      ${input.file_path ?? null},
      ${input.image_url ?? null},
      ${input.image_path ?? null},
      ${input.status}
    )
    returning *
  `;

  return mapRow(rows[0]);
}

export async function updateContent(
  id: string,
  input: Omit<ClassContent, "id" | "created_at" | "updated_at">,
) {
  const sql = getClient();
  if (!sql) throw new Error("DATABASE_URL no configurado.");

  const rows = await sql`
    update class_contents
    set
      title = ${input.title},
      description = ${input.description},
      category = ${input.category},
      date = ${input.date},
      file_url = ${input.file_url},
      file_path = ${input.file_path ?? null},
      image_url = ${input.image_url ?? null},
      image_path = ${input.image_path ?? null},
      status = ${input.status},
      updated_at = now()
    where id = ${id}
    returning *
  `;

  if (!rows.length) {
    throw new Error("Contenido no encontrado.");
  }

  return mapRow(rows[0]);
}

export async function deleteContent(id: string) {
  const sql = getClient();
  if (!sql) throw new Error("DATABASE_URL no configurado.");

  const rows = await sql`
    delete from class_contents
    where id = ${id}
    returning *
  `;

  if (!rows.length) {
    throw new Error("Contenido no encontrado.");
  }

  return mapRow(rows[0]);
}
