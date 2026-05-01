export function hasDatabaseEnv() {
  return Boolean(process.env.DATABASE_URL);
}

export function hasCloudinaryEnv() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

export function hasAdminEnv() {
  return Boolean(
    process.env.ADMIN_EMAIL &&
      process.env.ADMIN_PASSWORD &&
      process.env.AUTH_SECRET,
  );
}

export function hasCmsEnv() {
  return hasDatabaseEnv() && hasCloudinaryEnv() && hasAdminEnv();
}
