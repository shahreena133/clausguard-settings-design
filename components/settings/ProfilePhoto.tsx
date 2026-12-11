"use client";

import { useRef } from "react";

interface ProfilePhotoProps {
  image: string | null;
  onImageChange: (file: File) => void;
  onRemove: () => void;
}

export default function ProfilePhoto({
  image,
  onImageChange,
  onRemove,
}: ProfilePhotoProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <section className="profile-photo-section">
      <div className="profile-avatar">
        {image ? (
          <img src={image} alt="Profile preview" />
        ) : (
          <span>AK</span>
        )}
      </div>

      <div className="profile-photo-content">
        <h3>Profile photo</h3>
        <p>Upload a photo to personalize your account.</p>

        <div className="profile-photo-actions">
          <button
            type="button"
            className="button-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            Change photo
          </button>

          {image && (
            <button
              type="button"
              className="button-text"
              onClick={onRemove}
            >
              Remove photo
            </button>
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          hidden
          onChange={(event) => {
            const file = event.target.files?.[0];

            if (file) {
              onImageChange(file);
            }

            event.target.value = "";
          }}
        />
      </div>
    </section>
  );
}