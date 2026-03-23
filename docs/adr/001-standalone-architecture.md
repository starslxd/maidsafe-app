# ADR 001: MaidSafe Standalone Architecture

## Status
Accepted

## Context
The user requested a "Maid Assistant" project to monitor child safety via location tracking and manage household expenses via receipt scanning. Unlike the primary VioFamily project, this is a minor, standalone tool for a specific household dynamic.

## Decision
We will build MaidSafe as a **standalone** ecosystem consisting of:
1. **`maidsafe-app`**: An Expo (React Native) project focusing on ease of use for the staff.
2. **`maidsafe-infra`**: A Supabase-backed infrastructure providing real-time location logs and secure image storage.

## Rationale
- **Isolation**: Keeps household staff data separate from the main VioFamily child-growth data.
- **Simplicity**: Allows for faster iteration on a minor project without the overhead of the main app's complexity.
- **Privacy**: High-frequency location monitoring for staff requires strict RLS policies, which are easier to manage in a dedicated schema.

## Consequences
- Requires separate GitHub repositories.
- Requires secondary Supabase project/bucket configuration.
