"use client";

import { ImageUploadField } from "@/components/admin/ImageUploadField";

export function ProfilePhotoField({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <ImageUploadField
      label="Profile photo"
      name="imageUrl"
      uploadEndpoint="/api/about-upload"
      defaultValue={defaultValue}
    />
  );
}
