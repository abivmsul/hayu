import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import crypto from "crypto";

export const MEDIA_BUCKET = "portfolio-media";

const globalForS3 = globalThis as unknown as {
  s3Client: S3Client | undefined;
};

export function getS3Client(): S3Client {
  if (!globalForS3.s3Client) {
    globalForS3.s3Client = new S3Client({
      forcePathStyle: true,
      region: process.env.AWS_REGION || "eu-central-1",
      endpoint: process.env.AWS_ENDPOINT_URL_S3,
      credentials:
        process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
          ? {
              accessKeyId: process.env.AWS_ACCESS_KEY_ID,
              secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
            }
          : undefined,
    });
  }
  return globalForS3.s3Client;
}

export function buildObjectPublicUrl(key: string): string {
  const endpoint = (process.env.AWS_ENDPOINT_URL_S3 || "").replace(/\/+$/, "");
  const encodedKey = key
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${endpoint}/${MEDIA_BUCKET}/${encodedKey}`;
}

export function classifyFileType(
  mimeType: string
): "IMAGE" | "VIDEO" | "DOCUMENT" {
  if (mimeType.startsWith("image/")) return "IMAGE";
  if (mimeType.startsWith("video/")) return "VIDEO";
  return "DOCUMENT";
}

export function sanitizeFilename(filename: string): string {
  const trimmed = filename.trim().toLowerCase();
  const safe = trimmed.replace(/[^a-z0-9._-]+/g, "-").replace(/-+/g, "-");
  return safe.slice(0, 80) || "asset";
}

export function createObjectKey(
  fileType: "IMAGE" | "VIDEO" | "DOCUMENT",
  filename: string
): string {
  const folder =
    fileType === "VIDEO"
      ? "videos"
      : fileType === "IMAGE"
        ? "graphics"
        : "documents";
  const unique = crypto.randomBytes(6).toString("hex");
  return `${folder}/${Date.now()}-${unique}-${sanitizeFilename(filename)}`;
}

export async function uploadObjectBuffer(params: {
  key: string;
  body: Buffer;
  contentType: string;
}): Promise<string> {
  const s3 = getS3Client();
  await s3.send(
    new PutObjectCommand({
      Bucket: MEDIA_BUCKET,
      Key: params.key,
      Body: params.body,
      ContentType: params.contentType,
      CacheControl: "public, max-age=31536000, immutable",
    })
  );
  return buildObjectPublicUrl(params.key);
}

export async function createPresignedUpload(params: {
  key: string;
  contentType: string;
}): Promise<{ uploadUrl: string; publicUrl: string }> {
  const s3 = getS3Client();
  const uploadUrl = await getSignedUrl(
    s3,
    new PutObjectCommand({
      Bucket: MEDIA_BUCKET,
      Key: params.key,
      ContentType: params.contentType,
      CacheControl: "public, max-age=31536000, immutable",
    }),
    { expiresIn: 900 }
  );
  return {
    uploadUrl,
    publicUrl: buildObjectPublicUrl(params.key),
  };
}

export async function deleteObjectByKey(key: string): Promise<void> {
  const s3 = getS3Client();
  await s3.send(
    new DeleteObjectCommand({
      Bucket: MEDIA_BUCKET,
      Key: key,
    })
  );
}
