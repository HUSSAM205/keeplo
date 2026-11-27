"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { authMessages, passwordHint } from "@/content/auth";
import { portalMessages, settingsContent } from "@/content/portal";
import { readText, useAuthForm } from "@/lib/auth/use-auth-form";
import { checkEmail, checkNewPassword, checkPhone, compact } from "@/lib/auth/validate";
import { useDevPreview } from "@/lib/dev-preview";
import { phoneMaxLength } from "@/lib/phone";
import type {
  ChangePasswordAction,
  ChangePasswordValues,
  PortalProfile,
  ProfileAction,
  ProfileValues,
} from "@/lib/portal/types";
import { PortalField } from "./PortalField";
import { useFormPreview } from "./form-preview";
import { Divider, ErrorAlert, FormAnnouncement, SuccessAlert, portalCardClass, portalCardTitleClass } from "./ui";

/*
 * Account Settings forms (Figma 266:18729; states "Saved" 282:6266 and
 * "Password error" 282:6456). Same contract as the auth forms: client
 * checks on submit, then the optional `action`. A successful save shows
 * "تم حفظ التغييرات." at the top of the card; a wrong current password comes
 * back from the backend as a field error (settingsContent.password.wrongCurrent).
 * Without an action a valid submit does nothing.
 * Dev previews: ?preview=saved, ?preview=password-error, ?preview=error,
 * ?preview=loading (both forms).
 */

const profile = settingsContent.profile;
const password = settingsContent.password;

function FormAlert({ message }: { message?: string }) {
  return message ? <ErrorAlert>{message}</ErrorAlert> : null;
}

function readProfile(form: HTMLFormElement): ProfileValues {
  const data = new FormData(form);
  return {
    fullName: readText(data, "fullName").trim(),
    email: readText(data, "email").trim(),
    phone: readText(data, "phone").trim(),
    companyName: readText(data, "companyName").trim(),
    taxNumber: readText(data, "taxNumber").trim(),
  };
}

function validateProfile(values: ProfileValues) {
  return compact<keyof ProfileValues>({
    fullName: values.fullName ? undefined : authMessages.proposed.fullNameRequired,
    email: checkEmail(values.email),
    phone: checkPhone(values.phone),
    companyName: undefined,
    taxNumber: undefined,
  });
}

export function ProfileForm({ defaults, action }: { defaults: PortalProfile; action?: ProfileAction }) {
  const preview = useDevPreview();
  const previewState = useFormPreview();
  const [saved, setSaved] = useState(false);
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read: readProfile,
    validate: validateProfile,
    action,
    onSuccess: () => setSaved(true),
  });
  const fields = profile.fields;

  return (
    <form
      {...formProps}
      onChange={(event) => {
        setSaved(false);
        formProps.onChange(event);
      }}
      aria-labelledby="profile-title"
      className={`flex flex-col gap-lg ${portalCardClass}`}
    >
      <h3 id="profile-title" className={portalCardTitleClass}>
        {profile.title}
      </h3>
      {(saved || preview === "saved") && <SuccessAlert>{profile.saved}</SuccessAlert>}
      <FormAlert message={formError ?? previewState.formError} />
      <FormAnnouncement message={announcement} />
      {/* Figma order (right to left): name | email, then company | phone, then tax number. */}
      <div className="grid gap-md md:grid-cols-2">
        <PortalField
          name="fullName"
          required
          requiredMark={false}
          label={fields.fullName.label}
          placeholder={fields.fullName.placeholder}
          autoComplete="name"
          defaultValue={defaults.fullName}
          error={errors.fullName}
        />
        <PortalField
          name="email"
          type="email"
          required
          requiredMark={false}
          ltr
          label={fields.email.label}
          placeholder={fields.email.placeholder}
          autoComplete="email"
          defaultValue={defaults.email}
          error={errors.email}
        />
        <PortalField
          name="companyName"
          label={fields.companyName.label}
          placeholder={fields.companyName.placeholder}
          autoComplete="organization"
          defaultValue={defaults.companyName}
        />
        <PortalField
          name="phone"
          type="tel"
          required
          requiredMark={false}
          ltr
          maxLength={phoneMaxLength}
          label={fields.phone.label}
          placeholder={fields.phone.placeholder}
          autoComplete="tel"
          defaultValue={defaults.phone}
          error={errors.phone}
        />
        <div className="md:col-span-2">
          <PortalField
            name="taxNumber"
            ltr
            label={fields.taxNumber.label}
            placeholder={fields.taxNumber.placeholder}
            defaultValue={defaults.taxNumber}
          />
        </div>
      </div>
      <Divider />
      <Button
        type="submit"
        variant="primary"
        size="sm-lg"
        className="w-full md:w-auto md:self-start"
        loading={submitting || previewState.loading}
        loadingLabel={profile.saving}
      >
        {profile.save}
      </Button>
    </form>
  );
}

