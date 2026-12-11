"use client";

import { useState } from "react";
import { mockUser } from "../../mock-data/user";
import ProfilePhoto from "../../components/settings/ProfilePhoto";
import PersonalInformation from "../../components/settings/PersonalInformation";

export default function SettingsPage() {
  const [savedName, setSavedName] = useState(mockUser.fullName);
  const [savedPhoto, setSavedPhoto] = useState<string | null>(
    mockUser.profilePhoto
  );

  const [fullName, setFullName] = useState(mockUser.fullName);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(
    mockUser.profilePhoto
  );

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleImageChange = (file: File) => {
    setError("");
    setSuccess("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please choose a JPG, PNG or WebP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be 5 MB or less.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfilePhoto(reader.result);
      }
    };

    reader.onerror = () => {
      setError("Unable to preview this image. Please try another.");
    };

    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const trimmedName = fullName.trim();

    if (!trimmedName) {
      setError("Full name is required.");
      setSuccess("");
      return;
    }

    if (trimmedName.length < 2) {
      setError("Full name must contain at least 2 characters.");
      setSuccess("");
      return;
    }

    setSavedName(trimmedName);
    setSavedPhoto(profilePhoto);
    setFullName(trimmedName);
    setError("");
    setSuccess("Your profile changes have been saved.");
  };

  const handleCancel = () => {
    setFullName(savedName);
    setProfilePhoto(savedPhoto);
    setError("");
    setSuccess("");
  };

  const handleRemovePhoto = () => {
    setProfilePhoto(null);
    setError("");
    setSuccess("");
  };

  return (
    <main className="settings-page">
      <header className="settings-header">
        <div className="settings-title-group">
          <span className="eyebrow">ACCOUNT</span>
          <h1>Settings</h1>
          <p>
            Manage your profile information and personal details.
          </p>
        </div>
      </header>

      <div className="settings-content">
        <section className="settings-card">
          <div className="card-heading">
            <div>
              <h2>Profile</h2>
              <p>
                Update your profile photo and personal information.
              </p>
            </div>
          </div>

          <ProfilePhoto
            image={profilePhoto}
            onImageChange={handleImageChange}
            onRemove={handleRemovePhoto}
          />

          <div className="card-divider" />

          <PersonalInformation
            fullName={fullName}
            email={mockUser.email}
            onNameChange={(name) => {
              setFullName(name);
              setError("");
              setSuccess("");
            }}
          />

          {error && (
            <p className="feedback-message error-message" role="alert">
              {error}
            </p>
          )}

          {success && (
            <p className="feedback-message success-message" role="status">
              {success}
            </p>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="button-secondary"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="button"
              className="button-primary"
              onClick={handleSave}
            >
              Save changes
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}