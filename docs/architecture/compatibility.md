# Candidate project compatibility

The proposed boundaries below are design assumptions for workshop demos. Confirm each product's approved requirements before using a starter.

## Standalone

- **SmartSpend** fits one user's synthetic expense entries, categories and budget summaries. Bank imports, sensitive financial data and cross-device history need a separate design.
- **StockWise** fits one device recording sample products, stock changes and low-stock views. Multiple staff or locations require shared persistence, permissions and concurrent update rules.
- **StudyBuddy** fits local notes, flashcards or study sessions. Use manually created synthetic material. In-app AI, shared classes and synced progress require separate scope.
- **BizAssist** fits a single operator tracking manually entered synthetic enquiries. Team inboxes, customer submissions, notification delivery and real contact information require a backend and privacy review.

## Full-stack

- **SkillConnect** can store synthetic profiles, listings and requests. Identity, authorization, messaging and moderation need explicit design before a real marketplace opens.
- **EventHub** can store events, registrations and check-ins shared across devices. Define duplicate and capacity constraints. Attendee identity, real contact details and offline check-in need separate decisions.
- **CommunityCare** can store synthetic needs and resource offers with match status. Clarify matching rules and visibility. Use fictitious records because real requests can identify vulnerable people.
- **FoodLink** can store synthetic donations and claim status. Use an atomic conditional update for competing claims. Real pickup details, notifications and food-handling processes need separately approved requirements.
