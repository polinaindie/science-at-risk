# Scientist onboarding: process notes for developers

From the Soft Serve meeting of 20 November. **No UI is drawn for this**: it is a back-office
process the Go portal has to support. The scientist-facing parts (the form and the cabinet)
are in `cabinet/`.

## Today (manual)

1. A scientist is invited through a Google Form.
2. The team checks plagiarism in Dissergate and does desk research.
3. Someone types the profile into the platform by hand.

## Proposed flow

1. **Open hidden form, no login.** Not linked from the site; shared by link only. Collects
   what the profile needs (see `content-model/scientist.md`). Spam protection: see open
   question 3 (captcha).
2. **Verifiers' queue (admin database).** Each application is *accepted* or *rejected*.
   A rejection needs a **reason** (required, free text, kept with the application).
3. **Admins fill in the profile first.** Before the scientist ever logs in, an admin creates
   the profile from the accepted application.
4. **Invitation and cabinet.** The scientist gets the invitation and opens its link
   (`/invite/{token}`). The link starts with the profile, not with a password: the first-fill
   wizard opens at once and the draft is saved as they go. After the last step the page asks
   for a password of their own (`cabinet/invite.html`, at `/invite/{token}/password`), and only
   then the cabinet opens, with the profile already sent for review. The token must stay valid
   through the whole wizard (14 days, used up when the password is saved), and the draft belongs
   to the token, so a person can leave and come back to the same link.
5. **Changes go through a moderator.** The scientist proposes edits in the cabinet; a
   moderator approves them before they appear on the public profile.

## What the portal needs

| Need | Note |
|---|---|
| Application record | Status: `new`, `accepted`, `rejected`; `rejection_reason` required when rejected; who decided and when. |
| Verifier role | Can list, accept, reject. Cannot edit published profiles. |
| Admin role | Creates profiles from accepted applications; sends invitations. |
| Moderator role | Approves or rejects scientist-proposed changes, with a reason on rejection. |
| Edit proposals | A scientist's change is stored as a draft next to the live profile; the public page shows the live one until approved. |
| Notifications | Scientist is told when a change is approved or rejected (letters in `cabinet/email/`). |

## Rules already built into the form (so the form and the check agree)

- ORCID is required; publication and project links are required.
- Expert and professional experience: at most 7 items.
- "Not published on the site" block (recommenders) is for profile verification only.

## Open

Roles may be one person or several; the number of verifiers, the retention of rejected
applications and the text of the rejection letter are not decided. Add them to
`open-questions.md` once the team answers.
