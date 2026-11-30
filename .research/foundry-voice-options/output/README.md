---
post_title: Microsoft Foundry voice options
author1: GitHub Copilot
post_slug: foundry-voice-options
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
ai_note: AI-assisted research and synthesis of Microsoft documentation
summary: An evidence-led guide to choosing, building, securing, and measuring Microsoft Foundry voice architectures.
post_date: 2026-12-01
---

## Scope and reading guide

This guide compares Microsoft voice options for architects and developers. It covers the speech path, agent ownership, implementation, security, operations, cost, and a repeatable comparison method. It does not diagnose a partner system. No partner environment, trace, workload, or measurement was supplied.

**Checked:** 2026-12-01. Microsoft Learn pages are live and can change. Feature status, API versions, supported regions, quotas, model deployments, and prices must be checked again for the target subscription. The source-date and conflict register below records important differences between pages.

**Evidence labels:** A documented product behavior is linked to its source. A Microsoft performance statement is a *vendor claim*, not a measurement made for this guide. A *recommendation* is a proposed engineering action, not a service guarantee. No Azure resource was deployed or tested for this research.

## Executive decision

Voice Live and Foundry voice agents are not mutually exclusive products. A model-backed Foundry voice agent uses Voice Live as its voice runtime. The important choice is *who owns the conversation*, and whether it uses a native speech model, a cascaded text model, a separate text agent, or hosted code.

