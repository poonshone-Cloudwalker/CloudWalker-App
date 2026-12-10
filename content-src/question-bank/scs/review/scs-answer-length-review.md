# Answer-length re-authoring review — SCS

Pack file: `content-packs/aws-scs-c03-practice.json`  
Pack version: 2026.12.08  
Checksum: `2fded5775aa01b4202d55ed55ddc951f8ec59810eb2bde6fcbec47d4689d9ad6`

This batch fixes 1 questions whose correct answer was a length giveaway (correct option >1.25x the second-longest).

**Method (correct answers are never changed in substance):** the correct option is kept intact and the longest distractor is extended with that distractor own rationale plus a coherent tail, so length no longer signals the answer; for a small number the correct option was shortened to a concise but complete form. `correct_index`, supported facts and `docLinks` are preserved; answer-letter counts are unchanged.

> Draft packs for your review. Extended distractor wording (option + rationale tail) is functional but may want light copy polish; correct answers are unchanged.

---
### aws-scs-c03-195

- **Domain:** 6. Security Foundations and Governance (D6) — 6.1 Develop a strategy to centrally deploy and manage AWS accounts
- **Type / difficulty:** scenario / medium

**Stem:** A company with eighty member accounts in AWS Organizations finds that security notifications from AWS reach former employees. The security alternate contact must be set to the security team's mailbox in every member account. The team wants to do this from one place without signing in to each member account. What should the team do?

- [ ] Sign in to each member account with its root user and update the security alternate contact on its account settings page — Signing in to each account with root is the per-account work the team wants to avoid.
- [x] From the management account or a delegated admin account, update the security alternate contact for each member account through Organizations or the account management API.
- [ ] Create an SNS topic in the management account and subscribe the security mailbox so that AWS sends notifications to it.
- [ ] Attach an SCP that denies changes to account contacts so that the existing contacts cannot be altered further by members.

**Correct rationale:** Alternate contacts for member accounts can be updated centrally from the management or delegated admin account.

**Docs:**
- [Update the alternate contacts for your AWS account](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-alternate.html)
