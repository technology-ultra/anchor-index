---
title: "Ant Group's inclusionAI publishes Ling-3.3-flash open weights under MIT"
summary: "On 24 December 2026 inclusionAI, Ant Group's AGI initiative, published the weights of Ling-3.3-flash on Hugging Face (inclusionAI/Ling-3.3-flash), ungated, with day-zero documentation updated on 25 December. The model card describes a native multimodal hybrid-linear mixture-of-experts model with 560 billion total parameters and 25 billion active per token, accepting text, image and video input over a 1,048,576-token context. Hugging Face safetensors metadata lists 564,465,283,888 parameters; the checkpoint is FP8-quantized and still about 567 GB across 53 safetensors shards. Unlike most frontier-scale releases this month, the weights ship under the MIT license, with no revenue cap or custom community terms."
why_it_matters: "A frontier-scale multimodal model released under a plain MIT license is rare — recent peers used custom licenses with revenue gates — and downloadable weights cannot be un-released. Preserving the exact revision and all 53 shard hashes now makes the release citable after it is superseded, including the benchmark caveats the card itself discloses."
impact: "Self-hosters with data-center hardware can inspect, deploy and fine-tune Ling-3.3-flash without Ant Group's API; the card's standard 1M-context recipe is eight 141 GB-class GPUs (H200/B200) or four GB300s, so this is not a desktop model. Serving requires --trust-remote-code for the repository's custom modeling code — review it before launch. The claimed Artificial Analysis Intelligence Index score of 41, up 11 points from Ling-3.2-flash at the same scale, is vendor-reported; the weights, revision, config and license are the verifiable part."
event_date: 2026-12-24
published_at: 2026-12-28
last_verified_at: 2026-12-28
tier: S
score:
  impact: 2
  irreversibility: 2
  longevity: 1
  verifiability: 2
  scarcity: 1
tags: ["inclusionai", "ant-group", "ling", "open-weights", "mit-license"]
sources:
  - name: "Ling-3.3-flash model card (Hugging Face, inclusionAI)"
    url: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
    kind: official
    retrieved_at: 2026-12-28
