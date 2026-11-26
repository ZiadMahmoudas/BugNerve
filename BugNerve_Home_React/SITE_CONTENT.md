# BugNerve — Website Content Deck

## Brand Positioning
**AI-assisted bug triage for software teams.**

BugNerve helps engineering teams understand incoming bugs, detect repeated issues, identify the affected component, and recommend the most suitable developer — while keeping every final decision in human hands.

## Home Page

### Hero
**Eyebrow:** AI Bug Triage · Human Control

**Headline:** Understand the bug. Find the right developer. Keep the final decision human.

**Body:** BugNerve connects bug reports, Jira workflow data, and GitHub engineering history to give teams a clearer first pass on every issue. It predicts severity, priority, and component, finds potential duplicates, and recommends developers using real project evidence.

**Primary CTA:** Start Free

**Secondary CTA:** Open Product Demo

**Trust points:** Jira-ready · GitHub-aware · Explainable recommendations · Human-reviewed

### Problem / Value
**Headline:** A bug tracker tells you what happened. BugNerve helps you decide what happens next.

Traditional bug workflows still depend on manual triage, repeated searches, and personal knowledge about who should fix each issue. BugNerve adds an intelligence layer that turns noisy reports into structured, reviewable recommendations.

### Core Workflow
**Understand** — Analyze summary, description, and metadata to predict severity, priority, and component.

**Compare** — Use semantic similarity to surface potential duplicate bugs instead of relying only on keyword search.

**Recommend** — Rank developers using component experience, similar resolved bugs, repository history, file ownership, and workload.

**Review** — Let the Team Leader accept, modify, or reject AI recommendations before assignment.

**Resolve** — Link commits and pull requests, track status, and keep the resolution context attached to the bug.

**Verify** — Let Testers pass the fix and close the bug, or fail verification and reopen it.

## AI Triage Page
**Headline:** Give every new bug a useful first pass.

BugNerve turns unstructured bug reports into structured triage signals. The AI service analyzes the report and returns predicted severity, priority, component, duplicate candidates, and confidence values. These outputs are advisory and remain subject to Team Leader review.

### AI Outputs
- Severity Prediction
- Priority Prediction
- Component Prediction
- Duplicate Candidate Detection
- Developer Recommendations
- Confidence Scores
- Recommendation Explanation

## Developer Intelligence Page
**Headline:** Recommend the developer who already knows this part of the system.

BugNerve builds developer intelligence from repository and historical project data. GitHub history provides evidence such as commits, pull requests, file-level contribution patterns, and component ownership. This evidence is combined with previous bug resolutions and workload to produce a ranked recommendation.

**Explanation example:** “Recommended because this developer has strong authentication-component experience, recent changes in the affected files, and multiple similar resolved bugs.”

## Integrations Page
### Jira
**Use Jira for workflow. Use BugNerve for intelligence.**

BugNerve can import and synchronize Jira issues, then run AI triage and human review on top of the existing workflow. Assignment, status, and verification changes can be synchronized back to Jira when the project is connected.

### GitHub
**Turn repository history into developer context.**

BugNerve synchronizes repository history and uses commits, pull requests, changed files, and contributor activity to build developer intelligence and support developer recommendation.

## Standalone vs Jira Connected
### Standalone Mode
BugNerve acts as the main lightweight bug-management system. Teams can report bugs, assign developers, update status, add resolution details, verify fixes, close issues, and reopen failed fixes without Jira.

### Jira Connected Mode
Jira remains the workflow source of truth while BugNerve adds AI analysis, duplicate detection, developer intelligence, recommendation, explanation, and analytics. Users can perform supported actions from BugNerve and synchronize them with Jira.

## Human-in-the-Loop
**Headline:** AI recommends. Your team decides.

BugNerve is designed as a decision-support platform rather than an autonomous assignment system. Team Leaders review AI results before assignment, developers receive the context behind recommendations, and Testers make the final verification decision.

## Roles
**Admin / Owner** — Manages projects, team members, integrations, subscription, audit logs, and organization-level analytics.

**Team Leader** — Reviews AI triage, evaluates duplicates, reviews developer recommendations, and assigns bugs.

**Developer** — Works on assigned bugs, updates status, links commits or pull requests, and records resolution details.

**Tester** — Reports bugs, tracks submitted issues, verifies resolved bugs, and closes or reopens them based on the result.

## Analytics
**Headline:** Measure the workflow, not just the backlog.

Track bug volume, triage throughput, duplicate decisions, assignment outcomes, resolution time, reopen rate, and AI performance. Because the platform stores both predictions and human decisions, teams can evaluate where the AI is helping and where it needs improvement.

## About
BugNerve is a graduation project focused on practical AI-assisted software engineering. The platform combines traditional bug management with machine learning, natural language processing, semantic similarity, developer-ranking signals, and real-world integrations. Its main design principle is simple: automate analysis, preserve human judgment.

## Final CTA
**Headline:** Bring clarity to your bug backlog.

Connect your workflow, add explainable AI-assisted triage, and help every bug reach the right person with better context.
