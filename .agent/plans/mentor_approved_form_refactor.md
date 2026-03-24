
# Implementation Plan - MentorApprovedForm Refactor

Refactor `MentorApprovedForm.tsx` to align with Vercel React Best Practices and Web Interface Guidelines.

## Proposed Changes

### 1. Fix Logic Errors
- **TimeZone Field**: Correction of `timezone` -> `timeZone` in `setFieldValue` to match `initialValues`.

### 2. Form & Accessibility Improvements (Web Interface Guidelines)
- **Labels**: Add visible `label` props to `TextInput` components.
- **Input Types**: Set `type="email"` for the email field.
- **Autocomplete**: Add `autoComplete` attributes.
- **Spellcheck**: Disable spellcheck for username and email.
- **Validation**: Add validation methodology to `useForm`.
- **Button State**: Add loading state handling for the submit button.
- **Button Label**: Change "Approved" to "Approve Mentor" (action-oriented).

### 3. Navigation & State
- **Tabs**: Add `defaultValue="info"` to ensure consistent initial state.

### 4. Code Quality
- **Handler Extraction**: Extract `handleAvailabilitySave` to a stable function to improve readability and reduce inline code in render.

## Verification
- Check that the form can be submitted (mock console log).
- Verify type safety for `timeZone`.
- Verify input attributes in the DOM (labels, autocomplete, type).