artifacts:
  - filename: "model-00001-of-00053.safetensors"
    size_bytes: 10724073445
    sha256: "1b0b7f79ef9ef11de48f6bad4d8f4cbd691fd83d9f121ce7768544d19adcb088"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00002-of-00053.safetensors"
    size_bytes: 10706014956
    sha256: "dd96060a01256483ef70f5a8aa7c7222cfc4337b3477b1540c9d7bdd41bb4032"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00003-of-00053.safetensors"
    size_bytes: 10698613146
    sha256: "98286838d43bbd2fa27fbacc5d7feb7085d60c3c0f301308c420ecad46aa7ea4"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00004-of-00053.safetensors"
    size_bytes: 10698613146
    sha256: "9804a2a09483489430b2c407635ffd9215992da44d8f2ec6a8da9c357e794ac3"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00005-of-00053.safetensors"
    size_bytes: 10698612486
    sha256: "83999543f37831699355cfad4ed59ae42267076b96cdf6d258ef35895f4f46af"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00006-of-00053.safetensors"
    size_bytes: 10698613146
    sha256: "8387546f5f689d5f6e429434ab3e8763d2f29b7d19b1e309d9ccb091afb05826"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00007-of-00053.safetensors"
    size_bytes: 10698616074
    sha256: "afa2ad04c06638d9716305966321d7954241aa709d7d64f7d2f390f9dc692dc8"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00008-of-00053.safetensors"
    size_bytes: 10698616566
    sha256: "92afaa85ecd7e989b1f6a94ac81ffd87acb21bfe7bb7e1e19117c7c2636c7d88"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00009-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "64fad0b23b8162ba34e2a7102ab8414d068927a8cb0d6093759edb49bab0c82b"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00010-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "92424c9bdc58ae91ec6c9359cbd564b5c08a780b0eab46141779d827538aa317"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00011-of-00053.safetensors"
    size_bytes: 10698616566
    sha256: "232a2b14e4bdd5899aeda7495e08982dab8e6374c719fb3e4c19fa3b2eb14d25"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00012-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "5f8fa03699b07be1e9caa83141fcb6b125a543271b9ad49cab1c78113ff0d64d"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00013-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "6050672f36559c31da604f8a7f3dcb125ad03f89dbe51a6b3a922055426b61f9"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00014-of-00053.safetensors"
    size_bytes: 10698616566
    sha256: "7ca1603aa2efc695a6b99734876e133be2c61c92800dfef53eda3a2e81cae488"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00015-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "e7400bde69c24b0dcc9c423cd1c0aae2a313ec984c84353cc72abd18df87123e"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00016-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "ab565526df2b56aa438bcdbd7f1998e3f4fa5ad48a92c3dc3f554dcd2134f836"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00017-of-00053.safetensors"
    size_bytes: 10698616566
    sha256: "39049290115fc8ef59e46c2a4a7ad6734fb399edd6d43b1bd77c53816746201b"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00018-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "1df670fb9ebef182ce37643a353e79bc0353438fee346d8b178888759480d500"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00019-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "6a4d35b560172b08a1cf961964dbe2f3db58d1e3685e50d291433834ccabec4d"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00020-of-00053.safetensors"
    size_bytes: 10698616566
    sha256: "84961854bd2419417b0b2d06a28d5fc619de7736cb811c28153c85a0e246843d"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00021-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "d8c6917011ab4a2cc260ade9d34bbf1a788433f77024b90b60bbad58c2ff3fa7"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00022-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "5d243ba3960c1bcd7a7ed60d34e6d24cc459b00cf74c8b1bc0482f454e030ed3"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00023-of-00053.safetensors"
    size_bytes: 10698616566
    sha256: "f8048bb803dbb1e686fb7121039eba03d6197ce1bfdcaf8eb309a9e16d72f63d"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00024-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "b25606e9decc40d33e229f1a93d4179a63dd3c1d6334855dae5671e7a3db50b8"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00025-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "42c058c9a59546b8090f1605f6ae9759e9145400e2388db6b2d76592c07fd8a5"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00026-of-00053.safetensors"
    size_bytes: 10698616590
    sha256: "d7084c79c05de735737183e0090cb7cdb4e23e4c7ac9c4d2acabb359fcc46b44"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00027-of-00053.safetensors"
    size_bytes: 10698617202
    sha256: "2645464f08c93ea61cc963f1e7a4ea687e9b00a741cbbee82e1aba8692d0c2c9"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00028-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "ed02bcf706e273a4e1d6e60a5eeb9490be20d1d5d990a050b187f706e77b51d0"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00029-of-00053.safetensors"
    size_bytes: 10698616638
    sha256: "52ce743212eae354e0b37b4329f11a7fd020be93e4b3bca23f3880586b3f5e50"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00030-of-00053.safetensors"
    size_bytes: 10698617154
    sha256: "0857e893dbd713943033ceeb5a4edc9761a474fe37582a8690c1959774760886"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00031-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "7c6ccf8561095fd3acaf9d1019ed5438c44d69e404a285fb9ae709f6e8a1a205"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00032-of-00053.safetensors"
    size_bytes: 10698616686
    sha256: "cc0bb7d4231edee87d85a5859aef26b0ac5a1a37d944faeba911a8217893b1db"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00033-of-00053.safetensors"
    size_bytes: 10698617106
    sha256: "730f26b640e7a0bf868429285a44273c5c4c5a5bccdf074edc98ef8f1d9f4365"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00034-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "1e74c7cf1a166cfffb1407a775e10ff30074a0d167c40145f6dff365dbfae656"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00035-of-00053.safetensors"
    size_bytes: 10698616734
    sha256: "01190923f5018fe793624095ccfbd8bca9c99bec0dfeae951e71ea8f3365f35c"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00036-of-00053.safetensors"
    size_bytes: 10698617058
    sha256: "754b17002d58eebc4a6d51b96c60bc60fc0aae3c9a6a51ad5942836b1b53b7cf"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00037-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "f86b763ace55fe41e5c5a60fddc9a95374360c805b575dd5fd36fbef88cb871c"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00038-of-00053.safetensors"
    size_bytes: 10698616782
    sha256: "d9218b629f195f05c3d0017532844df7e5c5544cef7e8588757488519c21d8aa"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00039-of-00053.safetensors"
    size_bytes: 10698617010
    sha256: "d85f88de57bf28524f21c7fffde58e0d3cb23fce97cf780f7c66536781b7ba75"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00040-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "5d52773ba2f0dc1bce8580fd527ead5d63a631ae06b38fa6b1aa0e476f136e7e"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00041-of-00053.safetensors"
    size_bytes: 10698616830
    sha256: "c18830af3426216b08ccf9b69ee5114bb498379fe4c422b936a22a8f62b0cbba"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00042-of-00053.safetensors"
    size_bytes: 10698616962
    sha256: "aa8fcbabd74ba0e75c0e4b991f9eef1bd23a30d844370bcf6f47631c359a5508"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00043-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "d66ecf899f604fcfcfe8d3ebf089b51f77d82e134c16b481dae9103fa78bf185"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00044-of-00053.safetensors"
    size_bytes: 10698616878
    sha256: "eec0fd60477dadef535d14d40141d32d881e5272a06b344ce80dd147a0e2fe61"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00045-of-00053.safetensors"
    size_bytes: 10698616914
    sha256: "3fa4d43bc50ff8cb9b24302664cd9db7f789988670c40cf38d7b67cc55f5e68d"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00046-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "1e7eb4e33a1501eca6958673422a8ec0049074cb74bc8e3d2f37d45c671aecc7"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00047-of-00053.safetensors"
    size_bytes: 10698616926
    sha256: "571284a580d7ef076083574c5ad90ec5c27986d5aa7d6303e19339afdf4339ac"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00048-of-00053.safetensors"
    size_bytes: 10698616866
    sha256: "057c187fdcf5e2344e4d03a48d96fc7964656702eef7c700434e285017520a65"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00049-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "0f4ec64f91c6bd78de3f153b6b8404c644e50629d6fe9c3423b99d38c68d72b2"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00050-of-00053.safetensors"
    size_bytes: 10698616974
    sha256: "bfe79faa1dd6694869c0fca133544ff76558de4130f461295dc24b2c8fb9d554"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00051-of-00053.safetensors"
    size_bytes: 10698616818
    sha256: "8d71a186cbd201384e3fb4abd1753370e0ee770dd6dbc267b7cd857a649753f1"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00052-of-00053.safetensors"
    size_bytes: 10698617226
    sha256: "994c3228ff56cd1249080bce474b05b006c41547feb61b64899b1f5172a6ac94"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
  - filename: "model-00053-of-00053.safetensors"
    size_bytes: 10321018650
    sha256: "389bc0b597173bf4f20c740e79e7fbdf2349c0dab5c1a8d3f84de6a59e64aea8"
    hash_origin: official
    download_page: "https://huggingface.co/inclusionAI/Ling-3.3-flash/tree/main"
