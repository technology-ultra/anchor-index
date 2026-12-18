---
title: "Mistral releases Mistral 5 Nano and Flash open-weight previews"
summary: "On 17 December 2026 Mistral published preview open weights for Mistral 5 Nano (95.2B total parameters, 6.7B active, sized to serve on a single H100 or H200) and Mistral 5 Flash (422.1B total, 24.1B active), both mixture-of-experts models with a 1M-token context window and text-plus-image input. Nano is the first model Mistral says it jointly pretrained with NVIDIA through the Nemotron Coalition."
why_it_matters: "Downloadable weights at this scale, from a European lab, are a permanent public artifact — and the license is the story as much as the model: a modified MIT that requires a separate commercial license for model-as-a-service businesses and for licensees over $1B in annual revenue. Preserving the exact revisions and shard hashes now makes this preview citable after it is superseded."
impact: "Self-hosters get a frontier-adjacent MoE that fits one data-center GPU (Nano) under terms that are free for most commercial use but not plain MIT; anyone reselling inference or above the revenue threshold needs Mistral's separate license first. Benchmark claims are vendor-reported; the weights, revisions and license text are the verifiable part."
event_date: 2026-12-17
published_at: 2026-12-18
last_verified_at: 2026-12-18
tier: S
score:
  impact: 2
  irreversibility: 2
  longevity: 1
  verifiability: 2
  scarcity: 1
tags: ["mistral", "open-weights", "moe", "preview"]
sources:
  - name: "Mistral 5 Nano Preview model card (Hugging Face, mistralai)"
    url: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview"
    kind: official
    retrieved_at: 2026-12-18
  - name: "Mistral 5 Flash Preview model card (Hugging Face, mistralai)"
    url: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview"
    kind: official
    retrieved_at: 2026-12-18
artifacts:
  - filename: "NemoChonk-Nano-95B-A7B-Preview/consolidated-00001-of-00004.safetensors"
    size_bytes: 19998636842
    sha256: "f7a6ffbcbe96242076b318ede8d13e9e38564722a32408d8518a8120ba25ba3e"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/tree/main"
  - filename: "NemoChonk-Nano-95B-A7B-Preview/consolidated-00002-of-00004.safetensors"
    size_bytes: 19978548978
    sha256: "6b7d762f3d42c0814af95b8072eeb80cf6fdf84bce5a11872cc76d8d7b5f156e"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/tree/main"
  - filename: "NemoChonk-Nano-95B-A7B-Preview/consolidated-00003-of-00004.safetensors"
    size_bytes: 19998712196
    sha256: "c223213ae9037270e62d21d140c9df7dea0811c7f7cd5586b2cb1eeb59e3e1c5"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/tree/main"
  - filename: "NemoChonk-Nano-95B-A7B-Preview/consolidated-00004-of-00004.safetensors"
    size_bytes: 3314684526
    sha256: "259048d286b6ba23b26c9664336be73976a7d9f296ac975420152c9a26b5bf54"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00001-of-00013.safetensors"
    size_bytes: 19994874132
    sha256: "fa8c9c0a6b449f620124dd01286dab9bac6fa60cfb39b351e529c3bb2686db84"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00002-of-00013.safetensors"
    size_bytes: 19999163386
    sha256: "d572ce4404b6b8f483ff6dbb5086baa975ba455c5c3d396fdc5b30153dd14c03"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00003-of-00013.safetensors"
    size_bytes: 19995240146
    sha256: "55e6dd20913bd090a9ca89611538aab7835b568786b13f6634aebb3223158ffc"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00004-of-00013.safetensors"
    size_bytes: 19996607192
    sha256: "82bb28084b716142204bcea8345834e0f32d2513c264dc0b8463209bf299d4e3"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00005-of-00013.safetensors"
    size_bytes: 19999163394
    sha256: "b060a2def6d09351e86be4cc6f5d825e10496bbb4bf1e7ca4e0235f1c5ac0ff5"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00006-of-00013.safetensors"
    size_bytes: 19998591736
    sha256: "199e3d71231aed76c3dab089927ace85f574696a0fa648f836f8a67e4622a1b8"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00007-of-00013.safetensors"
    size_bytes: 19996606784
    sha256: "1c51b1da42807a8ec62915c210636e09b2a0a392913455f57cc1cf8aee24f060"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00008-of-00013.safetensors"
    size_bytes: 19996607224
    sha256: "2775c751a9aaeea0150cb5a7033ddd75ebddad097caa0c70fc5d2a9e1c61cbbe"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00009-of-00013.safetensors"
    size_bytes: 19994619376
    sha256: "b18aa5d06a24a7df365d9b957cd93660c840e4cdabeddf1eade75278c38fa99e"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00010-of-00013.safetensors"
    size_bytes: 19999899902
    sha256: "48306818eb55eaaa8b45973f49a178cede8ea132bc85f7820865c8240a89bd33"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00011-of-00013.safetensors"
    size_bytes: 19996607192
    sha256: "b4aa6d438a0a2204f9e8879abab0c584c92dbfe43bbcbf3884378539e1e88788"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00012-of-00013.safetensors"
    size_bytes: 19997794772
    sha256: "7d5a8025d713aa7ebeab3a70b39e5c6c8631a15ec3c766af33daf6e4dee620ce"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
  - filename: "NemoChonk-Flash-422B-A24B-Preview/consolidated-00013-of-00013.safetensors"
    size_bytes: 18300255634
    sha256: "97b9152b6ad1a3af80d43fbc2bc3923c4afa15f07c0d80a2ba64942b3b213f37"
    hash_origin: official
    download_page: "https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview/tree/main"
corrections: []
draft: false
license: "Mistral 5 Ecosystem Open-Weight License (modified MIT; separate commercial license required for model-as-a-service use or >$1B annual revenue)"
parameters: "Nano 95.2B total / 6.7B active; Flash 422.1B total / 24.1B active"
context_length: "1M tokens"
revision: "Nano 734979ee6f2e51b194a223139ce58b00f7a6dde2; Flash 418b84aa0a1f4c912fe220f544f515a44b259389"
model_card: "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview"
---

## What happened

Mistral published preview weights for two Mistral 5 models on
17 December 2026 under the family name NemoChonk: Nano
(95.2B total / 6.7B active parameters, four safetensors shards,
about 63 GB) and Flash (422.1B / 24.1B, thirteen shards, about
258 GB). Both list a 1M-token context window, text and image
input, and tunable reasoning effort. The Nano card states it is
the first model Mistral jointly pretrained with NVIDIA through
the Nemotron Coalition, and that it serves on one H100 or H200.

## Verification

Revisions and every shard SHA-256 above were read from the
Hugging Face API for the official mistralai repositories on
18 December 2026 (hash origin: official LFS object IDs).
License terms were read from the LICENSE.md shipped in the
Nano repository the same day. Both models are labelled
previews, so weights and terms may change before a final
release; this entry freezes the preview state.
