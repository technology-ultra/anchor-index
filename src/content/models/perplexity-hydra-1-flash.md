---
title: "Perplexity releases Hydra 1 Flash, its first open-weight model, under MIT"
summary: "On 16 December 2026 Perplexity published Hydra 1 Flash, a 321B-parameter mixture-of-experts model (8 of 288 experts active per token) post-trained from GLM-5.3-Flash with large-scale asynchronous multi-agent reinforcement learning for web research. The merged FP8-GPTQ weights are MIT-licensed, about 328 GB across 62 safetensors shards, with an open Rust harness and a technical report."
why_it_matters: "This is Perplexity's first open-weight release, and the training method is the scarce part: pure RL in which copies of the same model learn to split research, coordinate over a shared message board and check each other's sources, with no supervision on inter-agent messages. MIT weights plus an open harness make the whole system reproducible, not just downloadable."
impact: "Self-hosters get a research-agent model whose weights, harness and training recipe are all public, at multi-GPU scale. Perplexity's own WANDR results are vendor-reported; the model card also cites independent Vals AI evaluations under external harnesses, where Hydra ranked first among open-weight models on Legal Research Bench v2 as of 16 December 2026."
event_date: 2026-12-16
published_at: 2026-12-21
last_verified_at: 2026-12-21
tier: S
score:
  impact: 2
  irreversibility: 2
  longevity: 1
  verifiability: 2
  scarcity: 1
tags: ["perplexity", "open-weights", "moe", "multi-agent", "mit"]
sources:
  - name: "Perplexity Hydra 1 Flash model card (Hugging Face, perplexity-ai)"
    url: "https://huggingface.co/perplexity-ai/hydra-1-flash"
    kind: official
    retrieved_at: 2026-12-21
