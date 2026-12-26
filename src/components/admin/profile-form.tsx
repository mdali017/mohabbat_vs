"use client";

import { saveProfile } from "@/app/admin/actions";
import type { Profile } from "@/lib/types";
import { Check, SaveBar, TextArea, TextField, UploadField } from "./fields";
import { useKeptForm } from "./use-kept-form";

export function ProfileForm({ profile }: { profile: Profile }) {
  const { state, pending, onSubmit } = useKeptForm(saveProfile);
  const { errors } = state;
  return (
    <form onSubmit={onSubmit} noValidate className="mt-8 grid max-w-[52rem] gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="name" label="Name" defaultValue={profile.name} maxLength={80} errors={errors} />
        <TextField name="role" label="Role" hint="Shown in Google results." defaultValue={profile.role} maxLength={120} errors={errors} />
      </div>
      <TextField name="headline" label="Headline" hint="The large line at the top of the home page. Six to eight words fit best." defaultValue={profile.headline} maxLength={140} errors={errors} />
      <TextArea name="intro" label="Intro" hint="Under the headline, and in Google results (about 158 characters)." rows={3} maxLength={400} defaultValue={profile.intro} errors={errors} />
      <TextArea name="about" label="About" hint="Leave an empty line between paragraphs." rows={10} maxLength={3000} defaultValue={profile.about} errors={errors} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField name="location" label="Location" defaultValue={profile.location} maxLength={80} errors={errors} />
        <TextField name="email" label="Public email" type="email" defaultValue={profile.email} maxLength={200} errors={errors} />
        <TextField name="github_url" label="GitHub link" type="url" defaultValue={profile.github_url} errors={errors} />
        <TextField name="linkedin_url" label="LinkedIn link" type="url" defaultValue={profile.linkedin_url} errors={errors} />
      </div>
      <UploadField name="cv_url" label="CV" hint="A PDF. The “Read my CV” button appears once this is filled in." accept="application/pdf" defaultValue={profile.cv_url ?? ""} errors={errors} />
      <Check name="available" label="Open for new projects" defaultChecked={profile.available} />
      <SaveBar pending={pending} saved={state.saved} message={state.message} />
    </form>
  );
}
