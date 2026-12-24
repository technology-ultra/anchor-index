---
title: "Z.ai publishes GLM-5.4 open weights, its first Loop Transformer flagship"
summary: "On 23 December 2026 Z.ai published the weights of GLM-5.4 on Hugging Face (zai-org/GLM-5.4), ungated. The model card calls it Z.ai's first flagship built on the Loop Transformer architecture. Hugging Face safetensors metadata lists 753,985,860,610 parameters in total; the default checkpoint is FP8-quantized and still about 780 GB across 282 safetensors shards, with a 1,048,576-token context in the official config. Weights ship under a custom GLM-5.4 License, not MIT or Apache 2.0: model-as-a-service businesses with over US$1 billion in revenue over any consecutive 12 months must pass a Z.ai security review before commercial use."
why_it_matters: "A frontier-scale flagship moving from hosted-only to downloadable weights is irreversible in practice, and the Loop Transformer design makes this checkpoint an architectural reference point, not just another size increment. Preserving the exact revision and all 282 shard hashes now makes the release citable after it is superseded — including the license terms as published."
impact: "Self-hosters with data-center hardware can now inspect, deploy and fine-tune GLM-5.4 without Z.ai's API; at roughly 780 GB even quantized, this is not a local-desktop model. The card's claim of intelligence comparable to 2T–3T parameter models is vendor-reported; the weights, revision, config and license text are the verifiable part. Read the custom license before building a service on it."
event_date: 2026-12-23
published_at: 2026-12-24
last_verified_at: 2026-12-24
tier: S
score:
  impact: 2
  irreversibility: 2
  longevity: 1
  verifiability: 2
  scarcity: 1
tags: ["z-ai", "glm", "open-weights", "loop-transformer"]
sources:
  - name: "GLM-5.4 model card (Hugging Face, zai-org)"
    url: "https://huggingface.co/zai-org/GLM-5.4"
    kind: official
    retrieved_at: 2026-12-24
  - name: "GLM-5.4 License (in the official repository)"
    url: "https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE"
    kind: official
    retrieved_at: 2026-12-24
