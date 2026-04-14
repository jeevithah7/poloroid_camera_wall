"use client";

import { useEffect, useMemo, useState } from "react";
import { AppScaffold } from "@/components/shell/AppScaffold";
import { PhotoCard } from "@/components/studio/PhotoCard";
import { Y2KWindow } from "@/components/y2k/Y2KWindow";
import { supabase } from "@/lib/supabase";
import { useCameraStore } from "@/store/useCameraStore";

export default function SettingsPage() {
  const galleryPhotos = useCameraStore((s) => s.galleryPhotos);
  const wallPhotos = useCameraStore((s) => s.wallPhotos);
  const addPhotoToWall = useCameraStore((s) => s.addPhotoToWall);
  const deleteGalleryPhoto = useCameraStore((s) => s.deleteGalleryPhoto);
  const updatePhotoCaption = useCameraStore((s) => s.updatePhotoCaption);
  const profileName = useCameraStore((s) => s.profileName);
  const setProfileName = useCameraStore((s) => s.setProfileName);
  const [email, setEmail] = useState("guest@polaroid.wall");
  const [avatarText, setAvatarText] = useState("PW");

  useEffect(() => {
    const loadUser = async () => {
      if (!supabase) return;
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) return;
      setEmail(user.email ?? "guest@polaroid.wall");
      const displayName = user.user_metadata?.full_name || user.user_metadata?.name || profileName;
      setProfileName(displayName);
      setAvatarText(displayName.slice(0, 2).toUpperCase());
    };
    void loadUser();
  }, [profileName, setProfileName]);

  const captures = useMemo(() => {
    const byId = new Map<string, (typeof galleryPhotos)[number]>();
    [...wallPhotos, ...galleryPhotos].forEach((photo) => byId.set(photo.id, photo));
    return [...byId.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [galleryPhotos, wallPhotos]);

  return (
    <AppScaffold>
      <Y2KWindow title="Settings / Profile" className="mx-auto w-full max-w-5xl">
        <div className="space-y-4">
          <div className="y2k-border bg-white p-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="y2k-border flex h-16 w-16 items-center justify-center bg-[#b8d4e8] pixel-text text-3xl">{avatarText}</div>
              <div className="flex-1">
                <p className="text-xs opacity-70">Display name</p>
                <input
                  value={profileName}
                  onChange={(e) => {
                    setProfileName(e.target.value);
                    setAvatarText(e.target.value.slice(0, 2).toUpperCase());
                  }}
                  className="y2k-border w-full max-w-sm bg-white px-2 py-1 text-sm"
                />
                <p className="mt-1 text-sm">{email}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="pixel-text mb-2 text-3xl">Your Captures</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {captures.map((photo) => (
                <PhotoCard
                  key={photo.id}
                  id={photo.id}
                  src={photo.src}
                  caption={photo.caption}
                  onDelete={deleteGalleryPhoto}
                  onUpdateCaption={updatePhotoCaption}
                  onAddToWall={(src, caption) => addPhotoToWall({ src, caption })}
                />
              ))}
            </div>
          </div>
        </div>
      </Y2KWindow>
    </AppScaffold>
  );
}
