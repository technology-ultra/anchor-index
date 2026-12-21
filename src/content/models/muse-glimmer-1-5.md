---
title: "Meta releases Muse Glimmer 1.5 open weights under Apache 2.0"
summary: "Meta Superintelligence Labs published Muse Glimmer 1.5, a roughly 29.6B-parameter dense multimodal model (including a roughly 1.8B perception encoder) with text, image and video input, a 1M+ token context window, and Apache 2.0 open weights. The BF16 checkpoint is about 59.6 GB across 12 safetensors shards; Meta also ships quantization-aware NVFP4 and INT4 variants with DFlash-2 drafters and a local muse-inference runtime."
why_it_matters: "Apache 2.0 weights from Meta at a size aimed at local deployment are a permanent public artifact, and the quantized variants are part of the release rather than community afterthoughts. Preserving the exact BF16 revision and shard hashes now makes this release citable after it is superseded."
impact: "Self-hosters get a frontier-adjacent multimodal model designed for agentic and coding workflows on local hardware, under a plain Apache 2.0 license with no revenue or service carve-outs. Benchmark claims on the model card are vendor-reported; the weights, revision and license text are the verifiable part."
event_date: 2026-12-18
published_at: 2026-12-21
last_verified_at: 2026-12-21
tier: S
score:
  impact: 2
  irreversibility: 2
  longevity: 1
  verifiability: 2
  scarcity: 1
tags: ["meta", "open-weights", "multimodal", "apache-2.0"]
sources:
  - name: "Muse Glimmer 1.5 model card (Hugging Face, meta-models)"
    url: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
    kind: official
    retrieved_at: 2026-12-21
artifacts:
  - filename: "model-00001-of-00012.safetensors"
    size_bytes: 2689663104
    sha256: "92cbecd24438599fc8600ded73eb185ed89abc1dc4fb92d8613cbc9ae98bdcb9"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00002-of-00012.safetensors"
    size_bytes: 5157085800
    sha256: "ad167f48c44a5a82a9e4202f9ec31aa5f6f8a98c8a786f660bfc99e717a2b044"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00003-of-00012.safetensors"
    size_bytes: 5275714584
    sha256: "5adc0fc5668e126c84e222d1b317d7a1a4000bc1c25a2b5d70a96d51574a5cdf"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00004-of-00012.safetensors"
    size_bytes: 5105266576
    sha256: "eacf17a529b17c5ebfd9b5c7b9811970406bb9b7aace5cc0527de08dbca06223"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00005-of-00012.safetensors"
    size_bytes: 5105266600
    sha256: "d8b455f4ab64a11e553226bdfd093a595c17c7c882a02e2de98601aa6d152e39"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00006-of-00012.safetensors"
    size_bytes: 5275714656
    sha256: "c3e1a6c1c05831d0a19ecf19bac071d87937295b3c6cd0cdb46a283ca809d5e8"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00007-of-00012.safetensors"
    size_bytes: 5105266600
    sha256: "cb1b66d828c1e299b1726532997c6b18efcb9aeeb449c58ad6e1560559a48ee8"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00008-of-00012.safetensors"
    size_bytes: 5105266600
    sha256: "6439f7f1a08e990aeecea3b52ae5e90d6ee3e3d55a97d46f0a10272dfa904fdf"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00009-of-00012.safetensors"
    size_bytes: 5275714656
    sha256: "33a78917ab1bc81f583bf663fb4f2c70f05b0159f75134b27c43bf3dd75bbdd7"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00010-of-00012.safetensors"
    size_bytes: 5105266600
    sha256: "e894e20ca66d8c5af47f05e52884ce558fae2b165b73d3b7734a72794e78af34"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00011-of-00012.safetensors"
    size_bytes: 5105266600
    sha256: "97d7399778057b6d313c45b1603c43e6ca27cdc3259c0496c136d56f56557105"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
  - filename: "model-00012-of-00012.safetensors"
    size_bytes: 5247940376
    sha256: "afabe749552c201b438c6a9a8d2fddfb5a7cddee03195f4907df1b6ed2eeb43a"
    hash_origin: official
    download_page: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/tree/main"
corrections: []
draft: false
license: "Apache 2.0"
parameters: "~29.6B total (dense, including ~1.8B perception encoder)"
context_length: "1M+ tokens"
revision: "4bc2b4050e6e7ea0d989131dbe55d7eb5b1a72aa"
model_card: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
---

## What happened

Meta Superintelligence Labs published Muse Glimmer 1.5 open
weights in December 2026, with the BF16 repository last
modified 18 December 2026. The model card describes a dense
causal transformer of about 29.6B parameters including a
roughly 1.8B perception encoder, native text, image and video
input with text output, a 1M+ token context window, and a
knowledge cutoff of 28 February 2026. Alongside the BF16
weights (12 safetensors shards, about 59.6 GB), Meta ships
quantization-aware-distilled NVFP4 and INT4 variants, each
paired with DFlash-2 drafters, plus the open muse-inference
local runtime.

## Verification

Revision and every shard SHA-256 above were read from the
Hugging Face API for the official meta-models BF16 repository
on 21 December 2026 (hash origin: official LFS SHA-256
values). License, parameter count, context length and cutoff
were read from the model card the same day. The quantized
variants live in separate repositories and are not hashed in
this entry; the BF16 checkpoint is the canonical anchor.