corrections: []
draft: false
license: "MIT"
parameters: "564,465,283,888 total (HF safetensors metadata; card states 560B total, 25B active; FP8 checkpoint)"
context_length: "1,048,576 tokens"
revision: "dc830a57e4d00d675978946b7a48f33115a6af6c"
model_card: "https://huggingface.co/inclusionAI/Ling-3.3-flash"
---

## What happened

inclusionAI published the Ling-3.3-flash weights on Hugging Face
on 24 December 2026; the repository is public and ungated, last
modified 25 December 2026 when the day-zero documentation landed.
The model card describes a native multimodal hybrid-linear
mixture-of-experts model: 560 billion total parameters, 25 billion
active per token, text, image and video input, and a 1M-token
context window. The official config (architecture
`BailingMoeV3VLForConditionalGeneration`) sets
`max_position_embeddings` to 1,048,576 in the text config, with
72 hidden layers, 512 routed experts and 8 experts per token, plus
a vision encoder. The checkpoint is FP8-quantized (e4m3, block
128×128, with the vision tower, embeddings and lm_head kept
unconverted): 53 safetensors shards totaling 566,681,940,319 bytes
(about 567 GB). Hugging Face safetensors metadata lists
564,465,283,888 parameters in total.

The weights are under the MIT license — the card's license field
and repository tags both say so, and there is no custom community
license, revenue cap or separate commercial authorization in the
repository. That contrasts with the custom-license frontier
releases recorded earlier this month. Serving is not turnkey: the
card's SGLang and vLLM recipes pass `--trust-remote-code`, meaning
operators run modeling code shipped in the repository and should
review it first. The card also discloses that inclusionAI modified
two agent benchmarks before reporting results — refining scoring
rubrics and fixing instructions or materials on 32 of 87
SkillsBench tasks and 28 of 108 Toolathlon tasks — so those
numbers are not the benchmarks as published.

## Verification

Revision (`dc830a57e4d00d675978946b7a48f33115a6af6c`), parameter
count, and every shard SHA-256 above were read from the Hugging
Face API for the official inclusionAI repository on 28 December
2026 (hash origin: official LFS SHA-256 values; all 53 shards
present, none missing a hash). Context length, layer and expert
counts, and the FP8 quantization settings were read from the
official `config.json`, and the architecture table, license and
benchmark disclosures from the model card, the same day. Benchmark
and capability claims on the model card are vendor-reported and are
not independently verified here.
