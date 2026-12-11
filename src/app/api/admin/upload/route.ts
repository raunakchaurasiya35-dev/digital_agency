import ImageKit, { toFile } from "@imagekit/nodejs";
import { apiError } from "@/lib/api";
import { hasSameOrigin, requireAdminSession } from "@/lib/auth";

function matchesImageType(buffer: Buffer, mimeType: string) {
  if (mimeType === "image/jpeg") {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  }
  if (mimeType === "image/webp") {
    return buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
  }
  if (mimeType === "image/avif") {
    const brands = buffer.toString("ascii", 8, Math.min(buffer.length, 64));
    return buffer.toString("ascii", 4, 8) === "ftyp" && (brands.includes("avif") || brands.includes("avis"));
  }
  return false;
}

export async function POST(request: Request) {
  const authError = await requireAdminSession();
  if (authError) return authError;
  if (!hasSameOrigin(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 11_000_000) {
    return Response.json({ error: "Image must be smaller than 10 MB." }, { status: 413 });
  }

  const { IMAGEKIT_PRIVATE_KEY, IMAGEKIT_PUBLIC_KEY, IMAGEKIT_URL_ENDPOINT } = process.env;
  if (!IMAGEKIT_PRIVATE_KEY || !IMAGEKIT_PUBLIC_KEY || !IMAGEKIT_URL_ENDPOINT) {
    return Response.json(
      { error: "ImageKit is not configured. Check its three IMAGEKIT environment variables." },
      { status: 503 },
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return Response.json({ error: "Choose an image to upload." }, { status: 400 });
    }
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) {
      return Response.json(
        { error: "Use a JPEG, PNG, WebP, or AVIF image." },
        { status: 415 },
      );
    }
    if (file.size === 0 || file.size > 10 * 1024 * 1024) {
      return Response.json({ error: "Image must be between 1 byte and 10 MB." }, { status: 413 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (!matchesImageType(buffer, file.type)) {
      return Response.json({ error: "The selected file is not a valid image of that type." }, { status: 415 });
    }

    const imageKit = new ImageKit({ privateKey: IMAGEKIT_PRIVATE_KEY });
    const result = await imageKit.files.upload({
      file: await toFile(buffer, file.name),
      fileName: file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 120),
      useUniqueFileName: true,
    });
    if (!result.url || !result.url.startsWith(IMAGEKIT_URL_ENDPOINT)) {
      return Response.json({ error: "ImageKit returned an unexpected image URL." }, { status: 502 });
    }
    return Response.json({ url: result.url });
  } catch (error) {
    return apiError(error);
  }
}
