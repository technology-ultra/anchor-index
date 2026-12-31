---
title: "Sand AI publishes MAGI-2 audio-video weights under a non-commercial license"
summary: "On 28 December 2026 Sand AI published the weights of MAGI-2 on Hugging Face (sand-ai/MAGI-2), ungated, with inference code on GitHub. The model card describes an audio-video generation model with 482 billion total parameters and about 27 billion active per token, generating video together with its sound in one pass at 540p or 720p with stereo 44.1 kHz audio. Hugging Face safetensors metadata lists 482,259,460,480 parameters; the bf16 diffusion transformer is about 965 GB across 41 safetensors shards, plus a small audio-latent statistics file. The weights ship under the MAGI Model Community License Agreement v1.0: non-commercial use is free, while any commercial use — including internal evaluation by a for-profit organization — needs a separate written license."
why_it_matters: "Downloadable frontier-scale weights that generate synchronized video and audio in a single model are a scarce, irreversible addition to the public record — and the license is the story as much as the scale, since it bars commercial use and training other models without written permission. Preserving the exact revision and every shard hash now makes the release citable after it is superseded, terms included."
impact: "Researchers and non-commercial creators can inspect and run MAGI-2 without Sand AI's hosted service, but the reference setup needs 8 GPUs with about 240 GB of memory each — the card states 80 GB and 141 GB cards cannot hold the weights — and the full component set (text encoder, video and audio VAEs, video decoder) takes the download past 1 TB. Businesses may not use it, even to evaluate internally, without a written license, and neither the model nor its outputs may train other models without permission. The card carries no benchmark results; the weights, revision, architecture and license are the verifiable part."
event_date: 2026-12-28
published_at: 2026-12-31
last_verified_at: 2026-12-31
tier: S
score:
  impact: 2
  irreversibility: 2
  longevity: 1
  verifiability: 2
  scarcity: 1
tags: ["sand-ai", "magi-2", "open-weights", "video-generation", "audio-video"]
sources:
  - name: "MAGI-2 model card (Hugging Face, sand-ai)"
    url: "https://huggingface.co/sand-ai/MAGI-2"
    kind: official
    retrieved_at: 2026-12-31
artifacts:
  - filename: "audio_latent_stats.safetensors"
    size_bytes: 672
    sha256: "5a8b278f115f7dc8e4ef2a3a6b3e49037e380383d6c8f2d9e715eaa44098ff2d"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00001-of-00041.safetensors"
    size_bytes: 525632368
    sha256: "71c00972272b8f7b0265216e2f48e9947ca7a6f970ef94448f4fdb435c3a8286"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00002-of-00041.safetensors"
    size_bytes: 2510443448
    sha256: "56e4450beb8f4b3e6557d8bd791945977d178065ef368b8be893febd6e49dd44"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00003-of-00041.safetensors"
    size_bytes: 2510443448
    sha256: "ab03c6a54ce9eb0d812ff8899c60be8b12219daeeb2d82be00bcb0ce30c785d2"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00004-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "04f2eaf18f97c4c8f2812b36354095e8fa98287ef6e96fdb206c07747e128709"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00005-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "0a5f044267f808db5f14473050cf8f856d6c700cde36bbb0c3dbce2277149175"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00006-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "7b43ba237ab4187a99dc86a5dabda735d11e0256388bf51088522c457b97934f"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00007-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "9c04e9a0fdd57656f9d47529aa05c134e7896b55665a8ba36f4b346ddbc8aaa0"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00008-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "d09839330c5fbab6847e19f74fa948dda2ad8596eff7c05b9a45af7b070f15bd"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00009-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "34082e2f55554952edeff8e8549715be8bad502c456a405e8758140207fe4806"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00010-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "0c29b43ab3ab784b322f96bcbaf8fb04be6a9dd92ba2a768dc7554af227c7d54"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00011-of-00041.safetensors"
    size_bytes: 26514411376
    sha256: "cde35e53667d7efe4b6a958328beb6bb0661e234c53d873dd586b2be5c49144c"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00012-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "629654ccef9d9107b43268e277e52f08415903d72db8f0dc929d4ae930655976"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00013-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "1f4832f902685b11b845109c0856e438cd230f6b5264cb5fc7dde656310ab586"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00014-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "2c2241b0468e85f2427a5bc2aabf23c8b6daac3118a5c1d3affd316f57f7ef67"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00015-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "48c00ba3a4b4f77e1145813ca1573461d38539c56207093c58855d2c11b17690"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00016-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "a808564fad90e83eec7d7103c4c16b468904c374f34df1576039a8296f549468"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00017-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "98a5b20caf857903a7b1fd20e7bd28b30b0d33af8de3ab45140cf65616173f96"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00018-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "6e4947d31e61bbfa9882243f03f69cde78bc75e33825b932a58f7d3b4d6add3a"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00019-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "898e45d1a66284954d54ea61f69affadc95fe4d4e3ffb8aa71c88fa1befefa1b"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00020-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "5771d09ee9f698542cc10bba91be0e9ab9e39e5147306fefa46784e44f857335"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00021-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "b1d898892957d5fb2d41a98f66772f713afb34f7ef156d2392b9e1ff41a8cfa5"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00022-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "99b7c099ba880f398b4f243425eefda00ba463722efa4ef76f02ac7abc57a260"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00023-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "8b07f43d1b7b166004baec297066a7e811a709875f5944e7d9a941b29c6688d9"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00024-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "a70085eda57673121a92edbb3bffde413a82aa2c628e309850311921ceaaaffb"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00025-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "361aa59887556ffdb649e99ace15b57c09adc1bdf6d3a6e216b8128315c77c3a"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00026-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "48ddd05b2fbf096b0bcc176ff95aab3728f09771e0e4941da8bc6eb69760f6b1"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00027-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "527b4d12a632be01990194ca8c03e46b76474add159a93a4f768801b97c9407b"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00028-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "767f682965e4067b2e8a515217c3b3a870a75ee35a751be4d2cb0e9eb9ded5f8"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00029-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "d8d5dcd568d4411206dceb541becf106a4885d682e7aa12f4e8ab6ed9401fedc"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00030-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "60364fcc30597132093d448cf7fc2429caf947e9f40af8563eda747f8a21407d"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00031-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "3d44cdebac3e6212b205c613af28e5cf5805d5a3b6c92b87442304d3b91f6bd0"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00032-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "b6bc2bc09909508e150d5e2d0735e384179c2be4db2a5afc257deef56372b1c0"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00033-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "2d557bf8135deb47c95eac2e9a8e6b0565f1ddf586d7967ce5cf7b4c443aaf67"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00034-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "a4342e8a80fdea9d70f7b2550d28e2231d54bed73d2e5b48d55c273c3b736b56"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00035-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "91db5ad66821ee42644fb62b30c740194f564a9ab0b66386fe9cac142d2acbfe"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00036-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "277cbe7d3608cb8fefd94181d2d9adf8a2c19a18b509a6b0ecb3571b4ed5bfdd"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00037-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "96c2db6077dc33bec1ad78114843ccc357b7068d2b198e2b26d91d96eb6f3ee6"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00038-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "39fd36d720abdf9a02aea2331736c9727eb9833d94ca9bf129d67dc76b21d17a"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00039-of-00041.safetensors"
    size_bytes: 26514411392
    sha256: "582f63f0738be07971efbc7338d9945cdf0e8e0da9896dd60f567d00278e6422"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00040-of-00041.safetensors"
    size_bytes: 2510443464
    sha256: "96dd022fc6e11f237ce0857c3b911c34f3fa194a71132631689aa30ae4aea076"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
  - filename: "model-00041-of-00041.safetensors"
    size_bytes: 2510443464
    sha256: "8c7d0943572c5342144c823095bfa9393d6b8f3f92b4a91c512c17cce64a1d31"
    hash_origin: official
    download_page: "https://huggingface.co/sand-ai/MAGI-2/tree/main"
