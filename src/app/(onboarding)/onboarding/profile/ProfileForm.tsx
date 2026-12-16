"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { AvatarPicker } from "@/components/onboarding/AvatarPicker";
import { CropDialog } from "@/components/onboarding/CropDialog";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { TextField } from "@/components/ui/TextField";
import { api, ApiError } from "@/lib/client/api";
import { useProfile } from "@/lib/client/auth-flow";
import { checkAvatarFile, normaliseUsername } from "@/lib/validation";

type PhotoError = "required" | "too-large" | "wrong-type" | null;
type Crop = { status: "ready"; src: string } | { status: "failed" } | null;

const PHOTO_ERRORS: Record<Exclude<PhotoError, null>, string> = {
  required: "A profile photo is required",
  "too-large": "This file is too large. Please use a PNG or JPG under 5MB.",
  "wrong-type": "This file type isn't supported. Please use a PNG or JPG under 5MB.",
};

export function ProfileForm() {
  const router = useRouter();
  const ids = { first: useId(), last: useId(), user: useId(), userErr: useId(), photoErr: useId() };
  const fileRef = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useProfile();

  const [firstName, setFirstName] = useState(saved.firstName);
  const [lastName, setLastName] = useState(saved.lastName);
  const [username, setUsername] = useState(saved.username);
  const [photo, setPhoto] = useState<string | null>(saved.photo);
  const [photoError, setPhotoError] = useState<PhotoError>(null);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [crop, setCrop] = useState<Crop>(null);
  const [loading, setLoading] = useState(false);

  const filled = Boolean(firstName.trim() && lastName.trim() && username.trim());

  function pickFile() {
    if (fileRef.current) {
      fileRef.current.value = "";
      fileRef.current.click();
    }
  }

  function onFile(file: File | undefined) {
    if (!file) return;
    const problem = checkAvatarFile(file);
    if (problem) {
      setPhotoError(problem);
      return;
    }
    setPhotoError(null);
    // Decode first so a broken / unreadable file shows "Upload failed" instead of a blank cropper.
    const url = URL.createObjectURL(file);
    const probe = new window.Image();
    probe.onload = () => setCrop({ status: "ready", src: url });
    probe.onerror = () => {
      URL.revokeObjectURL(url);
      setCrop({ status: "failed" });
    };
    probe.src = url;
  }

  function closeCrop() {
    if (crop?.status === "ready") URL.revokeObjectURL(crop.src);
    setCrop(null);
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!filled) return;
    if (!photo) {
      setPhotoError("required");
      return;
    }
    setLoading(true);
    try {
      const res = await api<{ next: string }>("/api/profile", {
        body: { firstName, lastName, username, hasPhoto: true },
      });
      setSaved({ firstName, lastName, username: normaliseUsername(username), photo });
      router.push(res.next);
    } catch (e) {
      setLoading(false);
      if (e instanceof ApiError && e.status === 409) {
        setUsernameError(e.message);
        setSuggestions((e.data.suggestions as string[]) ?? []);
      } else {
        setUsernameError(e instanceof ApiError ? e.message : "Something went wrong.");
      }
    }
  }

  const handle = normaliseUsername(username) || "username";
  const buttonVariant = photoError ? "muted" : photo ? "brand" : "primary";

  return (
    <section
      aria-labelledby="profile-title"
      className="w-full max-w-[440px] rounded-2xl border border-line bg-white px-6 py-10 shadow-card-lg animate-pop-in sm:px-10 sm:py-12"
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col items-center gap-6 font-inter">
        <h1 id="profile-title" className="text-center text-[28px] font-bold leading-[33.9px] text-ink-800">
          Complete your profile
        </h1>
        <p className="text-center text-sm leading-[16.9px] text-ink-600">This is how fans will see you.</p>

        <AvatarPicker photo={photo} invalid={Boolean(photoError)} onPick={pickFile} />
        <input
          ref={fileRef}
          type="file"
          accept="image/png,image/jpeg"
          className="sr-only"
          tabIndex={-1}
          aria-hidden
          onChange={(e) => onFile(e.target.files?.[0])}
        />
        {photoError ? (
          <FieldError
            id={ids.photoErr}
            tone="deep"
            iconSize={16}
            iconClassName={photoError === "required" ? "text-danger-soft" : "text-ink-800"}
            className="-my-0.5 justify-center text-center"
          >
            {PHOTO_ERRORS[photoError]}
          </FieldError>
        ) : null}

        <div className="grid w-full grid-cols-2 gap-3">
          <Field id={ids.first} label="First Name">
            <TextField
              id={ids.first}
              inter
              autoComplete="given-name"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </Field>
          <Field id={ids.last} label="Last Name">
            <TextField
              id={ids.last}
              inter
              autoComplete="family-name"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Field>
        </div>

        <Field id={ids.user} label="Username">
          <TextField
            id={ids.user}
            inter
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="Choose a username"
            value={username}
            invalid={Boolean(usernameError)}
            aria-describedby={usernameError ? ids.userErr : undefined}
            onChange={(e) => {
              setUsername(normaliseUsername(e.target.value));
              setUsernameError(null);
              setSuggestions([]);
            }}
          />
          {usernameError ? (
            <>
              <FieldError id={ids.userErr}>{usernameError}</FieldError>
              {suggestions.length ? (
                <div className="flex flex-wrap items-start gap-2">
                  <span className="text-xs leading-[14.5px] text-[#73737a]">Try:</span>
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setUsername(s);
                        setUsernameError(null);
                        setSuggestions([]);
                      }}
                      className="rounded-full bg-[#f2f2f5] px-2.5 py-1 text-xs leading-[14.5px] text-ink-950 transition-colors hover:bg-[#e8e8ee]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : null}
            </>
          ) : null}
        </Field>

        <p className="text-xs leading-[14.5px] text-ink-500" aria-live="polite">
          creators.app/{handle}
        </p>

        <Button
          type="submit"
          fullWidth
          variant={buttonVariant}
          disabled={!filled}
          loading={loading}
          className="font-inter font-medium"
        >
          Continue
        </Button>
      </form>

      {crop ? (
        crop.status === "ready" ? (
          <CropDialog
            status="ready"
            src={crop.src}
            onCancel={closeCrop}
            onSave={(dataUrl) => {
              setPhoto(dataUrl);
              setPhotoError(null);
              closeCrop();
            }}
          />
        ) : (
          <CropDialog
            status="failed"
            onCancel={closeCrop}
            onRetry={() => {
              closeCrop();
              pickFile();
            }}
          />
        )
      ) : null}
    </section>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-medium leading-[15.7px] text-ink-600">
        {label}
      </label>
      {children}
    </div>
  );
}