See [Microsoft's architecture and migration comparison](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live).

For a new managed voice application, start by testing a [voice-based prompt agent](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent). For an existing text agent, first compare retaining the text-agent integration with creating a voice agent and selectively delegating specialist tasks.

For custom orchestration or raw audio processing, evaluate the hosted options separately. The choice remains conditional on safety, region, data, channel, and measured behavior.

Microsoft says the managed voice-agent path *generally* has lower end-to-end response latency than Voice Live connected to a separate text agent. Its [comparison](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live) gives no benchmark method, workload, distribution, or numerical result. Do not treat it as a guaranteed outcome for a partner.

Measure first audible playback and task completion in the intended environment.

## Selection table

| Path | Conversation ownership and starting point | Good fit | Main trade-off or boundary |
| --- | --- | --- | --- |
| Voice Live direct model | Application configures a Voice Live session and its selected model. Start with the [direct quickstart](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-quickstart). | Dynamic session control without a persisted Foundry agent. | The application owns the client, session logic, tool execution, and integration. Direct mode can use native audio or a cascaded text model. |
| Voice Live plus Foundry text agent | Voice Live handles speech; a separate text agent handles *every* transcribed turn. Start with the [agent integration quickstart](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-agents-quickstart). | Preserve an existing agent, tools, and business logic. | The agent path is cascaded, even if direct Voice Live supports native audio. Speech configuration and text-agent lifecycle are separate. |
| Foundry voice-based prompt agent | One versioned `kind: voice` definition configures a model, speech, and tools; Foundry orchestrates it. Start with the [voice-agent quickstart](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent). | Managed voice orchestration, versioning, pipeline traces, and supported phone channels. | Choose a compatible speech-to-speech or cascaded model; validate each model, tool, region, and channel. |
| GPT-Live voice agent, preview | A voice agent with `sub_protocol: live` uses a self-deployed GPT-Live model and a separate delegation backend. Start with [GPT-Live integration](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/gpt-live-integration). | Full-duplex listening and speaking while backend work continues. | Different protocol, events, configuration, and tool model. The preview has no SLA and is not recommended by Microsoft for production. |
| Voice agent with delegate subagent | Voice agent retains the conversation; a same-project prompt or hosted text agent performs selected tasks. Start with [delegate subagents](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/use-delegate-subagent-voice-agent). | Reuse specialist logic without sending every turn to the specialist. | Delegation adds a separate invocation, identity, failure mode, and potential wait. |
| Voice agent with inline stages, preview | Stages are defined within one voice-agent version; handoff changes the active stage. See [subagent concepts](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-subagents). | Different instructions and tools for verification, resolution, and other call stages. | Not a separate hosted agent. Handoff is not an authorization boundary and can add latency. |
| Hosted conversation engine | Voice Live converts audio to text and back; hosted code handles each turn over a Bridge Protocol route. See [hosted conversation engine](https://learn.microsoft.com/en-us/azure/foundry/how-to/voice-first-with-hosted-agent). | Custom application-owned dialog and control logic without implementing speech. | A text endpoint alone is insufficient; implement the required protocol and operate the hosted code. |
| Hosted raw-audio agent | Application container handles audio and/or its own speech pipeline through `invocations_ws`. See [hosted voice agents](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/build-voice-agent). | Full control of media, frameworks, and orchestration. | Own media handling, streaming, resiliency, security, scaling, and speech services. |
| Telephony channel | A channel connects callers to an agent or application; it is not itself a model architecture. See [phone channels](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels). | Phone callers through Teams Phone extensibility or Twilio, or limited preview SIP. | Provider routing, codecs, identity, network restrictions, and charges apply independently of the model. |

## Architecture and boundaries

### Direct Voice Live and a connected text agent

The [Voice Live overview](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live) describes a managed interface that accepts audio and returns generated audio and events. The application still owns its client experience, identity, and integration. Its selected model determines whether the voice path is native audio or cascaded.

```text
Direct model, native speech:
  caller <-> application <-> Voice Live <-> speech-to-speech model
                                      \-> app functions or supported tools

Direct model, cascaded:
  caller audio -> Voice Live recognition -> text model -> synthesis -> caller

Voice Live with a separate Foundry text agent:
  caller audio -> Voice Live recognition -> Foundry text agent -> tools/data
                                         <- text response
               <- Voice Live synthesis <- spoken response
```

In the connected-agent path, speech settings and the text-agent configuration have distinct ownership. The text agent processes the recognized request and returns text for speech. Agent-mode invocation requires Microsoft Entra authentication; key-based agent invocation is not supported. The agent integration can pin a version and use a managed identity for cross-resource access.

See [integration concepts](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-agent-integration).

The [integration quickstart](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-agents-quickstart) stores Voice Live configuration in agent metadata, potentially split into numbered `microsoft.voice-live.configuration` fragments. Session updates can override settings.

Preserve the effective configuration, not just the first metadata fragment, when comparing or migrating.

### Model-backed Foundry voice agent

```text
Client or phone channel
        <-> voice agent endpoint
        <-> versioned voice definition + Voice Live runtime
               |-> native speech-to-speech model
               |    OR recognition -> text model -> synthesis
               |-> functions, MCP, toolbox, or specialist delegate
               `-> optional traces and opted-in conversation storage
```

The agent definition owns the model, instructions, audio, greeting, and tools. Both `managed` and supported `self_deployed` models run under the managed voice-agent service; self-deployed describes the *model*, not a self-hosted voice runtime. The model determines whether the architecture is native audio or cascaded.

See [model configuration](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-voice-agent).

Native audio does not mean every voice option is generated natively. The [Voice Live model table](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live) lists real-time models that can use Azure text-to-speech output. Verify the selected model and voice combination instead of assuming a uniform signal path.

### Hosted code and subagents

The [delegate guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/use-delegate-subagent-voice-agent) documents a separately versioned prompt or hosted agent in the same project. Configure `subagent_config`, `agent_name`, `agent_capabilities`, and optionally `agent_version` and a response policy. The voice agent remains the active speaker.

Test authorization, timeouts, failure, progress, and what happens if a caller changes intent while work runs.

By contrast, [inline subagents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-subagents) are preview stages inside the same voice-agent definition. The active stage owns subsequent turns after handoff. A version uses either inline or delegate mode, not both in one `subagent_config`. Inline handoff conditions are model guidance, not access control.

Conversation history continues across handoffs.

The [hosted conversation engine](https://learn.microsoft.com/en-us/azure/foundry/how-to/voice-first-with-hosted-agent) receives text and control events, not raw audio. Its dedicated `voice_conversation_engine` route declares protocol version `1.0.0` and implements Bridge Protocol at `/voice_conversation_engine`; regional routing must support it.

The separate [managed-wrapper sample](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/build-voice-agent) uses `invocations_ws`. Do not interchange the two protocol declarations.

For raw audio, [hosted `invocations_ws`](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/build-voice-agent) proxies text and binary frames to the container. It documents a 1 MB frame limit and approximately 30-minute connection cap. Reconnect and application-level resume are the application's responsibility; the proxy does not replay frames.

This is different from the Voice Live session duration limit.

### GPT-Live full duplex

```text
caller <-> GPT-Live voice agent <-> self-deployed GPT-Live model
                       |
                       `-> client, Responses model, or Foundry prompt-agent backend
                            -> authorized tools and durable business state
```

[GPT-Live](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/gpt-live) listens and speaks concurrently, unlike the turn-based realtime protocol. The voice model decides when to speak or delegate. The application or selected backend handles work and authorization.

This is not the same protocol as a `gpt-realtime` voice agent, and naturalness is a design goal, not a measured guarantee.

Interrupting speech does not automatically cancel backend work. A completed backend action does not prove that the caller heard its confirmation. Preserve authoritative state outside the transcript, distinguish “stop speaking” from “cancel the action,” and make cancellation explicit.

These are documented boundaries of [GPT-Live work delegation](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/gpt-live).

## Get started by path

The following steps describe official starting paths. They are not instructions to deploy a resource for this research. Confirm permission, cost, region, privacy, and cleanup before using them.

### Direct Voice Live model

1. Select an eligible Foundry or Speech resource and a supported model and region from the [Voice Live overview](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live). A standalone Speech resource does not support Foundry Agent Service integration or direct BYOM, according to the [Voice Live how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to).
1. Use the [direct quickstart](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-quickstart) to test microphone input and output in the playground. Choose a native or text model deliberately.
1. Implement a client with the [Voice Live SDK](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-sdk) or documented WebSocket events. Send session configuration, stream audio, play audio incrementally, and handle errors and disconnects.
1. Add tool execution, access controls, interruption handling, and client-side timing before a production trial. Test supported WebRTC separately.

### Voice Live with an existing text agent

1. Inventory the text-agent model deployment, agent name and version, tools, knowledge, identities, and Voice Live settings.
1. Follow the [connected-agent quickstart](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-agents-quickstart). Use a Foundry resource and Microsoft Entra credentials. Provide the project and agent identity; pin the version if stability is required.
1. Read back the stored metadata and account for session overrides. Test a normal turn, a tool call, an interruption, and conversation continuity.
1. Instrument the client and the agent separately. Text-agent traces do not include the entire speech pipeline, and text history can differ from audio actually heard. See the [integration guide](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-agent-integration).

### Managed Foundry voice agent

1. Check the [agent region matrix](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions), subscription, model, voice, and channel availability. A Foundry project and the appropriate Foundry User permission are required.
1. Follow the [voice-agent quickstart](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent). In the portal, create a new agent and select **Voice**. A text agent cannot later change its interaction mode.
1. Choose `model_type: managed` with a supported model name, or `self_deployed` with a compatible deployment name. Configure instructions for speech, input and output audio, greeting, tools, and identity. Save an immutable version.
1. Test in the playground, including a natural pause and interruption. Then connect a client over the documented realtime endpoint and test the actual device and channel. Treat portal defaults as changeable.
1. Configure a phone channel only after a browser test succeeds, and use an isolated test number. See the [channel guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels).

### GPT-Live voice agent

1. Check the [preview integration requirements](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/gpt-live-integration), regional availability, and preview terms. Deploy or select an eligible `gpt-live-1` model in the same Foundry resource.
1. Create a voice definition with `kind: voice`, `sub_protocol: live`, `model_type: self_deployed`, and the model *deployment name*. Configure either `client`, `responses`, or `foundry_managed_agent` delegation. The latter uses a prompt agent in the same project.
1. Use the documented preview feature opt-in: REST sends `Foundry-Features: VoiceAgents=V1Preview`; SDK examples use their corresponding preview setting. Follow the [integration example](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/gpt-live-integration) rather than reusing realtime event names.
1. Connect to `/agents/{agent-name}/endpoint/protocols/voice/live/sessions`. Agent Service sends `session.start`; the client does not send it. Test simultaneous speech, delegation, interruption, cancellation, and durable action state.

### Hosted and telephony paths

1. For a delegate, follow the [delegate sample](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/use-delegate-subagent-voice-agent); create or reuse a same-project specialist and test its permissions.
1. For a hosted conversation engine, use the [dedicated engine guide](https://learn.microsoft.com/en-us/azure/foundry/how-to/voice-first-with-hosted-agent), verify route availability, and implement text/control protocol and cancellation. The guide links a basic official sample and notes that the basic sample does not require an LLM.
1. For a raw-audio host, follow the [hosted voice guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/build-voice-agent), choose your pipeline, expose `invocations_ws`, and test streaming and reconnect.
1. For Teams or Twilio, follow the [telephony setup](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels). For an application-managed alternative, study the [call center accelerator](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-telephony). For preview direct SIP, use the separate [SIP guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels-sip).

## Configuration, transport, and audio

### APIs, versions, and SDKs

The direct [Voice Live how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to) shows `/voice-live/realtime?api-version=2026-04-10` with `model`, or agent/project parameters for agent mode. Its [2026-07-15 reference](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-api-reference-2026-07-15) documents a later contract.

Pin the version that supports the exact required feature and verify its schema; do not assume all examples are interchangeable.

For direct Voice Live, `session.update` requests settings and `session.updated` confirms effective configuration. Audio and lifecycle events flow on the WebSocket; handle the documented response, error, and cancellation events. The older `pcm16` session representation and the voice-agent definition's audio format objects are different schemas.

See the [migration field mapping](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live).

For realtime voice agents, the [quickstart](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent) uses the Foundry project SDK and a realtime WebSocket.

The [configuration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-voice-agent) specifies Python 3.10 or later and Azure AI Projects 2.11.0 or later, Node.js 22 or later with the corresponding JavaScript SDK, and .NET 8 or later for its examples. These are example prerequisites, not proof that every SDK feature is generally available.

The direct Voice Live SDK lists Python, C#, Java, and JavaScript/TypeScript in its [SDK overview](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-sdk). Check the selected package version and feature support in its own reference and release notes.

The older [FAQ](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-faq) labels Java and JavaScript preview, while the SDK overview lists them without status labels. That omission does not establish GA.

### WebSocket and WebRTC

The [WebRTC guide](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-webrtc) describes WebSocket or HTTP SDP signaling at `/voice-live/realtime/calls`, then RTP media tracks. A WebSocket signaling channel can remain open for controls and tools; a data channel can carry nonaudio events. HTTP signaling closes after exchanging SDP.

The guide's claim of a noticeably better experience than WebSocket is a vendor statement, not an end-to-end benchmark.

The [2026-07-15 API reference](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-api-reference-2026-07-15) explicitly says Voice Live WebRTC remains **preview**, despite the how-to's unqualified recommendation. The WebRTC guide also says it uses global standard deployments and routes to the nearest region.

Validate the data-processing implications and network paths before selecting it. Do not infer that a direct Voice Live WebRTC example applies unchanged to the GPT-Live agent endpoint.

Keep resource keys out of browser code, URLs, logs, and recordings. The WebRTC guide proposes a trusted backend for HTTP signaling. Microsoft Entra bearer authentication is preferred where supported. Protect SDP, session and tool controls, and media paths. Validate enterprise firewall, DNS, ICE connectivity, proxy behavior, and fallback in the actual network.

### Formats, echo, and playback

- The [Voice Live how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to) documents input sampling rates of 16 kHz and 24 kHz, with 24 kHz as its stated default. The [migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live) shows agent format objects such as `{"type":"audio/pcm","rate":24000}`.

- Match the client, API version, channel, and format in both directions.
- The [GPT-Live agent guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/gpt-live-integration) uses one `audio.format` for both directions: PCM at 16 or 24 kHz, or G.711 `audio/pcmu` or `audio/pcma` at 8 kHz. It defaults to 24-kHz PCM. Only built-in GPT-Live voices are supported.
- [SIP outbound](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels-sip) lists `g722`, `pcmu`, `pcma`, `opus`, and `amr-wb`; its default order is `g722,pcmu,pcma`. These are SIP negotiation options, not a promise that every client API accepts those codecs directly.
- The default server echo reference assumes prompt playback. The [Voice Live how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to) says playback delayed more than two seconds can impair that echo cancellation.

- Version `2026-07-15` adds client-reference AEC: PCM16, `reference_source: client`, `channels: 2`, with interleaved microphone then actual playback-reference samples. Those format settings cannot change during the session.
- Measure resampling, codec conversion, packetization, jitter buffering, device playback, and capture separately. A first received audio packet is not proof of first sound at the speaker.

## Turn-taking, naturalness, and tools

The [Voice Live how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to) describes `server_vad` and semantic modes. Voice activity detection (VAD) detects speech boundaries. The documented direct-session default `silence_duration_ms` is 500 ms; `threshold` defaults to 0.5. Defaults and supported properties vary by API and protocol.

Do not copy direct-session defaults into every voice-agent definition.

**Recommended tuning:** Start from the effective configuration. Test one variable at a time. Increase the end-of-speech wait for hesitant speech, numbers, and mid-sentence pauses; reduce it only if premature turn endings remain acceptable. Evaluate semantic detection when pauses carry meaning. A shorter wait can improve apparent speed but increase false cuts.

Track both outcomes, including false barge-in caused by echo or background speakers.

For realtime voice agents, the [best-practice guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-best-practice) recommends short spoken answers, one question at a time, explicit recovery, and keeping `interrupt_response` enabled.

Test yes/no answers, single digits, accents, low volume, silence, background speech, and interruptions at the beginning, middle, and end of replies.

Keep a small, well-described tool inventory. Native function schemas do not execute functions by themselves: the live client must handle function-call events and return results. MCP and toolbox access depend on model, region, connection, and identity.

Return compact results, set timeouts, handle failures aloud, make side effects idempotent, and require confirmation for consequential actions. See [migration tool mapping](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live).

Use an interim response only to communicate waiting, not to imply that an action succeeded. The [best-practice guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-best-practice) documents a default `latency_threshold_ms` of 2000 ms and recommends static fillers when possible.

A filler can reduce perceived silence without improving the actual completion time; measure both first filler and first substantive answer.

For realtime interruptions, stop or clear queued playback and keep conversation context aligned with what was heard. The [connected-agent guide](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-agent-integration) notes that text history can diverge from playback; its linked auto-truncation feature is preview.

Verify actual truncation and client buffering instead of assuming that stopping model generation stops the speaker immediately.

## Telephony and channels

The [phone-channel guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels) documents inbound bindings and outbound call jobs for Teams Phone extensibility and Twilio. A binding routes inbound calls; outbound jobs do not require one. A submitted job is not proof that a call connected.

```text
Teams number -> resource account -> Azure Communication Services
             -> Event Grid incoming-call event -> Foundry binding -> voice agent

Twilio number -> Twilio project connection -> Foundry binding -> voice agent

Existing SIP trunk/SBC -> preview SIP connection and binding -> voice agent
```

Teams requires the documented tenant, resource-account, Communication Services, and inbound Event Grid setup. Twilio uses a project connection and a voice-capable number, not Communication Services or Event Grid. Creating a Twilio binding changes that number's voice URL and status callback. Record the old routing and use a controlled number for tests.

Direct [SIP is preview](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels-sip). At the check date, inbound is listed for East US 2, France Central, Southeast Asia, Sweden Central, and West US; outbound is listed for Southeast Asia. Inbound uses `SipInbound`; outbound uses `SipOutbound`, a published agent, a call job, and an idempotency key.

The guide requires SIP over TLS and outbound non-ICE SDES-SRTP. Check current availability and provider compatibility.

The phone-channel and SIP guides say these paths are not currently supported in network-isolated projects, including VNet injection or disabled public network access.

The [accelerator](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-telephony) is a separate application-managed alternative using Communication Services or provider media connectors; its SIP through a provider is not the same as direct Foundry SIP.

Caller ID is not proof of identity. Validate authentication, callback integrity, phone-number ownership, transfer behavior, DTMF requirements, consent, retries, and billing with the chosen provider. A browser avatar is not a telephone capability. See [voice-agent best practices](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-best-practice).

## Identity, privacy, safety, and networking

### Identity and data

- For direct Voice Live, the [authentication guide](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to) recommends Microsoft Entra and lists `Cognitive Services User` and `Foundry User` for its keyless flow. Use `https://ai.azure.com/.default` or the documented legacy scope. Apply roles only at necessary scopes.
- A cross-resource connected text agent requires the Voice Live resource's managed identity to have the documented access to the target. For every tool, record the caller, project, agent, or connection identity that accesses the dependency. See [agent integration](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-agent-integration).
- The [voice configuration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-voice-agent) says `store` defaults to `false`; enabling it persists transcript, event timeline, and raw audio. Session overrides exist. Review consent, retention, access, deletion, and data-subject obligations before enabling it.
- Tracing and conversation storage are separate. [Voice observability](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-observability) says transcript and audio-reference capture is off by default. Application Insights contains telemetry references, not the audio itself. Trace readers and protected-table readers need their respective permissions.
- The [best-practice guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-best-practice) warns that recordings are not currently copied to bring-your-own storage restricted to a private endpoint; recordings remain available through service-managed storage endpoints. Verify whether this satisfies the data policy.
- [Speech regions](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions?tabs=voice-live#regions) explicitly treats Voice Live as an exception to simple resource-region assumptions: recognition, HD voice, and model inference can have different processing scopes. Check the exact model, deployment, speech feature, resource region, and provider.

### Content safety and authorization

Use identity verification before disclosure and require explicit confirmation before consequential actions. Apply authorization in the application or tool, not only in a prompt, handoff condition, or caller ID. Test prompt injection, retrieval permissions, bad tool arguments, attempted duplicate actions, and failed or unavailable handoff.

The [voice-agent configuration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-voice-agent) says synchronous output filtering can delay streamed text for cascaded models. Where supported and permitted, asynchronous filtering can release text sooner, but a delayed violation signal can arrive *after speech is heard*. Spoken content cannot be recalled.

Use synchronous moderation if policy requires a check before any output; measure its impact rather than silently removing a safety control.

Provider and deployment support differs. The same guide warns not to assume the Azure OpenAI filtering configuration applies to other providers, or that managed compute includes the required filtering. The older [Voice Live FAQ](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-faq) describes restrictions for direct managed Voice Live filtering.

Do not generalize those restrictions to every Foundry voice-agent deployment.

### Network design

[Foundry private networking](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks) separates provisioning identities, runtime identities, private endpoints, DNS, delegated subnets, and access to dependent services. Private resource access still needs authorization.

Validate the precise voice, model, tool, telephony, storage, and telemetry flows; a private Foundry project does not imply that every external channel works.

For WebRTC, the cited global routing limitation requires a separate data-residency review. For Teams, Twilio, and SIP, apply the network-isolation restrictions above. Test connection setup, loss, jitter, reconnect, DNS, and firewall behavior from representative client networks.

## Measurement and diagnosis

### Define the clocks before collecting results

Use a monotonic clock within each device or process. Correlate client session and turn IDs with server traces and provider call IDs. Do not subtract timestamps from different machines unless clock synchronization error is measured. Record version, model, voice, agent path, region, transport, device, codec, concurrency, prompts, tool calls, and feature flags with each run.

| Marker | Meaning and measurement |
| --- | --- |
| `t0` | Last audible user speech sample, measured from the recorded input or a controlled test signal. |
| `t1` | Service detects end of user speech. Compare against `t0` only with aligned clocks or a calibrated shared timeline. |
| `t2` | First generated model text, where that stage exists. Native audio models may not expose an equivalent. |
| `t3` | First substantive audio emitted or received by the client. Record whether a filler preceded it. |
| `t4` | First substantive audio presented by the playback device. Prefer calibrated loopback or acoustic capture; a queued buffer or callback alone is an approximation. |
| `t5` | Last audible response sample or confirmed task completion, as applicable. |

Report `t4 - t0` as **end-of-user-speech to first audible substantive response**. Also report `t3 - t0`, `t4 - t3` when measured on the same aligned timeline, end-of-speech detection delay, first filler, and completion time. Streaming stages overlap, so adding individual span durations can double-count work. Separately report connection setup and cold versus warm sessions.

The [voice observability page](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-observability) describes an overall latency chart measured from the end of VAD to first agent audio, plus model, STT, and TTS charts. Its summary card describes average time to first audio from the *start* of a caller turn.

These are different documented start points; validate the actual metric definition before comparing them. Neither establishes when the device played sound.

### Instrument the path

1. For a Foundry voice agent, connect Application Insights and open the trace's trajectory waterfall. Inspect VAD, recognition, model, tool, synthesis, and output spans where present. [Voice traces](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-observability) represent a conversation; voice traces do not have a Responses API `response_id`.
1. For direct or text-agent Voice Live integration, use [Voice Live SDK OpenTelemetry](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-live-telemetry) for `connect`, `send`, and `recv`, plus application and text-agent traces. These spans do not by themselves establish service pipeline timing or audible playback.
1. Add client markers for capture, send, first received audio, buffer enqueue, playback start, playback stop, and interruption. Add provider-side call setup and media markers for telephony, if available.
1. Enable content capture only for an approved, controlled dataset. Do not put credentials, account identifiers, or raw audio into ordinary logs. Document trace sampling and missing spans.
1. Separate `429` throttles, connection failures, tool timeouts, no-input turns, client aborts, and incomplete playback from successful-turn latency. A missing sample or `NaN` is not zero.

### Repeatable comparison experiment

1. Define the decision and acceptance criteria before the test: first audible substantive response, task success, false interruption, speech quality, safety, and cost. Set targets from business needs; Microsoft documentation does not supply universal targets here.
1. Create a consented test corpus with short and long utterances, names, numbers, pauses, silence, accents, noisy rooms, speakers and headsets, and representative phone audio. Include simple answers, retrieval, slow and failed tools, confirmation, and human handoff.
1. Select comparable paths: direct model, connected text agent, and voice agent where relevant. Match the model family, region, voice, prompt intent, tool logic, audio format, transport, and safety policy as far as each path permits. Record unavoidable differences rather than claiming a perfectly controlled comparison.
1. Warm the systems consistently, then run separate cold-start and warm-session tests. Randomize scenario and path order. Repeat each case enough to show variation, including expected peak concurrency and a gradual load ramp. Record sample counts and excluded failures.
1. Capture input and output with a common clock or calibrated loopback. Mark `t0` and `t4`; use trace stages to explain, not substitute for, audible latency. Distinguish an interim phrase from the answer and count interruptions that clip queued audio.
1. Summarize median, p95, and p99 with sample counts and uncertainty appropriate to the sample. Segment by path, model, tool/no-tool, region, device, transport, and load. Include failure and timeout rates rather than excluding them silently.
1. Change one factor per experiment: for example VAD wait, model, regional deployment, output length, tool payload, playback buffer, or filtering mode. Retest quality and safety. Preserve the original baseline and roll back a harmful change.
1. Review human-rated pronunciation, prosody, turn timing, task completion, recovery, and interruption. Compare these with transcript-based evaluations. Do not infer acoustic quality from text-only scores.

### Diagnose without assuming a root cause

| Evidence pattern | Investigation | Possible action to test |
| --- | --- | --- |
| Late service VAD after the caller stops | Check silence threshold, semantic detection, background noise, capture buffering, and real speech ending. | Tune one VAD parameter and compare false cuts and wait time. |
| VAD is timely but first model output is late | Compare model TTFT, prompt and retrieval size, deployment location, capacity, filtering, and concurrent load. | Reduce unnecessary context or compare a compatible model/deployment under the same test. |
| Delay appears only on tool turns | Examine tool span, network, authorization, retries, payload size, and external dependency. | Reduce payload, apply a timeout, add safe progress messaging, or improve the dependency. |
| First server audio is timely but playback is late | Inspect network, jitter buffer, decode, resampling, audio queue, and device timing. | Reduce excessive buffering only after testing loss and audio stability. |
| Agent speaks over a caller or responds to its own voice | Inspect echo reference, playback delay, VAD, noise, and cancellation. | Test headset, AEC reference, and interruption settings with representative devices. |
| Delay or errors increase at load | Inspect shared new connections per minute, model capacity, 429s, provider limits, and tool saturation. | Ramp load, retry safely, request applicable quota, or size the bottleneck. |

These are hypotheses, not diagnoses. The [configuration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-voice-agent) recommends comparing nearby regional or Data Zone deployments with Global rather than assuming one is faster. Data Zone can span regions.

## Quotas, availability, and cost

The [Speech quota page](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-services-quotas-and-limits) lists standard Voice Live and voice-agent defaults of 100 new connections per minute per resource and a maximum session length of 60 minutes. New connections per minute is not the number of concurrent sessions.

The page says the connection quota is adjustable and changing it also adjusts the token limit. Check actual assigned quota and request increases through the documented process.

The older [Voice Live FAQ](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-faq) cites 100,000 tokens per minute per resource; the newer quota table emphasizes new connections and says token limits change with that quota. Do not assume the FAQ number is your effective quota.

The [monitoring guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-observability) says new-connection quota is shared across agents in the resource; its concurrent-session chart shows usage, not a quota.

Check three separate matrices: [agent regions](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/limits-quotas-regions), [Voice Live model and speech processing scopes](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/regions?tabs=voice-live#regions), and the chosen channel or tool.

As a dated example, the agent matrix lists Australia East as voice-agent capable but Poland Central and Spain Central as not voice-agent capable. That does not prove a specific model, voice, private network, or channel is available there.

The [voice-agent pricing guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-pricing) identifies audio tokens, model hosting, session duration, tools, avatars, and stored audio as cost drivers. A self-deployed model is billed through its deployment, while speech and voice-agent features can still incur charges.

Use current [Foundry pricing](https://azure.microsoft.com/pricing/details/ai-foundry/) and applicable provider rates; do not assume flat per-call pricing.

Direct [Voice Live pricing](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live#pricing) is model-tiered and accounts for text, native or Azure Speech audio, cached context, and optional custom training, hosting, or avatars. The document gives illustrative audio token rates, not a guaranteed invoice estimate.

GPT-Live's [cost model](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/gpt-live) separates the voice session from backend work and describes a WebRTC minimum billable duration for the direct API. Verify applicability to the specific agent channel and contract.

Trace estimated cost is a diagnostic estimate, not the invoice. Include telephony minutes and numbers, model capacity, storage, monitoring ingestion and retention, retrieval, tools, and retries in the total. Forecast a distribution of call lengths and tool rates; validate against Cost Management.

## Migration and rollout

The [migration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live) says to create a *new* voice agent; an existing text agent cannot change interaction mode. It is separate from Agent Service classic-to-new migration.

1. Inventory the source text agent and all Voice Live metadata fragments, client `session.update` overrides, greeting logic, audio formats, interruption behavior, identities, and dependent services.
1. Create a separate `kind: voice` version. Select the compatible managed or self-deployed model and adapt instructions for spoken interaction. Do not assume conversation history, tools, or connections are copied.
1. Map old settings to `audio.input`, `audio.output`, `greeting`, and `interim_response` using the [field mapping](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live). In particular, migrate legacy `pcm16` to the supported format object and avoid duplicating a client-generated greeting.
1. Reconnect functions, MCP, toolboxes, and knowledge with appropriate identity and confirmation. Alternatively, keep the original prompt or hosted agent as a same-project delegate for selected tasks. Verify exact tool support and permissions.
1. Update the client endpoint and event handling for the chosen protocol. GPT-Live uses different routes and events. Test interruptions, speech actually heard, action state, failures, retries, and phone routing.
1. Compare equivalent workloads using the experiment above. Test a specific version before routing production traffic. Retain the old path and a tested rollback; monitor real outcomes, safety, quota, and cost.

## Source-date and conflict register

Dates below are dates displayed in page metadata when checked on 2026-12-01, not proof that a feature changed on that date.

| Topic | What the sources say | Practical interpretation |
| --- | --- | --- |
| Voice-agent status | [Agent overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview), dated 2026-10-26, and [configuration guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-voice-agent), dated 2026-11-19, say voice agents are GA with preview features. The [accelerator page](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-telephony), dated 2026-10-08, calls voice agents preview. | Use the newer feature-specific status as guidance, but check the actual feature and contract. Do not treat all subfeatures as GA. |
| SIP | The [older Voice Live FAQ](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-faq), dated 2026-03-31, says SIP is unsupported. The [agent overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) says direct SIP is not a supported customer flow, while the [SIP guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/voice-agent-telephony-channels-sip), dated 2026-11-11, documents a limited preview. | These sources cover different surfaces and also conflict on current portal support. Treat direct Foundry SIP as a restricted preview; confirm availability with Microsoft before relying on it. Do not infer direct Voice Live SIP support. |
| WebRTC | The [WebRTC how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-webrtc), dated 2026-09-29, recommends it without a preview label. The [2026-07-15 API reference](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-api-reference-2026-07-15), dated 2026-10-27, explicitly says WebRTC is preview. | Treat Voice Live WebRTC as preview pending current confirmation. |
| Evaluation | The [agent overview](https://learn.microsoft.com/en-us/azure/foundry/agents/overview) says simulated-conversation evaluation is not currently supported for voice. The [voice observability guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-observability), dated 2026-11-11, describes simulation-based evaluation and marks voice monitoring and evaluation preview. | Treat support as conflicting and preview. Verify the exact workflow and portal in the target project. |
| API versions | The [direct how-to](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to) shows `2026-04-10`, the [agent integration sample](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-agent-integration) shows `2026-01-01-preview`, and the [later reference](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-api-reference-2026-07-15) documents `2026-07-15`. | Different samples and feature contracts use different versions. Pin and test one supported combination; do not assume the sample version is the latest or all features are equivalent. |
| SDK maturity | The [FAQ](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-faq) labels Java and JavaScript preview; the [SDK overview](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-sdk), dated 2026-04-28, lists them without maturity labels. | Check the exact package and feature release status; the omission is not a GA announcement. |
| Metric timing | The [voice observability guide](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-observability) uses caller-turn start for its summary metric and VAD end for its overall latency chart. | Record the metric origin and measure first playback locally before comparing values. |

Other unknowns include partner-specific network route, client buffering, model capacity, tool latency, effective quotas, language quality, residency, and total cost. No official source reviewed supplies a workload-matched benchmark that settles the architecture decision.

## Official reference and sample index

- [Voice Live direct quickstart](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-quickstart): direct model, playground, and client examples.
- [Voice Live with Foundry text-agent quickstart](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-agents-quickstart): existing text-agent integration and metadata configuration.
- [Foundry voice-agent quickstart](https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/prompt-voice-agent): portal, templates, SDK, and CLI starting paths.
- [Voice-agent configuration](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/configure-voice-agent): definitions, model deployment choices, audio, tools, and safety.
- [GPT-Live integration](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/gpt-live-integration): preview configuration, client events, and delegation choices.
- [Delegate subagent guide](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/use-delegate-subagent-voice-agent) and [subagent comparison](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-subagents): separate specialists and preview inline handoffs.
- [Hosted conversation engine](https://learn.microsoft.com/en-us/azure/foundry/how-to/voice-first-with-hosted-agent) and [hosted raw-audio agent](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/build-voice-agent): distinct hosted integration contracts and linked samples.
- [Microsoft voice-agent samples](https://github.com/microsoft/voice-agent): official examples and local playground; validate their version and preview dependencies against the current documentation.
- [Call center accelerator](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-telephony): official reference solution for application-managed telephony, not a substitute for the native channel documentation.
- [Voice-agent observability](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-observability), [Voice Live SDK telemetry](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-live-telemetry), and [Speech release notes](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/releasenotes): operations and change tracking.