corrections: []
draft: false
license: "MAGI Model Community License Agreement v1.0 (non-commercial use free; commercial use requires a separate written license)"
parameters: "482,259,460,480 total (HF safetensors metadata; card states 482B total, about 27B active per token; bf16 checkpoint)"
revision: "b2622a9d6c127c66ca73d28a73fdd7050f9e171c"
model_card: "https://huggingface.co/sand-ai/MAGI-2"
---

## What happened

Sand AI published the MAGI-2 weights on Hugging Face on
28 December 2026; the repository is public and ungated, last
modified 29 December 2026. The model card describes an
audio-video generation model: 482 billion total parameters,
about 27 billion active per token, generating a video together
with its sound in one pass from a text prompt, a prompt plus a
first-frame image, or a prompt plus reference images, videos and
audio. Output is 540p or 720p at 25 or 12.5 fps with stereo
44.1 kHz audio, generated directly at that size in 16 denoising
steps without classifier-free guidance. The architecture has
40 layers with a hidden size of 6144; layers 2 to 37 are
mixture-of-experts layers with 256 experts per head, 8 active per
token, and video, audio and text tokens share one sequence on a
common time axis. This repository holds only the diffusion
transformer — 41 safetensors shards totaling about 965 GB in
bf16, plus `audio_latent_stats.safetensors` — while the text
encoder, video VAE, audio VAE and video decoder come from their
own repositories under their authors' licenses.

The license is restrictive by design. Under the MAGI Model
Community License Agreement v1.0, non-commercial use is free:
personal learning and creative work, non-profit teaching,
academic research and non-profit open-source projects may
download, run, modify and share MAGI-2 and what it generates.
Commercial use needs a separate written license whatever the
scale, including any use by a for-profit organization, internal
evaluation included, and offering MAGI-2 as a hosted service.
MAGI-2 and its outputs may not be used to train, fine-tune or
distill other models without written permission, though
fine-tunes, LoRAs, quantizations and other derivatives of MAGI-2
itself are allowed for non-commercial purposes. Inference needs
8 GPUs with about 240 GB of memory each, with peak use around
195 GB per GPU; the card states GPUs with 80 GB or 141 GB cannot
hold the weights.

## Verification

Revision (`b2622a9d6c127c66ca73d28a73fdd7050f9e171c`), parameter count, and every
safetensors SHA-256 above were read from the Hugging Face API
for the official sand-ai repository on 31 December 2026 (hash
origin: official LFS SHA-256 values; 41 model shards plus the
audio-latent statistics file, none missing a hash, totaling
965,086,216,848 bytes). Architecture, output specification, component
sizes, hardware requirements and license terms were read from
the model card the same day. The card publishes no benchmark
results, so capability claims beyond the stated specification
are not independently verified here.
