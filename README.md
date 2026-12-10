# Morph.cool Engineering Proof, Audio Null-Test & OpenAPI 3.1

Verifiable benchmarks, zero-upload browser proofs, and the canonical OpenAPI 3.1 compute specification for **[Morph](https://morph.cool)** — a browser-based, privacy-first creative suite (`11` studios, `183` tools, `451` live file conversion pairs across `69` formats, `51` PDF utilities, `202` calculators, `200+` fonts, and native Apple Silicon Mac apps).

> **Zero-Upload Architecture:** Core editing and file conversion execute locally inside browser RAM via WebAssembly and WebGPU. Files never touch Morph servers unless you explicitly invoke an optional server-side AI or compute API action.

---

## Live Proof Surfaces on `morph.cool`

| Surface | URL | What It Proves |
|---|---|---|
| **Local WASM Conversion Benchmark** | https://morph.cool/blog/local-wasm-conversion-zero-upload-benchmark | `451` live conversion pairs across `69` formats, `0` bytes uploaded, honest disclosure of `14` unsupported browser codecs |
| **Music Studio Audio Null-Test** | https://morph.cool/blog/music-studio-audio-null-test-benchmark | `569` golden WAV null tests: `-116.9 dBFS` full-mix self-null, `<= -150 dBFS` reverb, `-240 dBFS` time-stretch, `<= -87 dBFS` true-peak limiter |
| **PDF X-Ray & Zero-Upload Compliance** | https://morph.cool/blog/pdf-xray-sanitize-security-audit | All `51` PDF tools (X-Ray, Sanitize, Redact, OCR, Bates numbering) run locally in browser RAM for HIPAA & legal workflows |
| **Architecture & Pricing Comparison** | https://morph.cool/blog/morph-vs-cloud-creative-suites | Morph vs. Adobe Creative Cloud, Photopea, Canva, CloudConvert, and Loom |
| **OpenAPI 3.1 Compute Spec** | https://api.morph.cool/openapi.json | Machine-readable API specification (`Link: <https://api.morph.cool/openapi.json>; rel="service-desc"`) |
| **AI Discovery Endpoints** | https://morph.cool/llms.txt · https://morph.cool/llms-full.txt | Canonical product, pricing, studio, and format index (`Accept: text/markdown` supported) |

---

## Run the Zero-Upload Verification Yourself

This repo includes a standalone Playwright script (`verify-zero-upload.mjs`) that opens a real conversion route on `https://morph.cool/heic-to-jpg` (or `/convert`) or `/pdf/merge`, inspects **every outgoing network request and payload**, and verifies that zero file bytes are transmitted to Morph or any third-party server.

```bash
npm install playwright
node verify-zero-upload.mjs
```

---

## Pricing & Licensing Summary (Verified `content/pricing-truth.json`)

| Plan | Price | Scope |
|---|---|---|
| **Free (Browser)** | `$0` (no account) | 1 file at a time across all non-AI tools & converters + `0.25 MP` on-device AI preview (`10` starter credits/day when signed in) |
| **Credits** | `$0.01/credit` (never expire) | Packs: `500/$5`, `2,200/$20`, `6,000/$50`, `26,000/$200` (`2` credits full-size on-device AI export, `10` credits server AI image gen/edit, `1` credit API compute call) |
| **Solo Engine (No AI)** | `$1.99/mo` | Any 1 standalone engine as a native macOS app across unlimited Macs + non-AI web Pro + Font Studio Pro (excludes Podcast Editor) |
| **Morph Pro** | `$9.99/mo` or `$99/yr` | All `11` studios + Podcast Editor + `1,400` credits/mo + live collaboration + Morph API + WOFF2 web fonts + batch + Annual Foundry Vault perpetual font license (`$99/yr`) |

---

## Included Files

- [`openapi.json`](./openapi.json) — Copy of `https://api.morph.cool/openapi.json` (OpenAPI `3.1.0`)
- [`verify-zero-upload.mjs`](./verify-zero-upload.mjs) — Reproducible zero-upload network-payload verifier