artifacts:
  - filename: "model-00001-of-00062.safetensors"
    size_bytes: 5365306704
    sha256: "9ff3c9397e75fc8883f24d8474960f53e993b0c0e4a8a4687e81a1cbec39965b"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00002-of-00062.safetensors"
    size_bytes: 5320648056
    sha256: "c16ee53410bc7a406d33391168af1aa1a1a7b7c90ecf423a01e503582d7ba870"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00003-of-00062.safetensors"
    size_bytes: 5363467432
    sha256: "2db7fcb67583ed6bb966f4749456eec6096d03b34858da5c3186ee441fed2c94"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00004-of-00062.safetensors"
    size_bytes: 5364342296
    sha256: "cb1007c0d06499171c42631a7a50367f3389722d8f8d73ee9dd610d0fb705458"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00005-of-00062.safetensors"
    size_bytes: 5363915920
    sha256: "cd2cbc89ef1b5a8b77c41af5970dd791830666937490f69ecf80b4ea5454f549"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00006-of-00062.safetensors"
    size_bytes: 5361809384
    sha256: "59afd3f48950d6d5abf012e4fc5f9dabc6b6cdb8bc1d942fd075402dc8412938"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00007-of-00062.safetensors"
    size_bytes: 5364342528
    sha256: "a3e650606c29dcc655d83dde89676a0cae7da106e035d7b828c7f52526a04c6a"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00008-of-00062.safetensors"
    size_bytes: 5364342304
    sha256: "ae62ce6f985d56332697593220e39510b2e458ae4a88a32dcf28585c468a7145"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00009-of-00062.safetensors"
    size_bytes: 5364169856
    sha256: "2ec6546dace25549cd701f1f37fabf64f9cd9824746ad10c9b678133a043af90"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00010-of-00062.safetensors"
    size_bytes: 5361982080
    sha256: "600e029a824b18410911863ba43b9df3c3074782225dc86ab7434cd54d7759f1"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00011-of-00062.safetensors"
    size_bytes: 5363915912
    sha256: "da71ec6e07e8e1cd30e087e5ce0f758b16ce6c497a1e2bb421633eafe116613f"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00012-of-00062.safetensors"
    size_bytes: 5364342288
    sha256: "52b70936a8fe3eead33ac624989ad4260fbafe357f7f1e5b944e55aff011a9c7"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00013-of-00062.safetensors"
    size_bytes: 5361809408
    sha256: "3caf164673537bb9818086e3d2a5a4ee0dedaa7b5211c81bf4d4deeffbf67427"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00014-of-00062.safetensors"
    size_bytes: 5364342504
    sha256: "b9d0de14a1929726ed1b1999b3b4fc7d46848da6354f90d0803f16c642210524"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00015-of-00062.safetensors"
    size_bytes: 5364342304
    sha256: "b23f8038c93f1261b66919ec29eaafa7bf036e438ef303e380a107c90d4a3ace"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00016-of-00062.safetensors"
    size_bytes: 5361809176
    sha256: "849047a35a8e4426e696b5f71d656f7e7f92681331e9d1c8b7cff802cec1e22c"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00017-of-00062.safetensors"
    size_bytes: 5364084560
    sha256: "406d971748c9872a3e5b8b715fe7cd419be78c08acbe06a548d332d23655e435"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00018-of-00062.safetensors"
    size_bytes: 5364342304
    sha256: "d0343bc8b6fff2fb6a1f4edccc3bb93c095a04e6fa862df2f3374e3c22fadc10"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00019-of-00062.safetensors"
    size_bytes: 5364342272
    sha256: "8b3410a26af75f8ec2fca418209e514cc9b9d92ce35fd5e278f747a5aea785cb"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00020-of-00062.safetensors"
    size_bytes: 5361809528
    sha256: "dc28f9e47f8ab7fcd1d4205c050884f135a5cfb49fbf4d307bf4fc9e9ea87bbb"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00021-of-00062.safetensors"
    size_bytes: 5364342376
    sha256: "c4b7ffa4d26caa41ff132ffd94e4ee2b7084ef5fe099bd95326f629b055fe2e5"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00022-of-00062.safetensors"
    size_bytes: 5363915936
    sha256: "c114ba2404ddd0d31efea0539f9532c9e67314cad2efa07c5dd6c26ec248b2d1"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00023-of-00062.safetensors"
    size_bytes: 5361809264
    sha256: "448367a87202c545cfca142f51e57bdd038f17b7558c073c9a2b7d415f9ce807"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00024-of-00062.safetensors"
    size_bytes: 5364342640
    sha256: "20145c11dde283516b1acec94e747bec8b70eaf2ccd2841f620029e39dc408ec"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00025-of-00062.safetensors"
    size_bytes: 5364342304
    sha256: "8f9278890d1b2098ba98ced5750833eee54f53c61311289f5d67708147a8eeef"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00026-of-00062.safetensors"
    size_bytes: 5364342272
    sha256: "83bd7545f0b99eb00d75a7be7d4d5d956affdaf0b87261f31722e71d0d090cf9"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00027-of-00062.safetensors"
    size_bytes: 5361809560
    sha256: "9b68d00e69af7cbb2504c32d6df82df316eca7fe61fdce5b4921e422dbb62b9f"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00028-of-00062.safetensors"
    size_bytes: 5363915976
    sha256: "39290c29be1fe2be3258f542f29ebbb0bd713585cb451888a16af98fdd0b89a6"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00029-of-00062.safetensors"
    size_bytes: 5364342304
    sha256: "f1533a7121fd9be2b3bc0820a528a7b35440469d4afeb10807984f0718bbc96f"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00030-of-00062.safetensors"
    size_bytes: 5361809296
    sha256: "abdb1d615ee2454d2ed4014cd7bac2e5b6a21d5235f38f60e980bdc14c7ca7d3"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00031-of-00062.safetensors"
    size_bytes: 5364341544
    sha256: "3af52cb9a006730091b607e596ed4e9e0dd23f05c8cd73c5c14c96008b13da14"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00032-of-00062.safetensors"
    size_bytes: 5363915232
    sha256: "28fb33b0fbb74ab6ffdd76a46704ad9217c2ba63bec1d8cedb70c887d312936f"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00033-of-00062.safetensors"
    size_bytes: 5364342272
    sha256: "3a40c00f603ce404c0646260f7bdc1345e2025d87c5048cd4face5eae101f97d"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00034-of-00062.safetensors"
    size_bytes: 5361809552
    sha256: "bd6d85773b87a14ae5b64468ef4db90f623d0be9235481677aaac993a608de17"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00035-of-00062.safetensors"
    size_bytes: 5363915984
    sha256: "31344db58b1af1e6d26e2c890e41aef8d9b326211d232f1e105916cd1fb50db4"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00036-of-00062.safetensors"
    size_bytes: 5364342304
    sha256: "11d4c3955bc96518ffbfa44d5c224c2ce4e8ffc2e57a7f6f68dc395b41185d7d"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00037-of-00062.safetensors"
    size_bytes: 5361809288
    sha256: "445b11c3795cec60f401f5fa13c36388dd64be13f2afa54850ca84d9b9e0a1a7"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00038-of-00062.safetensors"
    size_bytes: 5364342624
    sha256: "0564dc02664cb2a2e3c5fe102690bd8e9588e45ea181b6844ee584c0b3ab36a0"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00039-of-00062.safetensors"
    size_bytes: 5364342296
    sha256: "84d4f80fd9eb2fe2fb19c7a987331d6d0c8fcbf0465eebf64c9045953909ecac"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00040-of-00062.safetensors"
    size_bytes: 5363915912
    sha256: "99d9a49fcead4b925f71334b67680ae059c600470138df1fb5ceddd3957f71e7"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00041-of-00062.safetensors"
    size_bytes: 5361809552
    sha256: "a009fe27fa0d199faf84112afab8b576e00bb31e3f70eba8c6a7f650f73ab658"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00042-of-00062.safetensors"
    size_bytes: 5364342368
    sha256: "2faab84b6bff93c9e5c59abf4dce73b316ba223ddec080c5db616df41df3a5b4"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00043-of-00062.safetensors"
    size_bytes: 5364342296
    sha256: "f15c47d5506447faec982e2409e199b2248aaf5c0baab94ca151e40ecc27a6a7"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00044-of-00062.safetensors"
    size_bytes: 5361809312
    sha256: "38f55acaf1d9fd733da89d3996578d122d8e4e3633d525da7a85e6183b01b1c6"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00045-of-00062.safetensors"
    size_bytes: 5364342600
    sha256: "01282ace0350cfc12893da1ab4f046112515c413b68a9ccf7625ad101c5bc257"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00046-of-00062.safetensors"
    size_bytes: 5363915368
    sha256: "df32eff3641974cfaf412b610789086bfb71b3c21f545ba50db3eb74b85f4044"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00047-of-00062.safetensors"
    size_bytes: 5364341072
    sha256: "625f9114cc5996fb22d1eeb21bbad99398376e2cf468f7bd21ed8d76202ec463"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00048-of-00062.safetensors"
    size_bytes: 5361809576
    sha256: "1acd181adee4792306d010a7038ff50605181554902e6512e46fbe1b10f6a9ae"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00049-of-00062.safetensors"
    size_bytes: 5364342344
    sha256: "0f73c264e8dfa6d0759dd817f73f39a45711b52b012b514ca5327f01e79e6b81"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00050-of-00062.safetensors"
    size_bytes: 5364342312
    sha256: "15d01159da8dfd4448b3737ba408c5081355453929be00935f20631986c463ec"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00051-of-00062.safetensors"
    size_bytes: 5361809336
    sha256: "8f1f83f457d56b29bed0ef9773bc8ce76972c13b0e8f8d044d195dd148d035de"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00052-of-00062.safetensors"
    size_bytes: 5364342576
    sha256: "ad42d852066d7a7c3fb17fd725da2263a62fed0c9fb122547da6f2cea2bbe9f4"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00053-of-00062.safetensors"
    size_bytes: 5363915936
    sha256: "82dd9166d898575302ead15ff390b6ab66184388ca405d4e734f7f72fc891bf8"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00054-of-00062.safetensors"
    size_bytes: 5364342272
    sha256: "f5d1d8b6cd4bd85dd3d1066d9d749d1482cc321a70d22334b60188b38c2eb523"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00055-of-00062.safetensors"
    size_bytes: 5361808304
    sha256: "36a83d01412fbd87411bcf8a3ec9706e758019048cdb128cdde88fea3c5ef6ea"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00056-of-00062.safetensors"
    size_bytes: 5364341080
    sha256: "f059d5290fe0cad52d3df9b9e4dc3e3bc401710492cf1b7b326649e79dddb9ec"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00057-of-00062.safetensors"
    size_bytes: 5364341048
    sha256: "310681c7ff725a5ab996318ab4f6a27ec70dd57753eecbb2a7fd75b1b6dd963d"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00058-of-00062.safetensors"
    size_bytes: 5361808088
    sha256: "bee9e8e42f01e3f478bf93e846c932e0ad3e16c0ac6470a8ec182be2ee9577aa"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00059-of-00062.safetensors"
    size_bytes: 5363914912
    sha256: "28475c23db98d5dd7e7f01f1883f107e47f6611b59e326c18ec6dfcc03b3c300"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00060-of-00062.safetensors"
    size_bytes: 5364341064
    sha256: "448f7d3e79ccccc2e941cdd20f126765d68e707fbfef3f872c6d6319af175f4f"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00061-of-00062.safetensors"
    size_bytes: 5303993768
    sha256: "954c29eeb67d2d3c2408f8dc5707bf7c4c3b17a233308b1dac8240d238ffbbfd"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
  - filename: "model-00062-of-00062.safetensors"
    size_bytes: 1261584968
    sha256: "4a942e125804ef3d3e179b6d4614e6f9e946621157e1ad1f8a82f9291187e43d"
    hash_origin: official
    download_page: "https://huggingface.co/perplexity-ai/hydra-1-flash/tree/main"
