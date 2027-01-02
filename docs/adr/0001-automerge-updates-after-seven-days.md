# Merge routine updates automatically after seven days

Status: Accepted (2027-01-02)

## Context

About 30 repositories have one maintainer. Renovate left close to a hundred pull requests open, and most were merged without being read. A compromised release is usually found and pulled within days.

## Decision

Minor and patch updates of packages, GitHub Actions and container images wait seven days and merge once the gate is green. Majors, the 0.x minors, and minors of Next, React, Payload and Tailwind stay manual: they can break what visitors see while the checks pass.

## Consequences

- An update of a third-party action can reach a workflow that holds a deploy secret without being read. The waiting period and SHA pins reduce that risk; they do not remove it.
- Own packages do not wait, so a broken shared release reaches every repository at once. The gate of each consumer is the contract test.
- Revisit if a compromised release gets through, or if a second maintainer can review.