artifacts:
  - filename: "model-00001-of-00282.safetensors"
    size_bytes: 4599024252
    sha256: "40d178acf4ca7da4f2d360701af9412ed574cbbeb2d50c89928eeaccf84ee889"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00002-of-00282.safetensors"
    size_bytes: 2759663768
    sha256: "69a7dacac0d1d15cd22b9bd88f2208a55d3f9306e872ae9d580def94ca4aee42"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00003-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "d9a734156bf34c388e30e7423cf3209dac36441e8b638375a2dea85f2685d7a0"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00004-of-00282.safetensors"
    size_bytes: 2763977136
    sha256: "891c4b7d5362c0c9cd3b9d9887db7fa46d7000364f5480f9edc37b2064987d7a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00005-of-00282.safetensors"
    size_bytes: 2765518784
    sha256: "afbb569eabc49a97f43d38145413bebb25db2004a1cab3dbcb85bcc7a988a180"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00006-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "839fed4bbb0dc17b7a5f0c5fa393fbc2646ab803dcd95d8ea7741418eb9cedd0"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00007-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "58287f9734bfe72490151c2e9b3e58fd94e59b6fbb28f183f0853613200e89b4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00008-of-00282.safetensors"
    size_bytes: 2763977000
    sha256: "b35df6182f77f3831a7dd96ddc1566abad389edce38642b2992fb75193aa91e7"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00009-of-00282.safetensors"
    size_bytes: 2768638904
    sha256: "b23df4e1eb190bba677b851a02dfe81b0f36c127cb6a8a89a485eb598a7a679f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00010-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "eccd29ea00754eb3ecbb62b0546f69a4174236938aae68e30fcd4bc9c906f6df"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00011-of-00282.safetensors"
    size_bytes: 2763977288
    sha256: "8ff438c5dbb0b1ce8fbb75eb81f717bf9d0e093ab127b5d404b9a8dfa8aecc9c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00012-of-00282.safetensors"
    size_bytes: 2767137520
    sha256: "72d5a6c434252044596c098f77a6a21ae103d8aa3cbdd08b8cc2fde2b4296d10"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00013-of-00282.safetensors"
    size_bytes: 2765478448
    sha256: "286961867811b182e01f2ec476e237db9acf55d22e574b816806be41078ad62a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00014-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "c0b6077896626067feeacf32651590cf89f842ab09b8aa2211ad8b012a2dafd2"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00015-of-00282.safetensors"
    size_bytes: 2763977152
    sha256: "1078fa1952f46e560b873ecd16f9487c6c0293c9cd86498eb835c9c807e0322d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00016-of-00282.safetensors"
    size_bytes: 2768638728
    sha256: "0f68dbdb42c3a8f5975f10be6e97a1fb9af6b74372dc71714e8aa995db5c3d91"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00017-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "f9d95659dbb65cf4071a810bd84197e8b101926ef6c9262fa6e7a48abfbf6e9a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00018-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "163a033a6cb69ec066e653b9cf17c29d20c508012be6b9ed80be64cfa22ee505"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00019-of-00282.safetensors"
    size_bytes: 2763977016
    sha256: "98e54c853a29d6d33a6578cbfc0ae5aa6e4608cd4066dfce650e556a30904fa1"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00020-of-00282.safetensors"
    size_bytes: 2765518896
    sha256: "be4bb6c7d8d8d37177600915ccac625e0674fc9063fa345314cfea4a1ffb08ac"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00021-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "613cdf45b9da4b4291959e54863a837997545e81a4693810393373e617429410"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00022-of-00282.safetensors"
    size_bytes: 2763977296
    sha256: "6318e1f36970b60156ad29750cb949b6f8429a4df1fb2aaf0f28ede94710e623"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00023-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "b65bdc38e85fd941ba3330ef1e97da1f7be263a3923040b13f7d5d0fe402fc10"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00024-of-00282.safetensors"
    size_bytes: 2768639016
    sha256: "2d09d40ca19d36ca32fb041fe1f48557820fd04ccafccaeffac15904040bf758"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00025-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "4dc59b225e28f8cbbe493f1d58198244533255328011041b0fec432fc4dcb237"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00026-of-00282.safetensors"
    size_bytes: 2763977168
    sha256: "3ef9f7a0cbee7b8ae7a52a1ba89e9e1a13eb4df9d1bd1de9c723d40a57f6ece8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00027-of-00282.safetensors"
    size_bytes: 2768638712
    sha256: "679f1b73c0fb9c7b9e20b77b83313c2a42546309b5c73d70f88fef3c69a69323"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00028-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "9278acd7c21157eed3486dfdd71d481135936563487bd3ae44c6815df1e32187"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00029-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "fd496147f38336d11ec958cfb2644537d90babb870ed4c155eb5cc683aada468"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00030-of-00282.safetensors"
    size_bytes: 2763977032
    sha256: "d7c791a0a85b7dfa34276108c231ec8762e6a0958928ddd42802389fddad2074"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00031-of-00282.safetensors"
    size_bytes: 2768638848
    sha256: "6e58774bbcc299bedbdbe33f630d04ebe5ed134bf82f883304511e9e89415313"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00032-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "c7a423a1a57cb2d5a85422adf2bd2430b50bd0a71c509136290bee14043fe334"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00033-of-00282.safetensors"
    size_bytes: 2763977312
    sha256: "cf72499f259bad5bc26dcc45e051c733311b139fc49cd9f489a395404ad4dd64"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00034-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "161f59eed30cba56fcf8b1d6c553a54844d4a88d51ad210436df7e9574ba1994"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00035-of-00282.safetensors"
    size_bytes: 2765519024
    sha256: "aec5b221be610389f769590ebba685436839026c3c30fb28ee13f991a6f3382f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00036-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "edd53113e60261cea7b9c991a27e88c30fbc1582524dafe819a09ef7a1a849ec"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00037-of-00282.safetensors"
    size_bytes: 2763977192
    sha256: "41f627a12b82c5116f6da695e5446f33bc416aa287599c137993c28e7124b3a4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00038-of-00282.safetensors"
    size_bytes: 2767028936
    sha256: "3a7a2c2f0dc9b230916ac7b8cb364c78cb0689eb87ac2cbd4d6dab120c7931e3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00039-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "cd61aaa7f82da33dbf4bd02e33d82840f75445ff7a6b270cd44faecf71d6825e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00040-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "c384f74d9e3aa8082dbcc8c8d15d95f0e76e97eaecbddf371ec776cb42b88d22"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00041-of-00282.safetensors"
    size_bytes: 2763977120
    sha256: "e966005ede7b8e2c3c86b8faa23a1e883c4267eba25b40b80154f28466f4ce87"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00042-of-00282.safetensors"
    size_bytes: 2768638768
    sha256: "d8b47c7c55f24a877d57cdcce90a2270114ebc4c9d1b7aac0f07758173787465"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00043-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "a50f4c27b7ece6510b1aad91aa63e143a36e01eaa7304121c92db1c1845c2f7c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00044-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "a95671b9f768399d94cca20a309ec461e3dea16e443b02803f90d7eb21859c0f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00045-of-00282.safetensors"
    size_bytes: 2763976984
    sha256: "2aaf32df00a41bcdaae5fb861a2fe452d1ffec5cc6035aa2c79548ccae0f4d02"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00046-of-00282.safetensors"
    size_bytes: 2768638920
    sha256: "357a2bf7aa420057dc97ccc4ee414ade5ec08dafc77708410957dcb1ff47c02f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00047-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "b83cf3f1ca029c9ce025679fbfae8a2db7992646fcbe9c7f9ef340cebdc97218"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00048-of-00282.safetensors"
    size_bytes: 2763977280
    sha256: "9c0e6241279b9760e16abe2c8c0cb7e4338ebddda11f6309ccf1a50e189d063c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00049-of-00282.safetensors"
    size_bytes: 2704947976
    sha256: "0883d19396c3abf22f786bdae9ad506fa57a981e294ac76c0228ebfd0825602f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00050-of-00282.safetensors"
    size_bytes: 2759665944
    sha256: "866e6d0083786d08967bc541b4ce69ef5a4cf4e4b76fdeacb713f3c09c14dd92"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00051-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "7bfe45f021343fe46815ba07363185fa22afc13913d09e3be27726e9191971bf"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00052-of-00282.safetensors"
    size_bytes: 2763977152
    sha256: "2c974ee60755e2326b0b45e44c1cb7d3f0bdbc21298b45f0fd354fd3d3ee0caa"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00053-of-00282.safetensors"
    size_bytes: 2768638736
    sha256: "7cce0b65be566ec50ca58d699f468b9d29ccb6fed59f88f462ad4aafc0320415"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00054-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "00b8eb9bcf3cef51a13af851e869425a4104d32dbe6af7f2bde814cee9681b88"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00055-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "ecd67af15f81786c8a8f808305b0a4fd5ad56e50c27f7345b0872ab8f29e4285"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00056-of-00282.safetensors"
    size_bytes: 2763977016
    sha256: "eaa3134320403c096fe50a3fdf82965238cbd2b612e5dba3cb1687ab595f9b7d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00057-of-00282.safetensors"
    size_bytes: 2768638872
    sha256: "3f7a18ef799a36db2a025825f12776b6bbe34894d3015b6e56e07cd263e31985"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00058-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "060725f2587df7f8f81b2236a7775f5f83f71dfe071b297b6b6a57819b32c11e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00059-of-00282.safetensors"
    size_bytes: 2763977296
    sha256: "5eb4962f8b057c6e80336f6eff23f0ccbb4960ec31522b8db30345b192406e32"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00060-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "d87752d25e91afdb3e67c6f173506e1cb6c8c04d575bf3a5fcc9b66af00c5a96"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00061-of-00282.safetensors"
    size_bytes: 2768639024
    sha256: "83d6bab1cd0d932dadf90ed5d804bab59bc73b1551b951fb6e186fc5003e67d1"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00062-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "45acac90fa03668fe6c44e571ac60f7f9b4b3c8675531f69c7740978024525a1"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00063-of-00282.safetensors"
    size_bytes: 2763977168
    sha256: "a42eef782c7d23c033426ac1bc2b1ec159a4e52861f0237b8378b8b8bee6aa95"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00064-of-00282.safetensors"
    size_bytes: 2765518744
    sha256: "4fa2359aedf08606d3492113de7812d5304cf8747a09f2db6df0c55869e388f2"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00065-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "dcc422d58d63a3749aca069b7fd1e1d2d44ebadcf954f723aaf149cfa01ac3f3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00066-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "543cabf9e6d5669b847a73855e6687c0b9fb697f226b48e6e8005b2416a0d8da"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00067-of-00282.safetensors"
    size_bytes: 2763977032
    sha256: "487d578977df8f02b8127ce68276dafd9d15b3d099dae98d8acf3f2eb21237c3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00068-of-00282.safetensors"
    size_bytes: 2768638848
    sha256: "d6200c821dd6e9efa06d024094f8d0b83d2c6499a3571a9aceab98bb571f1097"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00069-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "f839873aaab2be37defb8b54656894449e11be0d4bc87565aedd04237e639b1b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00070-of-00282.safetensors"
    size_bytes: 2763977312
    sha256: "30585ca0f9cda26ecfe5b2a48af9047d4ad06427273dc6a0898e9174737f955e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00071-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "363a90511a1e930ded0575354344d22b9ca495e8a55a9cdae4a8a520fd7c012c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00072-of-00282.safetensors"
    size_bytes: 2768639000
    sha256: "ec8be7a336405cdc0f72fa2d16f721dbb408177b72ceb90d67a2255553814c61"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00073-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "d30a3a8eaac84ebee73a1e5a5a1df27bffbe514cf5dc83090ba338e463859ea6"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00074-of-00282.safetensors"
    size_bytes: 2763977184
    sha256: "188fe4d8c112cffa7ac0a1d9e595ca165191f0ea86f152e5c68a8cbfa07c1389"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00075-of-00282.safetensors"
    size_bytes: 2768638624
    sha256: "5a1c5f671fe6ac008146a45f7ccd6b0bfc5e9072bd561ad48a0bcbbc8f76bccd"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00076-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "12100e844c0b3e7fc1928457af63fe4ee0038225a0693f99444feb199363269a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00077-of-00282.safetensors"
    size_bytes: 2763976920
    sha256: "af0e33f274ba87bcfe3d68347ec7abf4d4a7d4b4d407dceb3992ccc7ab1b60e4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00078-of-00282.safetensors"
    size_bytes: 2763976624
    sha256: "59b6ab6f103739b0cd45144414cbc17ee5b2abc21b0dafc4d16e963a36d8b374"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00079-of-00282.safetensors"
    size_bytes: 2768638632
    sha256: "74e8f6ed65fe37fd8eef1f03a2adf1009c68ab959f96a029fb8643c2b8b57485"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00080-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "35ee85073b1d3075bccbcba2f8b3b1d784d7defaf3a4bb924bc1e95ccfa2dbd3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00081-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "29ec977c9b67cb176a82d3abebb6f019179f38f759f68da7a3186ab9b4d1e2a6"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00082-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "653956e506b1e203a1a7b26227981e2422cfba501cca6044a6b8c3a5aac8f982"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00083-of-00282.safetensors"
    size_bytes: 2765519016
    sha256: "296ca0bc1f07a96f9f22dee868d2d794173aa748e90e92f68a53681c088883a4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00084-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "cb69b1f351c0222380025f946402f1053cd5d5a111532926ecd76698df97d803"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00085-of-00282.safetensors"
    size_bytes: 2763977208
    sha256: "0fdf40021b6b136fc64d5dc5572bbc1022e7b2970d55dccd52d7f5935803b2b5"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00086-of-00282.safetensors"
    size_bytes: 2768638672
    sha256: "3b59fdea98319da5bd5bfffb7762b35ee34ebea8e2dfd07ee7dda8bffeaaa83e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00087-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "7ac770f05af16898d5f36334c65f416a5937a2ff2a15850c473113b14bce4f1a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00088-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "471ff2381426ffbb373f5f3d1303597e0d2f46e46f367babd0d69bcf1348a384"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00089-of-00282.safetensors"
    size_bytes: 2763977072
    sha256: "f46e6b67855dd3d0a7f09cb3863dcc5e1cd1ac7a6666c5355974a9fb5161c609"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00090-of-00282.safetensors"
    size_bytes: 2768638816
    sha256: "f0ae567e19a7f3cee5068421e39ebe1264d23fbf9fe8e82b9a44f2eaaa0a1b95"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00091-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "72acbf857fadb30c00f507b3b5232dbb6c1a95309ed89ad41c6d90a911988f85"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00092-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "b5cc1e8801a8d2b329540e17a86455846707cad2127403ecc7c4be912563aef5"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00093-of-00282.safetensors"
    size_bytes: 2763976936
    sha256: "12249e4d0cf4ada76fbc0a870eb5304361fba949bd2f491771efa78c6e30d629"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00094-of-00282.safetensors"
    size_bytes: 2768638960
    sha256: "0774b9304d1e1d8a68c4021f6e55090cd733d8b1bbe2d9824c3cbcfdb79811a9"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00095-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "0eb6d9aba29e31152051dd1f781bd235e0a5c9fcc14ab26a09facee4c1fe0436"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00096-of-00282.safetensors"
    size_bytes: 2763977232
    sha256: "6219754e2ae1c446bd35d43e96824178b329aa47bc56cb2d1bf7478d277179a0"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00097-of-00282.safetensors"
    size_bytes: 2765518688
    sha256: "a0a527b6ee6622a88b1ea6607d547ee6b5223a65e5ac003327c5a0c0415afdf8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00098-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "2a0897e7e4c394e48cebc76484e4c00cbb22f0fa3776995f0c48548c1e0bf566"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00099-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "2dba0240441922bf8be7a507547688ee6259a7ddd7ee5f207c0e0bfbc1895971"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00100-of-00282.safetensors"
    size_bytes: 2763977096
    sha256: "1f3af00812535cde34142231d4b2d094289f765425e3ab3cbd42f6e1c9ed93ca"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00101-of-00282.safetensors"
    size_bytes: 2768638792
    sha256: "202c6d24307bfd63cdfd5cf78ea797df3c542a218abdf4e96f099a17db3b2cf5"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00102-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "ba668e85bfccb14f3d02aca7c081e03b81eb1cda4d4893073a0896b2389b0b79"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00103-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "4553fe4deec215283e895b4858a898e26e0c2dcf445cca372fe026076c2e8791"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00104-of-00282.safetensors"
    size_bytes: 2763976960
    sha256: "0097e8644f88b6ff28bf7f18f6d6ebbbfb50fec144d2d51ba600bf3188d916b6"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00105-of-00282.safetensors"
    size_bytes: 2768638944
    sha256: "10a61c35688a477a1110786cdc1fa33b553aab81a22d2f386491dce0b61074ec"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00106-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "eeff8b65d97cd245624fe2f93208d2a3f019567267a4c237e42db4daaafb6ba9"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00107-of-00282.safetensors"
    size_bytes: 2763977240
    sha256: "8379d75fe1d4593e228cf08fb7940e87fea2d8bcb9e1bd09d349384913b2ac4b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00108-of-00282.safetensors"
    size_bytes: 2768638640
    sha256: "d194ba5172776e263514c5714fdb12a5e036dea98e773f1d9bf3d2334b141721"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00109-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "1b317f16984603ca81fefdeb52ec0045898a909e146ba672f18e9648df175a01"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00110-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "7d1bc7b5a6fcab76bcaada93ec5479a21dad7883cd30a31a69d35d863a3fe997"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00111-of-00282.safetensors"
    size_bytes: 2763977104
    sha256: "c542453c24c1b9eaa51e50b8b369b5852c265293532d968758020dac7753d160"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00112-of-00282.safetensors"
    size_bytes: 2765518800
    sha256: "e3595ef63bf16db796c725894e90b156c51b9632c9ecc1eb530fde6257d14da3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00113-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "eeafc1f400def1bbc87ff5b7e681c4a7c963143b4040b0fdf4b3778dd0c52801"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00114-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "361c97f5ee6f1b4407c85cf2619f53c46daf5ea2346bc55cbcd6962c209aad2b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00115-of-00282.safetensors"
    size_bytes: 2763976976
    sha256: "cb75777d18ab551efc2056439e2953c4870dc77ba6b823a0513362b78eac51da"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00116-of-00282.safetensors"
    size_bytes: 2768638640
    sha256: "6cc7c8d515f187215a39feac0213910b5290f9bb3cece8c892fc424fa404ffb8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00117-of-00282.safetensors"
    size_bytes: 2763976920
    sha256: "9478b8b0eeaaf1c261949431f4779d76b3b565f936bd83af609c6244b01ebb92"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00118-of-00282.safetensors"
    size_bytes: 2763976840
    sha256: "e5fd6f489a17b861fc586c6a743704b338d1ccacdc2e68f3d4eecace4784a693"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00119-of-00282.safetensors"
    size_bytes: 2759975368
    sha256: "aaf30fe41adc421f8cba180ab6919c63606ed743a772608c2be4e7351ff2dd39"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00120-of-00282.safetensors"
    size_bytes: 2759663768
    sha256: "bf0f42c90f4e98b1c905c257793a255643658adcc729e2d5644ea353eb6c0970"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00121-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "d80407e632782f791b51a6f61e99a31207a655c08c3f1ab2c7da46afde2851ad"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00122-of-00282.safetensors"
    size_bytes: 2763977136
    sha256: "ccb1e7a2a19b5c6fecc6161b77dbf7d5173a84f1b255b307e3a3029440cd3623"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00123-of-00282.safetensors"
    size_bytes: 2768638752
    sha256: "7fd4244012e0760dab37e1c127687506a3fddfc67e1d4c4ad5f8c24e24048b07"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00124-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "fb58fabd347862f930bb9e04172407cef3a8e1a11b9cdb3364926cc2f78aca34"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00125-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "d57e5c5bf219ee53e82853a1c8f8f249a9ed433bdb9812e625e89e436acd5552"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00126-of-00282.safetensors"
    size_bytes: 2763976992
    sha256: "515808620a96015cf012a057948392b71ad75e894dae93a51531fe517ebcabca"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00127-of-00282.safetensors"
    size_bytes: 2768638904
    sha256: "c0b32c3741028cf9c19ef1977e4263f05a07f5f56ac13b8508b88266733a04e4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00128-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "2dfee66a5a1657687d0d7961a287dc0e5f7187d543862b9b7782744726b3c804"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00129-of-00282.safetensors"
    size_bytes: 2763977288
    sha256: "d9fc342bbb108c3731c5fb6610775192e2ca8cef2ecdc98f49eef1de0378a3ab"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00130-of-00282.safetensors"
    size_bytes: 2767667384
    sha256: "13a78b745bf16668cacada2f1a9c737a549e5b6261a8281650a43b399fcd5998"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00131-of-00282.safetensors"
    size_bytes: 2761828624
    sha256: "506b4b1285cd875b1bdbee5cd4a943e16aa27c0eaaa852a8d7d92667a7c4417c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00132-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "727f0ffd3c1e0191078f7c596a2243e3668ca144e949e064ecc557ffb028c932"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00133-of-00282.safetensors"
    size_bytes: 2763977152
    sha256: "de351d01543fd135e8143acd1e1bad2a0071ae4b1cc60d45e2ce3cbf61ae5ef2"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00134-of-00282.safetensors"
    size_bytes: 2768638728
    sha256: "d036380946b551d74054492804699caf6b5f2a1426b7c048c8b65204c06b6071"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00135-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "3430e656f96f6a57abd8eead05f5475ff9f59b99dd7e6d4223fcce713dd33cce"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00136-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "e36c8298896eb21e9c395ebc82d385f630c0ac1c830a35f15b580a53746ac31a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00137-of-00282.safetensors"
    size_bytes: 2763977016
    sha256: "7161327f34a48353adc820a3cc9d5039d35e35d9de8fede340c16784eeee4d0c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00138-of-00282.safetensors"
    size_bytes: 2768638864
    sha256: "21b1f2487c232168489fce36d60cba320d2936a198a3f5ddef451ed573f44209"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00139-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "c5deac628d11418fb0f301ded3cf972b63ca0648729eb0f235260077de122415"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00140-of-00282.safetensors"
    size_bytes: 2763977288
    sha256: "c4d810a203f5c9ab995aac9fb2429e5335c88bf6b92c36923f64acffb6d42bb3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00141-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "5b2b20062b25a1b738ab2fbd846169a0c7f078743cdd245810eb1a64f721329f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00142-of-00282.safetensors"
    size_bytes: 2768639024
    sha256: "284cf37f3aeb55b0e6a5348b818d1db78c11b3f033071ad4944cc4e03bbe5624"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00143-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "ff29f55a6e23caa6566743f0ab536ac10c1a78d1be78e69492d2ab85955f2d47"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00144-of-00282.safetensors"
    size_bytes: 2763977168
    sha256: "9306e6c3ed2b886ab40c32de11eb253a98192d15e9e1c9ea135c958ed7011bb8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00145-of-00282.safetensors"
    size_bytes: 2765518744
    sha256: "3f8a3acc3c74008e60f92e4d7e46164329546670db17dbb64bd4f2f6f36c6c25"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00146-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "207290c222ba75208b7026b7753f52f305aa1170bf54aba3493f5527fa1bddfd"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00147-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "f76a93cf822ad977ade8c5b9b381b7e02b2964e9dff0744a00f8dfb0ad5690bc"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00148-of-00282.safetensors"
    size_bytes: 2763977032
    sha256: "a20b8e6c12db53c9f85fee4be114cdb9e20f00fb899656dc38996e056e3cf2f7"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00149-of-00282.safetensors"
    size_bytes: 2768638848
    sha256: "d28afa7deb3a8dd95e72c53f8c6f20e867a46c31eeb22a7324f8bd1af1c73e26"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00150-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "011cdfb0a95484164fc6b654a8e86029a368ef7356793c6a7c2527ad9b05d661"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00151-of-00282.safetensors"
    size_bytes: 2763977312
    sha256: "a25af4e6786648dc8ae4959b5a7fc8151c16eccba708fdcdc5873f5a05b168ae"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00152-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "d52a5b98077e47dba9c8540884c2988c1e21a59fbfca7c7b6da56e9db9ba3126"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00153-of-00282.safetensors"
    size_bytes: 2768639000
    sha256: "62f4ad2b52acb51f2678c908d4356a8f95caecac1ca73b974399ebb92f53b2ec"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00154-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "17985397559a4740574c98bb16298dc1c280ceec9ca6d7ae0133a9d5f913e6cd"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00155-of-00282.safetensors"
    size_bytes: 2763977184
    sha256: "cacb0d1605d36e6d3d9ef2e8e503d3dd49e23fe4e65b5cf53c8e5fdbdd89aeef"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00156-of-00282.safetensors"
    size_bytes: 2768638624
    sha256: "a1813049fffe0f883f91e081d6062b56ce54f4b061980a3eb27bd82c67d4d998"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00157-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "dc8520f7fabacb5ae56d839fd52ffa97f99f902dced73da58cb21086a688fdd5"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00158-of-00282.safetensors"
    size_bytes: 2763976920
    sha256: "fb025484a9e9388d71c0485b47e2385fdfaa309f9c335dc31517e38496fd4115"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00159-of-00282.safetensors"
    size_bytes: 2763976624
    sha256: "eae16238318e7aa4ae0cf6b0345991a284999c3904f349f5556e36ab0f9cc5b7"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00160-of-00282.safetensors"
    size_bytes: 2768638632
    sha256: "4c39d6ae8e5eddbee45df4327054557a7c8338e3c821bf4362ab13143ef7094e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00161-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "8890d54c8ca4ab1aeba95b25d7a3f0cda129aa70ed051516ae118eacc958fe2d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00162-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "67b6ed53ab93f2cac8fa1109822a4852fe31d1229e7cfcb0b1a7e257614e9e4e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00163-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "c69b12f957302030631edafbbf12f8abc4f7508f904547d954d831594170c539"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00164-of-00282.safetensors"
    size_bytes: 2765519016
    sha256: "ee7eeed0dc60ccc087a87021c2ab7705773d538818d783e2d3033a9bfa205256"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00165-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "83a9ed69945685c9225edf4febabde7d2bc0b591c54bba93668a1948f594eb6d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00166-of-00282.safetensors"
    size_bytes: 2763977216
    sha256: "d65ea742e28a51d6d16f478028f78aa945750570824932cab42bbd30f6d801f6"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00167-of-00282.safetensors"
    size_bytes: 2768638672
    sha256: "e4788b1d378c4745b1bd556633157a5597e16a7ca813344d3f4e2351f72d8497"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00168-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "8fbc48a775603f854ab949e30b9fdeded5d83e71e9942dfd93275d9317bc4cc6"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00169-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "c170338f18ca92dfdeea4ab0878b68464706ed51452c13703bd9b711650eb440"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00170-of-00282.safetensors"
    size_bytes: 2763977080
    sha256: "c39505f5a569d91488791b0284a48817131803b054f1b843fbdcf6a555c40a6e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00171-of-00282.safetensors"
    size_bytes: 2768638808
    sha256: "8940e499c0b99fd3623766fddfb1d854302c18b833a9307ce40deef921994976"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00172-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "31b62452c3c3c2c9e81b6e70c31b2d0d488b370bdada219f7849197f9b73d6c9"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00173-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "8bd12d9c4a955e2f181b07e28055f4d4c299da5aba82e37d62c1bc0c6a0447d3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00174-of-00282.safetensors"
    size_bytes: 2763976944
    sha256: "416fa8251105d77bf121a5f5be299d7ebf9b6c924e2aa2ec48152a8cd1884677"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00175-of-00282.safetensors"
    size_bytes: 2768638960
    sha256: "edde72327eb16f89b6ddd1da468067af0376b691ab24f3a499fcf434fd4841f8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00176-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "3f9da8c13652de3d60ee7232d04f127222a8aab3fc76780225d2820bf42a9cab"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00177-of-00282.safetensors"
    size_bytes: 2763977232
    sha256: "b3b3d1e3b8320a526c5fe95d9069ddde5bf93403e1b19d7f907961cc181b998a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00178-of-00282.safetensors"
    size_bytes: 2765518688
    sha256: "60da4b0d8758ac2cb9da924bad8e6063c6beeec303731573e730332231646166"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00179-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "39346bdd5ac05b12c7c60e21bae2b296d03cab5899ee6af561fe1f2d37774954"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00180-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "09d90448ce946a2a1471c78d2f5ccb67b4a9a4f6f1a59efe3066297243b52077"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00181-of-00282.safetensors"
    size_bytes: 2763977096
    sha256: "68c6a741a874d00cc921dbae9fb8f50a0b71f379fe70b30a3f4a259b1f88e2bf"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00182-of-00282.safetensors"
    size_bytes: 2768638792
    sha256: "c8790f313229c5c75d33a58b7c7f786b5a193c9dc3411bf7065d06c54ca2f0fc"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00183-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "ee7965f2c5d0f07849d98e6cd1f8332cf5530a32adcbf33f191b095eeef3525e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00184-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "1a8457b685db09f2e495d0e5e8fbd008e190774d13dce81057f3a16703db03a9"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00185-of-00282.safetensors"
    size_bytes: 2763976960
    sha256: "d8548988bb7983df5b4a59af3d0a1a20bb375347ac86a2f71eccca9aa983a510"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00186-of-00282.safetensors"
    size_bytes: 2768638944
    sha256: "bd8504f92e75ce046127d6e9354f86f9add1ad2486d46819055fbf824caf5fca"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00187-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "835dc6db32e542c97be8c58dea8199bc2481ba3a3d1e3e54be56b464d3384d02"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00188-of-00282.safetensors"
    size_bytes: 2763977248
    sha256: "e4eee5ec1f4aca531abc71752e2a1749bcb8abd3eb08cbad1fafab7f41877f2b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00189-of-00282.safetensors"
    size_bytes: 2768638640
    sha256: "84cd836f9864bdfa1ea65d0d560c1d18c62d8eeae6240559a1d658fa3b58d450"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00190-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "7e6faf7fd06c66c10a58900e8e33dee87b4650762b4f953bdcaa05038a9784f3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00191-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "08a1f13a480067bcdc7338fb28a4910d78c30050f14e6fa8842199cbce8aec74"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00192-of-00282.safetensors"
    size_bytes: 2763977112
    sha256: "3a2112571f8977447f2bc55b69eb035469fc7c68dd5cd07e43c0c501d05710a4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00193-of-00282.safetensors"
    size_bytes: 2765518808
    sha256: "63cd506bd751ea5cb073bd3e73d62868742c4bc7adf006584122ee73d0960377"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00194-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "ce256268221b37808251800824a0fb845afaac060715bb4dba9d1a082682ebd7"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00195-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "6e5ce5d47cb458c415460f2af12aa43ff484ebe736087eca5f9db1f1712b3168"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00196-of-00282.safetensors"
    size_bytes: 2763976976
    sha256: "8bafae36cf1824f2d213b8cdda15f48d42f11fb40d44c808dc0d8a4e7184a76c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00197-of-00282.safetensors"
    size_bytes: 2768638632
    sha256: "52b3b502713245d60bb7c048399b9e9c41bf45a44ade9fb853de5e5a7dbfe956"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00198-of-00282.safetensors"
    size_bytes: 2763976920
    sha256: "992678b478c0bb77986b72b60df429066bb0137f8683da3a7f256f6f68144c8b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00199-of-00282.safetensors"
    size_bytes: 2763976848
    sha256: "2735888a3a032429def8c32456ea0d7b6d727d45faf13c791ac65b3ac1fd2b4a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00200-of-00282.safetensors"
    size_bytes: 2769831824
    sha256: "ea06264d3e2f6a06fb6aff170b5e66010383095246f2b74e457e8be045aefc0c"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00201-of-00282.safetensors"
    size_bytes: 2759663752
    sha256: "13845fa4c21b9c1d74c711aa3b04a94cf646949312c4726fcd3c898dffaea7ff"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00202-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "fc57d443183a962690b2073fb7190478c7616d0804cbf88bca55468a30e1bbe4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00203-of-00282.safetensors"
    size_bytes: 2763977136
    sha256: "08905b21919a6bec367bc4aaaa4813093dcc909ec3133e1d1b1507abc9b51ce5"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00204-of-00282.safetensors"
    size_bytes: 2768638744
    sha256: "454ef1218bdae3010c743e03cb3bd6906f1c5c291204629d43867c8d7800fa4b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00205-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "1d42b538add6291fcdc59dd1e54c6bd11fad6153ce1594961ad58ba407e6d23b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00206-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "addd161062655e3ed27a434134ab3673f08229d6e62af0c41267a58306216ca9"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00207-of-00282.safetensors"
    size_bytes: 2763977000
    sha256: "f4002394ac7977e951f7ecf049b32766cf0236fb1101aeb1fa3e096a15716965"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00208-of-00282.safetensors"
    size_bytes: 2768638904
    sha256: "e3b1b23dcf3838862dd98a791ae996280ef30ea5a43be242838f6efb41fe9243"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00209-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "a456bbcae6c95560b0875fc687e499462b3c2f176ac7b457245ba9b724f30cfd"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00210-of-00282.safetensors"
    size_bytes: 2763977288
    sha256: "b9ceedfc1031d3693a18467b748d57e15e968a7ad3d0ec445d870280a9c87375"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00211-of-00282.safetensors"
    size_bytes: 2768341776
    sha256: "3be287815be31a5c881b2c158ede9339089b1efbbfa2d78fedceb5bf2aee44af"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00212-of-00282.safetensors"
    size_bytes: 2761154208
    sha256: "867bfe44ac6f6f39ea15566f2973c0da4a5aefa41cf33c93022d500b45cf5a0d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00213-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "b201a631d94d2a22e06409ebfec1593a364ef70bb6bfd33ef4031697967f9a5d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00214-of-00282.safetensors"
    size_bytes: 2763977160
    sha256: "9f609c993962605ce6a4eef7efba970854cb12dd4567e46eb66b45217298e491"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00215-of-00282.safetensors"
    size_bytes: 2768638728
    sha256: "f79dbc6ed688bf187b7197646e7832415b80864c9779ea375b463f9929ab2566"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00216-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "96202545b858ddf7792b6e76321a80882f2bf9844893eb9f77bf691a45b6cdb4"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00217-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "01e4870772421042b4a1409a1834058ce1a49b97a73bbf716bdc44f578755276"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00218-of-00282.safetensors"
    size_bytes: 2763977024
    sha256: "be8184a60e8a15fbefb28efaa3641c03f1cac0f8a7b798b2adda6bdead014af6"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00219-of-00282.safetensors"
    size_bytes: 2768638864
    sha256: "fe5750db482b2e2f93a385bda123d5485802be10b18f6a53c9070ac1ab3f53d8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00220-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "6926aba22a2ea40f883cc2b0f1e74de24dfb119a43824945c448a20861705b83"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00221-of-00282.safetensors"
    size_bytes: 2763977296
    sha256: "0224c940e5a1536964978c05f766a29db99714f2e011c01621cc0760502250be"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00222-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "2a4a67933c5a4833de2925dfdf54c004d46d8e39c1f93fbf2fd61e9533d05fc6"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00223-of-00282.safetensors"
    size_bytes: 2768639016
    sha256: "1ea8e543eddbb6d37fabf742b93560aa1e162931a64b275e464ff69633581984"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00224-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "a035f562aed1af424a19272c8822130fc7a42303ae82f60ec95b40d7d682e575"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00225-of-00282.safetensors"
    size_bytes: 2763977168
    sha256: "f9a64245befe8ed50a246412f495905328182e5a319b7ecda924bc2f2d8dfc13"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00226-of-00282.safetensors"
    size_bytes: 2765518744
    sha256: "304aedfdece868b26f390ca1b1cd911a5d625263cd96748549bcd296c8b7b00b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00227-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "ed12a0c874127fdd35cc12683353af944824d0a31c01ea7875c068e011ce264e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00228-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "7a230d4f8bf58be7de2f0ba4ce358765ea5302e59578e33ea29e87ffcb25af4e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00229-of-00282.safetensors"
    size_bytes: 2763977032
    sha256: "a417e073ab1e55a9163480323558de7352808f72ccab6166cd6c0b80612b3197"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00230-of-00282.safetensors"
    size_bytes: 2768638840
    sha256: "9bf161b81651ed0ea7507685bd5b9afc5276e76cf756bf65bfd2e71b7826420f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00231-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "13b1fc97447c49264698fe2ab957d27f62bbb256ba604b0871dcf0737bb32661"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00232-of-00282.safetensors"
    size_bytes: 2763977320
    sha256: "72a0cb966dde31122d6a4a425459cb424f4e1cbad96b98bedcaaab3a37152af2"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00233-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "f3eb71b0ffe926a67aa60ab4c1a5211965407771a8b6a1b7414b1c25a1b1473e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00234-of-00282.safetensors"
    size_bytes: 2768639000
    sha256: "8f268cf1c7614cacb1ad2bc429d4891cf2eb5130bf190c1274f0049775e76c0a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00235-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "21a8ad79e58a38147923a4cc9351cdcb54f806d88c3f1a70878b7dbf084f99be"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00236-of-00282.safetensors"
    size_bytes: 2763977192
    sha256: "8892056001eb726d1781d69b6f77fe4264a7a0213917b94df6590b56615460e1"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00237-of-00282.safetensors"
    size_bytes: 2768638632
    sha256: "537a565b7a044e406d9999dd668c6c0437acb8a4a2c831f44740a5be0a332ba3"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00238-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "6e6ca59de42a08b24f3dc838a6b45024a26406f9846b6ada23e577152614d2ad"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00239-of-00282.safetensors"
    size_bytes: 2763976920
    sha256: "fa995c6f1dbd718e00f3a244702f40d3f1ea97d91b13408519ff1ebb592d71a0"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00240-of-00282.safetensors"
    size_bytes: 2763976624
    sha256: "4775fadb8dd8c700f05fa1e1887831293ab54798c07386a429be53b9c5572612"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00241-of-00282.safetensors"
    size_bytes: 2768638624
    sha256: "9bbfd0f43dfddaa898c6ba9823673af70a3f4650793f4b95897334122a9c67fd"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00242-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "2d8955f9dd5bbf5981df07dbe518dacf1718d183be6d215bd63bdeaee13ccb34"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00243-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "356bea7e24b2c2e09f182407445fdd924f168fe521505f05e1fd54cd8a05a0bd"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00244-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "73a50cedbf962fa146f1405ce771c72a4367bb6f16eb47f65f9f04ce22696f1f"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00245-of-00282.safetensors"
    size_bytes: 2765519016
    sha256: "b8f7c1e76b44383694db81a7bf5e6ff5bba375b3c07cf32b2f6338a8e97941df"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00246-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "1b82bfe27411b9ec41d858acbbc8916d1dc0226fc98e017e087870fec04287d2"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00247-of-00282.safetensors"
    size_bytes: 2763977216
    sha256: "cdf46e5a110c4b51347b2c607c1a0de9a1e827cff5c99178f72225c93edefb32"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00248-of-00282.safetensors"
    size_bytes: 2768638672
    sha256: "8ba5bf071f0eee2e2748af9d45b59a6932c6d46aa028a4a1ccd08ebfd8b39c97"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00249-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "5ca5c9ad0042bd9ce48b90444a38de758e7b4408e3875234cac130f254de68c8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00250-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "492c4b663e1970df04ce02af0db28838ff7b720cebd49e83e7baec18fd2d9c56"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00251-of-00282.safetensors"
    size_bytes: 2763977080
    sha256: "cb3446c094baebd0249d06846114c31f2148b5194e77eb0403cf0ddd65c4738d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00252-of-00282.safetensors"
    size_bytes: 2768638808
    sha256: "ab42ccc2c67a55cd065902e3b6d4294afe58fb9d8a409d03e5af52e8b7ab6765"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00253-of-00282.safetensors"
    size_bytes: 2763977352
    sha256: "64121f26ffa86136d398db63c9de3b90fc796ee7ce45d58beb98a0ccf7b07084"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00254-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "a3f02c9df724eea95a17682a2743d02be171a8756b74f512d38ad55159c9ba9e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00255-of-00282.safetensors"
    size_bytes: 2763976944
    sha256: "fac90b92b83b43287ce8b83fbefe8cde36bf91911245a81d79352da0e34e1427"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00256-of-00282.safetensors"
    size_bytes: 2768638960
    sha256: "506d81892ae73e941afcf7f95c8daef109c16a3a0eaab37af577b61a56165a2b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00257-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "7f1c7b5ef59f84fe231398e98d0266b48cf5483cfffc24dcf11f5fcda92e7fdd"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00258-of-00282.safetensors"
    size_bytes: 2763977232
    sha256: "6d55ed405a0c6f5c8ba4297b0b65609bf9e6d1e0b87a10603ee138042819e456"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00259-of-00282.safetensors"
    size_bytes: 2765518680
    sha256: "188963948977cd314ccb5c07ea1424bcca7b57e97f5adf603f878c28b43c88af"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00260-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "53eeb13de71b573f799aad06786cb6d8d3c9d66d81be1adc1c7c4bf6158ffd9d"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00261-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "15cd3c16ed03e3716a3c79a266a6de3391217030621f4d1d6a305c2ec36728fa"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00262-of-00282.safetensors"
    size_bytes: 2763977096
    sha256: "54b9b8e4e8a328375ae6f730e1b588d937cbfba74e75ba2b71fa2b3814b15c65"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00263-of-00282.safetensors"
    size_bytes: 2768638792
    sha256: "70d7b62745adc606a51fb6e618f512ba933245a38e55777ddce5f49f4c1f3dea"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00264-of-00282.safetensors"
    size_bytes: 2763977360
    sha256: "f94aaef9e3ca79264e7574985d134a28ca0a2d67ef91cf9e2b48f0ba293ef19b"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00265-of-00282.safetensors"
    size_bytes: 2763977336
    sha256: "6e2b0d4251daa02738397fe6d715a40a9c18d1e46a5408c0228c7a661c521ccb"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00266-of-00282.safetensors"
    size_bytes: 2763976960
    sha256: "26b4213555e2c7a9eb5e7ae8cfcf30812b226b056e0c8a258b7450ec647aa3cc"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00267-of-00282.safetensors"
    size_bytes: 2768638936
    sha256: "ce6f9b2a590064b3ea681aa57fc2fb96f095439e905931bca3a9df0b936c2da7"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00268-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "ffff3c8d03f070f73e16ea7ec38ed07f4b2334c8eabc47f901fb7b69da5cf27e"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00269-of-00282.safetensors"
    size_bytes: 2763977248
    sha256: "d1e98c6d54c848d5895d685c82cad65fd0d292bf2ad7d228470c990cfd4f0aea"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00270-of-00282.safetensors"
    size_bytes: 2841800056
    sha256: "c7915b2db4afe00488460ec5ce30d49780ef7f8cb049398365215f8256fc6506"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00271-of-00282.safetensors"
    size_bytes: 2763977328
    sha256: "f03158fc4cbd24c7e346c97c98515fdd13580ee0ae35151fb946189b5d969733"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00272-of-00282.safetensors"
    size_bytes: 2763977344
    sha256: "a94cb5aa33796c7d097c70028fe1fe1cbc0903fc3365ba9ccf4a6654d27fa1e0"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00273-of-00282.safetensors"
    size_bytes: 2763977120
    sha256: "39ac3834e642f4a4afaf384ce3bf6b0a452f45597d0dfb051f1649cf8991f252"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00274-of-00282.safetensors"
    size_bytes: 2765531072
    sha256: "1053504ed1d275a0acc26d9cc54243e7fea1aaf0071f3c913f0ecea67e377696"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00275-of-00282.safetensors"
    size_bytes: 2763976928
    sha256: "2be7d878080954d57578c81e4a15edf4a942e8707ae43ceedb908628410e3cba"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00276-of-00282.safetensors"
    size_bytes: 2763976920
    sha256: "702bc072bc9b714b65ca965e45f39d8c3f1bd298d02a0e493f9411b863ae5e4a"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00277-of-00282.safetensors"
    size_bytes: 2763976560
    sha256: "30e011bb377d910775e529b147e4cfeb77a43d1dceb7538023d5680443cb3ba5"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00278-of-00282.safetensors"
    size_bytes: 2768638496
    sha256: "76bbfb0ef4540b2d91f41b13d3b82bdbae0e7e32e4283d222c2292b0bfb78fac"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00279-of-00282.safetensors"
    size_bytes: 2763976912
    sha256: "ffbfb2652a4a9d54c631b0e9bb0fc3a7b939119dcc4a7a151c5a74f8e93d8131"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00280-of-00282.safetensors"
    size_bytes: 2763976856
    sha256: "fe40589212e461252bafc08962861084471d911e8e278652f0b19e83cadfc231"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00281-of-00282.safetensors"
    size_bytes: 2746996768
    sha256: "99b0d5900a82f434107517681c505173d0cff6e2788bf016ad38e5c2878ba4d8"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
  - filename: "model-00282-of-00282.safetensors"
    size_bytes: 1463260208
    sha256: "e18000898176450f0c6b88687322809d2b4c3031e1cea00f40211546d09129c5"
    hash_origin: official
    download_page: "https://huggingface.co/zai-org/GLM-5.4/tree/main"