function readPassword(form: HTMLFormElement): ChangePasswordValues {
  const data = new FormData(form);
  return {
    currentPassword: readText(data, "currentPassword"),
    newPassword: readText(data, "newPassword"),
    confirmPassword: readText(data, "confirmPassword"),
  };
}

function validatePassword(values: ChangePasswordValues) {
  return compact<keyof ChangePasswordValues>({
    currentPassword: values.currentPassword ? undefined : portalMessages.currentPasswordRequired,
    newPassword: checkNewPassword(values.newPassword),
    confirmPassword: !values.confirmPassword
      ? authMessages.proposed.confirmPasswordRequired
      : values.confirmPassword === values.newPassword
        ? undefined
        : authMessages.fromFigma.passwordMismatch,
  });
}

export function ChangePasswordForm({ username, action }: { username?: string; action?: ChangePasswordAction }) {
  const preview = useDevPreview();
  const previewState = useFormPreview();
  const [saved, setSaved] = useState(false);
  const { errors, formError, announcement, submitting, formProps } = useAuthForm({
    read: readPassword,
    validate: validatePassword,
    action,
    onSuccess: (form) => {
      form.reset();
      setSaved(true);
    },
  });
  const fields = password.fields;
  const currentError = errors.currentPassword ?? (preview === "password-error" ? password.wrongCurrent : undefined);

  return (
    <form
      {...formProps}
      onChange={(event) => {
        setSaved(false);
        formProps.onChange(event);
      }}
      aria-labelledby="password-title"
      className={`flex flex-col gap-lg ${portalCardClass}`}
    >
      <h3 id="password-title" className={portalCardTitleClass}>
        {password.title}
      </h3>
      {saved && <SuccessAlert>{profile.saved}</SuccessAlert>}
      <FormAlert message={formError ?? previewState.formError} />
      <FormAnnouncement message={announcement} />
      {/* Tells password managers which account the new password is for. */}
      <input type="text" name="username" autoComplete="username" value={username ?? ""} hidden readOnly />
      <PortalField
        name="currentPassword"
        type="password"
        required
        requiredMark={false}
        ltr
        label={fields.currentPassword.label}
        placeholder={fields.currentPassword.placeholder}
        autoComplete="current-password"
        error={currentError}
      />
      <PortalField
        name="newPassword"
        type="password"
        required
        requiredMark={false}
        ltr
        label={fields.newPassword.label}
        placeholder={fields.newPassword.placeholder}
        autoComplete="new-password"
        error={errors.newPassword}
        hint={passwordHint}
      />
      <PortalField
        name="confirmPassword"
        type="password"
        required
        requiredMark={false}
        ltr
        label={fields.confirmPassword.label}
        placeholder={fields.confirmPassword.placeholder}
        autoComplete="new-password"
        error={errors.confirmPassword}
      />
      <Button
        type="submit"
        variant="secondary"
        size="sm-lg"
        className="w-full"
        loading={submitting || previewState.loading}
        loadingLabel={password.submitting}
      >
        {password.submit}
      </Button>
    </form>
  );
}
