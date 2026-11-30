---
post_title: Microsoft Foundry voice options research plan
author1: GitHub Copilot
post_slug: foundry-voice-options-research-plan
microsoft_alias: copilot
featured_image: none
categories:
  - AI
  - Azure
  - Architecture
tags:
  - microsoft foundry
  - voice live
  - voice agents
  - latency
ai_note: AI-assisted research planning and synthesis
summary: Research plan for a practical comparison of Microsoft Foundry voice options.
post_date: 2026-12-01
---

## Metadata

- **Topic**: Microsoft Foundry Voice Live and voice-enabled Foundry agents
- **Topic slug**: `foundry-voice-options`
- **Purpose**: `deep-guide`
- **Target audience**: Partner solution architects, developers, and technical decision-makers
- **Status**: Approved on 2026-12-01
- **User-provided sources**: None

## Scope and boundaries

### In scope

- Identify the current Microsoft-supported options, product names, relationships, and architecture boundaries. Check whether the named approaches overlap or can be combined.
- Compare capabilities, suitable scenarios, trade-offs, implementation ownership, and known limitations.
- Investigate end-to-end voice latency and conversational quality, including turn detection, interruptions, audio streaming, network transport, model and tool response times, and voice output.
- Cover configuration, APIs and SDKs, samples, integration, authentication, network controls, monitoring, pricing, quotas, regional availability, and production readiness where documented.
- Explain how to measure latency, identify bottlenecks, and compare approaches through repeatable tests. Separate documented facts, recommendations, assumptions, and unknowns.
- Thoroughly explore current Microsoft Learn documentation. Use only the latest applicable information. Use other official Microsoft sources and samples to fill gaps. Use third-party sources only when needed and label them.

### Out of scope

- Deploying resources, changing a partner implementation, or running tests against a partner environment.
- Assuming that latency is caused by implementation or that either approach is inherently faster without supporting evidence.
- A general comparison of unrelated non-Microsoft voice platforms.

## Research areas

Source counts are targets, not a reason to include irrelevant or duplicate sources. Record gaps when evidence is unavailable. Search terms are discovery starting points, not established product claims.

### docs: Microsoft Learn documentation

- **Tool**: Microsoft Learn search and fetch.
- **Search terms**: `Microsoft Foundry Voice Live overview`, `Foundry voice-enabled agent documentation`, `Voice Live agent integration`, `Voice Live latency turn detection interruption`, `Foundry voice models regions quotas pricing`.
- **Target sources**: 5-10.

### tech: Technical documentation

- **Tool**: Official API and SDK references, with Microsoft Learn preferred.
- **Search terms**: `Voice Live WebSocket API events SDK`, `Foundry agent voice SDK audio streaming`, `Voice Live authentication session configuration`.
- **Target sources**: 3-5.

### blogs: Microsoft announcements

- **Tool**: Microsoft Learn and official Microsoft announcements.
- **Search terms**: `Microsoft Foundry Voice Live announcement availability`, `Foundry voice agent preview GA announcement`.
- **Target sources**: 3-5.

### arch: Architectures and patterns

- **Tool**: Microsoft Learn and Azure Architecture Center.
- **Search terms**: `Voice Live Foundry agent architecture`, `real-time voice agent latency architecture`, `voice agent tool invocation turn-taking best practices`.
- **Target sources**: 3-5.

### samples: Code and examples

- **Tool**: Microsoft Learn and official Microsoft sample repositories.
- **Search terms**: `Voice Live quickstart sample`, `Foundry voice agent sample`, `voice live agent tools interruption streaming sample`.
- **Target sources**: 3-8.

### solutions: Reference solutions

- **Tool**: Microsoft Learn and official Microsoft solution repositories.
- **Search terms**: `Microsoft voice agent reference implementation`, `Voice Live contact center solution accelerator`, `Foundry voice agent end-to-end example`.
- **Target sources**: 2-4, when relevant examples exist.

### other: Supplementary references

- **Tool**: Public sources only, when official documentation does not resolve a specific gap.
- **Search terms**: `Voice Live real-time voice agent latency measurement`, `voice agent conversational turn latency evaluation`.
- **Target sources**: 3-5, only if relevant and reliable.

## Output sections

| Section | Primary areas | Expected content |
|---|---|---|
| Overview and comparison | docs, blogs | Product terminology, option map, decision table, and scenario guidance. |
| Architecture | arch, docs | Components, data flow, integration boundaries, and approaches that can be combined. |
| Getting started | docs, samples | Prerequisites and links to supported quickstarts for each approach. |
| Configuration | docs, tech | Models, audio, turn handling, transports, SDKs, and relevant settings. |
| Security | docs, arch | Identity, authorization, privacy, and network considerations. |
| Operations and latency | docs, tech | Observability, performance measurement, bottlenecks, troubleshooting, and conversational quality. |
| Integration | arch, samples, solutions | Agent tools, application integration, and migration considerations where supported. |
| Samples | samples, solutions | Practical official examples with applicability and constraints. |
| Limitations and costs | docs, tech | Availability, preview status, quotas, model support, cost drivers, and documented gaps. |

## Success criteria

- Investigate every research area and record missing evidence rather than inventing claims or forcing source counts.
- Support important technical claims with direct links and distinguish current availability from previews and historical announcements.
- Provide an actionable comparison and latency investigation method without assuming the root cause.
- Review the guide for attribution, coverage, and consistency with the documented capabilities.
