## ADDED Requirements

### Requirement: Club portal entry

The public site SHALL expose a shared club portal entry for students, guardians, and staff.

#### Scenario: The sign-in service is unavailable

- **WHEN** someone opens the frontend portal before authentication is integrated
- **THEN** the page states that sign-in is unavailable and offers a sample preview

### Requirement: Preview role workflows

The portal SHALL offer previews for students with linked accounts, parents and guardians, coaches, and club administrators.

#### Scenario: A parent explores the preview

- **WHEN** a parent opens the preview
- **THEN** they can view sample linked children and navigate to their sessions and attendance