corrections: []
draft: false
license: "GLM-5.4 License (custom; US$1B-revenue model-as-a-service security-review clause)"
parameters: "753,985,860,610 total (HF safetensors metadata; FP8 checkpoint)"
context_length: "1,048,576 tokens"
revision: "e123c583d8cea643b7fec941d9b4b925a4ca4c2b"
model_card: "https://huggingface.co/zai-org/GLM-5.4"
---

## What happened

Z.ai published the GLM-5.4 weights on Hugging Face on
23 December 2026; the repository is public and ungated, last
modified 23 December 2026. The model card describes GLM-5.4 as
Z.ai's first flagship built on the Loop Transformer
architecture and lists SGLang, vLLM, TokenSpeed and Transformers
as deployment frameworks. The official config
(architecture `GlmLoopForConditionalGeneration`) sets
`max_position_embeddings` to 1,048,576, with 78 hidden layers,
256 routed experts and 8 experts per token, plus a vision
component. The default checkpoint is already FP8-quantized:
282 safetensors shards totaling 780,238,652,828 bytes (about 780 GB).
Hugging Face safetensors metadata lists 753,985,860,610
parameters in total, most stored in FP8.

The weights are not under MIT or Apache 2.0. The GLM-5.4 License
in the repository grants use, copying, modification,
distribution, sublicensing, sale, deployment and fine-tuning,
with copyright and permission notices retained — but a licensee
or affiliate operating a model-as-a-service business whose
combined revenue exceeds US$1 billion over any consecutive
12 months must pass a Z.ai security review before commercial
use of the software or its derivatives.

## Verification

Revision (`e123c583d8cea643b7fec941d9b4b925a4ca4c2b`), parameter count, and every shard
SHA-256 above were read from the Hugging Face API for the
official zai-org repository on 24 December 2026 (hash origin:
official LFS SHA-256 values; all 282 shards present, none
missing a hash). Context length, layer and expert counts were
read from the official `config.json`, and the license terms
from the repository `LICENSE` file, the same day. Benchmark and
capability claims on the model card are vendor-reported and are
not independently verified here.
