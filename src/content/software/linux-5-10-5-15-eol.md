---
title: "Linux 5.10 and 5.15 reach end of life; longterm map now starts at 6.1"
summary: "The Linux kernel's longterm maintenance list no longer includes the 5.10 and 5.15 series: as of 17 December 2026 kernel.org lists only 6.18 and 6.12 (projected EOL December 2028) and 6.6 and 6.1 (December 2027) as longterm kernels. Systems still on 5.10 or 5.15 upstream trees no longer receive stable-team fixes."
why_it_matters: "End-of-life for a kernel series is a hard, irreversible line: every unpatched flaw after it stays unpatched upstream. 5.10 and 5.15 underpinned years of servers and embedded devices, so their retirement quietly changes the risk profile of a large installed base."
impact: "Operators running distribution kernels based on 5.10 or 5.15 should check whether their distribution maintains its own backports; those tracking kernel.org directly need a migration path to a maintained series. Distribution kernels are not hosted or supported by kernel.org."
event_date: 2026-12-01
published_at: 2026-12-17
last_verified_at: 2026-12-17
tier: S
score:
  impact: 2
  irreversibility: 2
  longevity: 2
  verifiability: 2
  scarcity: 0
tags: ["linux", "kernel", "longterm", "end-of-life"]
sources:
  - name: "The Linux Kernel Archives — Releases (longterm list, read 17 Dec 2026)"
    url: "https://www.kernel.org/category/releases.html"
    kind: official
    retrieved_at: 2026-12-17
  - name: "The Linux Kernel Archives — release feed (kdist.xml)"
    url: "https://www.kernel.org/feeds/kdist.xml"
    kind: primary-data
    retrieved_at: 2026-12-17
artifacts: []
corrections: []
draft: false
license: "GPL-2.0-only (kernel; see COPYING)"
repo: "https://git.kernel.org/pub/scm/linux/kernel/git/stable/linux.git"
maintainer: "Greg Kroah-Hartman & Sasha Levin (stable/longterm)"
---

## What happened

The 5.10 and 5.15 longterm series ended. kernel.org's releases page,
read on 17 December 2026, lists four remaining longterm series:
6.18 and 6.12 to December 2028, 6.6 and 6.1 to December 2027.

## Why this entry exists

Support windows are exactly the kind of public fact that gets hard to
reconstruct after the page changes. This entry freezes the longterm map
as verified on a stated date.

## Final releases

Verified against kernel.org's own release feed on 17 December 2026:
the final releases are **5.10.276 (EOL)** and **5.15.227 (EOL)**, both
released 1 December 2026 and both explicitly marked end-of-life.