corrections: []
draft: false
license: "MIT"
parameters: "321B total, 8 of 288 experts active per token (MoE)"
context_length: "1,048,576 tokens (max_position_embeddings in published config)"
revision: "0932da0b01300e77c6e7fdbe536d16ab147b2a9f"
model_card: "https://huggingface.co/perplexity-ai/hydra-1-flash"
---

## What happened

Perplexity published Hydra 1 Flash on 16 December 2026. The
model card describes a 321B-parameter MoE post-trained from
GLM-5.3-Flash with pure reinforcement learning — rank-32 LoRA
adapters merged into FP8-GPTQ weights — over about 212B
trained tokens across 12,000 sandboxes on 1,000 NVIDIA GB300
GPUs. Peers sharing the same policy weights execute searches
and code in a JavaScript sandbox and coordinate asynchronously
over a shared message board. The Rust harness and CLI and a
technical report were released alongside the weights. This
entry is a catch-up record: the release predates this site's
first curation batch and was not covered then.

## Verification

Revision and every shard SHA-256 above were read from the
Hugging Face API for the official perplexity-ai repository on
21 December 2026 (hash origin: official LFS SHA-256 values);
the repository was created 15 December and last modified
16 December 2026. License, base model, method and scale were
read from the model card the same day. Benchmark figures are
as reported on the card, with the Vals AI results attributed
to independent evaluation under external harnesses.
