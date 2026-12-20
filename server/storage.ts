// Penyimpanan objek di RustFS (S3-compatible). Dipakai untuk arsip file CSV yang diimpor dan cadangan database.
// Aktif jika S3_ENDPOINT, S3_BUCKET, S3_ACCESS_KEY, S3_SECRET_KEY diisi.
import {
  S3Client,
  HeadBucketCommand,
  CreateBucketCommand,
  PutObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  DeleteObjectCommand
} from '@aws-sdk/client-s3';
import type { Readable } from 'node:stream';

const endpoint = process.env.S3_ENDPOINT || '';
const bucket = process.env.S3_BUCKET || '';
const accessKeyId = process.env.S3_ACCESS_KEY || '';
const secretAccessKey = process.env.S3_SECRET_KEY || '';

export const storageEnabled = !!(endpoint && bucket && accessKeyId && secretAccessKey);

const client = storageEnabled
  ? new S3Client({
      endpoint,
      region: process.env.S3_REGION || 'us-east-1',
      forcePathStyle: true,
      credentials: { accessKeyId, secretAccessKey }
    })
  : null;

function need(): S3Client {
  if (!client) throw new Error('Penyimpanan RustFS belum dikonfigurasi (S3_ENDPOINT/S3_BUCKET/S3_ACCESS_KEY/S3_SECRET_KEY).');
  return client;
}

export async function ensureBucket(): Promise<void> {
  const c = need();
  try {
    await c.send(new HeadBucketCommand({ Bucket: bucket }));
  } catch (e: any) {
    const status = e?.$metadata?.httpStatusCode;
    if (status !== 404 && e?.name !== 'NotFound' && e?.name !== 'NoSuchBucket') throw e;
    await c.send(new CreateBucketCommand({ Bucket: bucket }));
    console.log(`[SQC Storage] Bucket "${bucket}" dibuat.`);
  }
}

export async function putObject(key: string, body: Buffer | string, contentType: string): Promise<void> {
  await need().send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: contentType }));
}

export async function getObjectStream(key: string): Promise<{ body: Readable; contentType?: string; size?: number }> {
  const r = await need().send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  return { body: r.Body as Readable, contentType: r.ContentType, size: r.ContentLength };
}

export interface StoredObject {
  key: string;
  size: number;
  last_modified: string | null;
}

export async function listObjects(prefix: string): Promise<StoredObject[]> {
  const out: StoredObject[] = [];
  let token: string | undefined;
  do {
    const r = await need().send(new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, ContinuationToken: token }));
    for (const o of r.Contents || []) {
      if (o.Key) out.push({ key: o.Key, size: o.Size || 0, last_modified: o.LastModified ? o.LastModified.toISOString() : null });
    }
    token = r.IsTruncated ? r.NextContinuationToken : undefined;
  } while (token);
  return out;
}

export async function deleteObject(key: string): Promise<void> {
  await need().send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}

export const storageInfo = () => ({ enabled: storageEnabled, bucket: storageEnabled ? bucket : null });
