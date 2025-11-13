import React, { useEffect, useMemo, useState } from "react";
import styles from "./Profile.module.css";
import AvatarImage from "../assets/Avatar.png"; // ✅ your fixed avatar

const STORE_KEY = "userProfile";

const defaultProfile = {
  firstName: "",
  lastName: "",
  email: "",
};

export default function Profile() {
  const [profile, setProfile] = useState(defaultProfile);
  const [draft, setDraft] = useState(defaultProfile);   // used while editing
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Load saved profile once
  useEffect(() => {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        setProfile({ ...defaultProfile, ...parsed });
      } catch { /* ignore */ }
    }
  }, []);

  // Derived full name
  const fullName = useMemo(() => {
    const f = profile.firstName?.trim() || "";
    const l = profile.lastName?.trim() || "";
    return (f + " " + l).trim() || "Unnamed User";
  }, [profile]);

  // Enter edit mode
  const startEdit = () => {
    setDraft(profile);   // copy current into draft
    setIsEditing(true);
    setMessage("");
  };

  // Cancel edit
  const cancelEdit = () => {
    setDraft(profile);
    setIsEditing(false);
    setMessage("");
  };

  // Save draft -> profile
  const saveEdit = (e) => {
    e?.preventDefault();
    const errs = validate(draft);
    if (errs) {
      setMessage(errs);
      return;
    }
    setSaving(true);
    const next = { ...draft };
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
    setTimeout(() => {
      setProfile(next);
      setSaving(false);
      setIsEditing(false);
      setMessage("Profile saved.");
      setTimeout(() => setMessage(""), 1200);
    }, 250);
  };

  const validate = (p) => {
    if (!p.firstName.trim()) return "First name is required.";
    if (!p.lastName.trim()) return "Last name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email.trim()))
      return "Enter a valid email address.";
    return "";
  };

  const onDraftChange = (field) => (e) =>
    setDraft((d) => ({ ...d, [field]: e.target.value }));

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>User Profile</h1>

        {!isEditing ? (
          <button className={styles.editBtn} onClick={startEdit} aria-label="Edit profile">
            Edit
          </button>
        ) : (
          <div className={styles.editActions}>
            <button className={styles.cancelBtn} type="button" onClick={cancelEdit}>
              Cancel
            </button>
            <button className={styles.saveBtn} type="button" onClick={saveEdit} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      <div className={styles.card}>
        {/* Avatar + name block */}
        <div className={styles.topRow}>
          <div className={styles.avatar}>
            <img src={AvatarImage} alt="User avatar" />
          </div>
          <div className={styles.identity}>
            <div className={styles.fullName}>{fullName}</div>
            <div className={styles.emailText}>{profile.email || "—"}</div>
          </div>
        </div>

        {/* Details */}
        {!isEditing ? (
          <div className={styles.viewTable} role="group" aria-label="Profile details">
            <div className={styles.item}>
              <span className={styles.label}>First Name</span>
              <span className={styles.value}>{profile.firstName || "—"}</span>
            </div>
            <div className={styles.item}>
              <span className={styles.label}>Last Name</span>
              <span className={styles.value}>{profile.lastName || "—"}</span>
            </div>
            <div className={styles.item}>
              <span className={styles.label}>Email</span>
              <span className={styles.value}>{profile.email || "—"}</span>
            </div>
          </div>
        ) : (
          <form className={styles.form} onSubmit={saveEdit} noValidate>
            <div className={styles.row2}>
              <label className={styles.formLabel}>
                First Name
                <input
                  className={styles.input}
                  value={draft.firstName}
                  onChange={onDraftChange("firstName")}
                  placeholder="e.g., Layan"
                  autoFocus
                />
              </label>
              <label className={styles.formLabel}>
                Last Name
                <input
                  className={styles.input}
                  value={draft.lastName}
                  onChange={onDraftChange("lastName")}
                  placeholder="e.g., A."
                />
              </label>
            </div>

            <label className={styles.formLabel}>
              Email
              <input
                className={styles.input}
                type="email"
                value={draft.email}
                onChange={onDraftChange("email")}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>

            {/* Hidden submit to allow Enter key */}
            <button type="submit" className={styles.hiddenSubmit}>Save</button>
          </form>
        )}

        {message && <div className={styles.toast}>{message}</div>}
      </div>
    </div>
  );
}
