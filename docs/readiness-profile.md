# Readiness profile (CloudWalker to Cloud Boardroom)

A readiness profile is a signed JSON file exported from CloudWalker (Progress, Graduation handshake) when a Professional Architect track is marked Ready. Cloud Boardroom imports it to unlock its junior-to-principal scenarios. It is a file handoff: nothing is uploaded and the apps are not connected.

## Format

```json
{
  "format": "cloudwalker-readiness-profile",
  "v": 1,
  "payload": {
    "issuedAt": "2027-01-10",
    "learner": { "name": "Pat Example" },
    "track": { "exam": "PCA", "name": "Google Cloud Professional Cloud Architect", "vendor": "Google Cloud", "tier": "professional" },
    "readiness": {
      "verdict": "ready", "label": "Exam-ready", "checksMet": 4, "checksTotal": 4,
      "checks": [{ "id": "sim", "label": "Your last two full simulations are each 80% or higher", "met": true }],
      "rules": { "sim": 80, "dom": 70, "fresh": 70, "drills": 3 }
    },
    "domains": [{ "name": "1. Designing and planning a cloud solution architecture", "weight": 24, "score": 82, "enough": true }],
    "evidence": { "simulations": 2, "drills": 5, "dossierKeyId": "357577e6d09c6012" },
    "notice": "..."
  },
  "publicKey": { "kty": "EC", "crv": "P-256", "x": "...", "y": "..." },
  "keyId": "357577e6d09c6012",
  "signature": "base64url"
}
```

## What an importer should do

1. Check `format` is `cloudwalker-readiness-profile` and `v` is 1.
2. Verify the signature. Canonicalize `payload` by sorting object keys at every level (arrays keep their order) and serializing with `JSON.stringify` and no spaces. Verify with ECDSA P-256 and SHA-256 over the UTF-8 bytes, using the signature in IEEE P1363 form (raw r and s, base64url) and `publicKey`. `keyId` is the first 8 bytes, in hex, of the SHA-256 of the canonical JSON of `{crv, kty, x, y}`. The reference implementation is `pdVerify` in `src/js/features/640-skill-dossier.js`.
3. Accept only if `payload.readiness.verdict` is `ready`, `checksMet` equals `checksTotal`, and every entry in `checks` has `met: true`. A rejected file should say which condition failed.
4. Use `track.exam` as the track to unlock. Keep `keyId` so a later profile from the same key can be recognized.

## What a valid signature does and does not mean

It means the file was not edited after the key holder signed it. It does not prove who the learner is, or that the practice was done honestly: the key is made on the learner's own device and the name is typed by the learner. Boardroom should treat the profile as a convenience for unlocking scenarios, not as a credential.

## Privacy

Only what Boardroom needs is included: the track, the readiness checks and their rules, per-domain scores, counts of simulations and drills. No answers, notes, links or free text.
