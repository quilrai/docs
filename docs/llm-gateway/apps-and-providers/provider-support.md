---
sidebar_position: 3
sidebar_label: "Provider support matrix"
sidebar_custom_props:
  badge: new
  icon: Handshake
description: "Supported LLM providers (OpenAI, Anthropic, Azure, Bedrock, Vertex AI, xAI, Mistral, Cerebras, Groq, DeepInfra, Together AI, Meta, Perplexity, TypeSafe, DeepSeek, Oracle OCI, Sarvam, Copilot Studio) and their capability matrix with credentials per provider (incl. Oracle OCI auth modes, rerank, embeddings, Realtime, Assistants), including Oracle gateway sign-in, provider-native models through OpenAI-compatible endpoints, and the Sarvam speech and text APIs, and decision models (Microsoft-Decision-1 on Azure AI Foundry and TypeSafe Jev) through the OpenAI Decisions and System One APIs, and the Mistral and xAI vendor routes (/mistral/v1/ocr, /mistral/v1/fim/completions, /xai/v1/responses, /xai/v1/images, videos and batches), and Groq (Chat Completions, native Responses, Whisper speech to text and translation, Orpheus text to speech), and Perplexity (Agent API on the Responses route, the Orchestrator on Chat Completions, Responses and Anthropic Messages, pplx-decider decision models, pplx-embed embeddings), and DeepInfra (Chat Completions and embeddings on open models), and Together AI (Chat Completions on open models), and Meta (Muse models on Chat Completions, Responses and Anthropic Messages, and Muse Image)."
aliases: [mistral, mistral ai, xai, grok, codestral, voxtral, grok imagine, typesafe, jev, system one, perplexity, sonar, agent api, perplexity orchestrator, perplexity_orchestrator, perplexity/auto, pplx-decider, pplx-embed, meta, muse, muse spark, muse ember, muse wonder, muse image]
---

# Provider Support

Every provider type, the gateway endpoints it serves, and the credentials it needs. Provider support is the same in the V1 and V2 consoles.

You add a provider to an app in **Create App** or in the app's **LLM Providers** section. In the V2 console you can also add it once in **Settings > AI Gateway > Models** and link it to many apps (see [Providers and Models](./providers-and-models)). Your code always authenticates with a Quilr key; provider credentials never leave the gateway.

## Capability matrix

One row per provider type. The type is what you select in the console and what you pass as `X-Provider-Name`.

✓ means the provider serves that API natively. ↻ means the gateway reaches it from that API by [any-to-any formats](../api-reference/any-to-any-formats): an endpoint switch on the same credential, a built-in adapter, or two-way translation. Soon means coming soon.

| Provider type | Provider | Chat | Messages | Responses | Assistants | Realtime | Embeddings | Rerank | Speech | List models |
|---------------|----------|:----:|:--------:|:---------:|:----------:|:--------:|:----------:|:------:|:------:|:-----------:|
| `openai` | OpenAI | ✓ | ↻ | ✓ | - | - | ✓ | - | ✓ | ✓ |
| `openai_responses` | OpenAI | ✓ | ↻ | ✓ | - | - | - | - | - | ✓ |
| `openai_assistants` | OpenAI | - | - | - | ✓ | - | - | - | - | ✓ |
| `openai_realtime` | OpenAI | - | - | - | - | ✓ | - | - | - | ✓ |
| `azureopenai` | Azure OpenAI | ✓ | ↻ | ✓ | - | - | ✓ | - | ✓ | ✓ |
| `openai_responses_azure` | Azure OpenAI | ✓ | ↻ | ✓ | - | - | - | - | - | ✓ |
| `openai_assistants_azure` | Azure OpenAI | - | - | - | ✓ | - | - | - | - | ✓ |
| `openai_realtime_azure` | Azure OpenAI | - | - | - | - | ✓ | - | - | - | ✓ |
| `anthropic` | Anthropic (OpenAI-compatible) | ✓ | ✓ | ↻ | - | - | - | - | - | ✓ |
| `anthropic_messages` | Anthropic | ↻ | ✓ | ↻ | - | - | - | - | - | ✓ |
| `anthropic_messages_bedrock` | Anthropic on AWS Bedrock | ↻ | ✓ | ↻ | - | - | - | - | - | ✓ |
| `anthropic_messages_azure` | Anthropic on Azure AI Foundry | ↻ | ✓ | ↻ | - | - | - | - | - | ✓ |
| `bedrock` | AWS Bedrock (Converse, boto3 runtime) | ✓ | ✓ | ✓ | - | - | - | - | - | ✓ |
| `bedrock_embeddings` | AWS Bedrock | - | - | - | - | - | ✓ | - | - | ✓ |
| `bedrock_rerank` | AWS Bedrock | - | - | - | - | - | - | ✓ | - | ✓ |
| `vertex_ai` | Google Vertex AI | ↻ | ↻ | ↻ | - | - | - | - | - | ✓ |
| `gemini_chatcompletions` | Google Gemini API (OpenAI-compatible) | ✓ | ↻ | ↻ | - | - | - | - | - | ✓ |
| `deepseek` | DeepSeek | ✓ | ↻ | ↻ | - | - | - | - | - | ✓ |
| `xai` | xAI | ✓ | ↻ | ↻ | - | - | - | - | - | ✓ |
| `xai_responses` | xAI | ↻ | ↻ | ✓ | - | - | - | - | - | ✓ |
| `mistral` | Mistral | ✓ | ↻ | ↻ | - | - | ✓ | - | ✓ | ✓ |
| `cerebras` | Cerebras | ✓ | ↻ | ↻ | - | - | - | - | - | ✓ |
| `groq` | Groq | ✓ | ↻ | ✓ | - | - | - | - | ✓ | ✓ |
| `deepinfra` | DeepInfra | ✓ | ↻ | ↻ | - | - | ✓ | - | - | ✓ |
| `together_ai` | Together AI | ✓ | ↻ | ↻ | - | - | ✓ | ✓ | ✓ | ✓ |
| `meta` | Meta | ✓ | ↻ | ✓ | - | - | - | - | - | ✓ |
| `perplexity` | Perplexity (Agent API) | ↻ | ↻ | ✓ | - | - | ✓ | - | - | ✓ |
| `perplexity_orchestrator` | Perplexity (Orchestrator) | ✓ | ↻ | ✓ | - | - | - | - | - | ✓ |
| `cohere` | Cohere | ✓ | ↻ | ↻ | - | - | ✓ | ✓ | ✓ | ✓ |
| `typesafe` | TypeSafe (decision models only) | - | - | - | - | - | - | - | - | ✓ |
| `oracle` | Oracle OCI Generative AI | ✓ | Soon | Soon | - | - | - | - | - | Manual |
| `oracle_responses` | Oracle OCI Generative AI | Soon | Soon | ✓ | - | - | - | - | - | Manual |
| `sarvam` | Sarvam | ✓ | Soon | Soon | - | - | - | - | ✓ | ✓ |
| `elevenlabs` | ElevenLabs (speech only) | - | - | - | - | - | - | - | ✓ | ✓ |
| `cohere_rerank` | Cohere | - | - | - | - | - | - | ✓ | - | ✓ |
| `jina_rerank` | Jina | - | - | - | - | - | - | ✓ | - | ✓ |
| `voyage_rerank` | Voyage | - | - | - | - | - | - | ✓ | - | ✓ |
| `general` | Custom endpoint (vLLM, Ollama, LiteLLM, any OpenAI-compatible URL) | ✓ | ↻ | ✓ | - | - | ✓ | - | - | ✓ |
| `general_rerank` | Custom endpoint with a Cohere-shaped `/rerank` | - | - | - | - | - | - | ✓ | - | ✓ |
| `quilr_sdk` | QuilrAI SDK (guardrails only, no upstream) | - | - | - | - | - | - | - | - | - |
| `copilot_studio` | Microsoft Copilot Studio (guardrails only) | - | - | - | - | - | - | - | - | - |

- **Gemini generateContent and Bedrock Converse / InvokeModel** clients reach the same conversational providers. The [format explorer](../api-reference/any-to-any-formats#format-explorer) shows how each client format reaches each provider, model by model.
- **Chat** on `vertex_ai` and the `anthropic_messages*` types uses the built-in adapters described in [Chat Completions adapters](../api-reference/any-to-any-formats#chat-completions-adapters).
- **Speech** on `mistral` is transcription only. xAI and Mistral also serve the extra APIs in [xAI and Mistral](#xai-and-mistral). Cerebras is described in [Cerebras](#cerebras), Groq in [Groq](#groq), DeepInfra in [DeepInfra](#deepinfra), Together AI in [Together AI](#together-ai), Meta in [Meta](#meta), Perplexity and its Orchestrator in [Perplexity](#perplexity), Cohere in [Cohere](#cohere), and ElevenLabs in [ElevenLabs](#elevenlabs). **Speech** on `cohere` is transcription only.
- `bedrock` also serves native Bedrock Runtime calls from boto3. `vertex_ai` also serves the native Vertex AI routes.
- **Speech** is text-to-speech and speech-to-text. Sarvam also serves translation, transliteration and language detection.
- **Manual**: enter Oracle model IDs yourself.
- **Endpoint families:** moderations, images, completions (FIM), files, batches and videos are served for several of these types. See [Endpoint families](#endpoint-families). Mistral, xAI, Cohere and Meta also have vendor routes ([Mistral and xAI](#vendor-routes), [Cohere](#cohere-routes), [Meta](#meta)).
- `azureopenai` also serves Microsoft-Decision-1 deployments on the decision routes, `perplexity` serves its `pplx-decider` models there, and `typesafe` serves only those routes. See [Decision models](#decision-models).
- `azureopenai` also serves Mistral Document AI deployments on Azure AI Foundry for document OCR, and Claude deployments there use `anthropic_messages_azure`. See [Azure AI Foundry models](#azure-ai-foundry-models).
- **QuilrAI-provided models** back an app through a `general` provider with base URL `https://models.quilrai.dev/v1`. Direct integration is coming soon. See [QuilrAI-Provided Models](./providers-and-models).

## Endpoints

Combine a [regional base URL](../get-started/integration-guide#region) with a path below.

| Surface | Path | Auth |
|---------|------|------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | `Authorization: Bearer <Quilr key>` |
| Embeddings | `/openai_compatible/v1/embeddings` | `Authorization: Bearer <Quilr key>` |
| Speech | `/openai_compatible/v1/audio/speech`, `/audio/transcriptions`, `/audio/translations` | `Authorization: Bearer <Quilr key>` |
| Endpoint families | `/openai_compatible/v1/moderations`, `/images/*`, `/completions`, `/files`, `/batches`, `/videos` | `Authorization: Bearer <Quilr key>` |
| Mistral vendor routes | `/mistral/v1/ocr`, `/mistral/v1/fim/completions` | `Authorization: Bearer <Quilr key>` |
| xAI vendor routes | `/xai/v1/responses`, `/xai/v1/images/*`, `/xai/v1/videos/*`, `/xai/v1/batches/*` | `Authorization: Bearer <Quilr key>` |
| Meta vendor route | `/meta/v1/responses` | `Authorization: Bearer <Quilr key>` |
| Cohere vendor routes | `/cohere/v2/embed`, `/cohere/v2/rerank`, `/cohere/v2/parse`, `/cohere/v1/tokenize`, `/cohere/v1/detokenize`, `/cohere/v2/batches/*`, `/cohere/v1/embed-jobs/*`, `/cohere/v1/datasets/*` | `Authorization: Bearer <Quilr key>` |
| Anthropic Messages | `/anthropic_messages/v1/messages` | `x-api-key: <Quilr key>` |
| Responses | `/openai_responses/v1/responses` | `Authorization: Bearer <Quilr key>` |
| Assistants | `/openai_assistants/` | `Authorization: Bearer <Quilr key>` |
| Realtime | `wss://<base>/openai_realtime/v1/realtime` | `Authorization: Bearer <Quilr key>` |
| Bedrock Runtime (boto3) | `/bedrock-runtime/model/{model_id}/converse` and related operations | AWS SigV4 with the Quilr key |
| Vertex AI | `/vertex_ai/` | `Authorization: Bearer <Quilr key>` |
| Rerank | `/rerank/v2/rerank`, `/rerank/v1/rerank`, `/rerank/rerank` | `Authorization: Bearer <Quilr key>` |
| Sarvam native | `/sarvam/...` | `Authorization: Bearer <Quilr key>` |
| Decision models | `/openai_compatible/v1/decisions`, `/typesafe/v1/systemone` | `Authorization: Bearer <Quilr key>` |
| QuilrAI SDK | `/sdk/v1/check` | `Authorization: Bearer <Quilr key>` |
| Copilot Studio | `/copilot_studio/{Quilr key}` | Quilr key in the path |

## Credentials by provider

Every provider also has a **Provider label** and a **Models** list. Field names in code font are the API names used by the [Management APIs](../api-reference/providers-and-configuration-api). The auth option value goes in `auth_type` (Vertex AI, Oracle) or `aws_auth_mode` (AWS).

| Provider type | Auth option | Required | Optional | Where to set |
|---------------|-------------|----------|----------|--------------|
| `openai`, `anthropic_messages`, `sarvam` | API key | API key (`api_key`) | - | Console, API |
| `openai_responses`, `openai_assistants`, `openai_realtime` | API key | API key | Base URL (`base_url`, default OpenAI) | Console, API |
| `anthropic`, `gemini_chatcompletions`, `deepseek` | API key | API key | - | Console, API |
| `xai`, `xai_responses`, `mistral` | API key | API key | - (the endpoint is fixed: `https://api.x.ai/v1` or `https://api.mistral.ai/v1`) | Console, API |
| `cerebras` | API key | API key | - (the endpoint is fixed: `https://api.cerebras.ai/v1`) | Console, API |
| `groq` | API key | API key | - (the endpoint is fixed: `https://api.groq.com/openai/v1`) | Console, API |
| `deepinfra` | API key | API key | - (the endpoint is fixed: `https://api.deepinfra.com/v1/openai`) | Console, API |
| `together_ai` | API key | API key | - (the endpoint is fixed: `https://api.together.ai/v1`) | Console, API |
| `meta` | API key | API key | - (the endpoint is fixed: `https://api.meta.ai/v1`) | Console, API |
| `perplexity` | API key | API key | - (the endpoint is fixed: `https://api.perplexity.ai`) | Console, API |
| `perplexity_orchestrator` | API key (the same Perplexity key) | API key | - (the endpoint is fixed: `https://api.perplexity.ai/orchestrator/v1`) | Console, API |
| `cohere` | API key | API key | - (the endpoint is fixed: `https://api.cohere.com`) | Console, API |
| `elevenlabs` | API key | API key | Base URL (`base_url`): an ElevenLabs regional or data-residency host only (default `https://api.elevenlabs.io`) | Console (API key), API |
| `typesafe` | API key | API key | - (the endpoint is fixed: `https://api.typesafe.ai/v1`) | Console, API |
| `cohere_rerank`, `jina_rerank`, `voyage_rerank` | API key | API key | Base URL (default: the vendor's API) | Console, API |
| `azureopenai` | API key | API key, Azure endpoint (`azure_endpoint`) | Azure API version (`azure_api_version`, default `2024-10-21`; the consoles require it) | Console, API |
| `openai_responses_azure`, `openai_assistants_azure`, `openai_realtime_azure` | API key | API key, Azure endpoint | Azure API version (defaults `2025-03-01-preview`, `2024-05-01-preview`, `2025-04-01-preview`) | Console, API |
| `anthropic_messages_azure` | API key | API key, Base URL (the Azure AI Foundry base URL) | Anthropic version (`anthropic_version`, default `2023-06-01`) | Console, API |
| `general`, `general_rerank` | API key | API key, Base URL | - | Console, API |
| `bedrock`, `anthropic_messages_bedrock`, `bedrock_embeddings`, `bedrock_rerank` | Static credentials (`static`, default) | AWS access key (`aws_access_key`), AWS secret key (`aws_secret_key`) | AWS region (`aws_region`, default `us-east-1`), AWS session token (`aws_session_token`) | Console, API |
| same | Assume role (`assume_role`) | Role ARN (`aws_role_arn`), External ID (`aws_external_id`) | AWS region, Role session name (`aws_role_session_name`), Session duration (`aws_session_duration_seconds`, 900 to 43200, default 3600) | Console, API |
| `vertex_ai` | API key (`api_key`, default) | API key, GCP project ID (`gcp_project_id`) | GCP region (`gcp_region`, default `us-central1`) | Console, API |
| same | Service account (`service_account`) | Service account JSON (`service_account_json`) | GCP project ID (the consoles require it; the API falls back to the JSON's `project_id`), GCP region | Console, API |
| same | Express (`express`) | API key (Gemini API key; calls `generativelanguage.googleapis.com`, no project or region) | - | Management API only |
| same | Application Default Credentials (`adc`) | GCP project ID. Uses the gateway's own Google identity. | GCP region | Management API only |
| `oracle`, `oracle_responses` | API key (`api_key`, default) | API key | - | Console, API |
| same | Gateway user principal (`gateway_user_principal`) | No secret. See [Oracle OCI - Gateway Sign-In Setup](./oracle-oci). | - | Console, API |
| same | User principal (`user_principal`) | Tenancy OCID (`oci_tenancy_id`), User OCID (`oci_user_id`), Key fingerprint (`oci_fingerprint`), Private key (`oci_private_key`) | Private key passphrase (`oci_private_key_passphrase`) | Console, API |
| same | Session principal (`session_principal`) | Session token (`oci_session_token`), Private key | Private key passphrase | Console, API |
| same | Instance principal (`instance_principal`), Resource principal (`resource_principal`) | No secret | - | Console, API |
| `quilr_sdk`, `copilot_studio` | None | Label only | - | Console, API |

Rules that apply to every app:

- Every Oracle provider also needs the **OCI region** (`oci_region`) and **Generative AI project OCID** (`oci_project_id`). `oracle` also needs the **compartment OCID** (`oci_compartment_id`); it is optional for `oracle_responses`. Oracle does not accept `base_url`; the endpoint comes from the region.
- Fields from a different auth option are rejected (for example, AWS access keys with `assume_role`). Switching the auth option removes the old option's credentials.
- The Base URL and Azure API version overrides on Responses, Assistants, Realtime and rerank types are in the V1 console form. In the V2 console, set them through the Management APIs.
- Every model-serving provider needs at least one model. For Azure, the model ID is the deployment name.
- Labels may use letters, numbers, spaces, `_`, `.` and `-`, and must be unique within the app. `primary` is reserved.
- The consoles accept each provider type once per app. The API accepts several providers of the same type under different labels; select one with `provider_label`, since `provider` alone is then ambiguous.
- `quilr_sdk` and `copilot_studio` apps cannot add other providers.
- For a Bedrock IAM role, see [AWS Bedrock - Assume Role Setup](./aws-bedrock).
- Credentials not listed here (Azure Entra ID or managed identity, AWS default chain or web identity, OpenAI organization or project headers, custom upstream headers) are not supported.

### What the forms look like

![Azure OpenAI provider form with API key, Azure endpoint and Azure API version](/img/llm-gateway/ui/create-app-provider-azureopenai.png)

![Bedrock provider form with AWS authentication set to Static credentials and the Assume role option shown](/img/llm-gateway/ui/create-app-provider-bedrock-static.png)

![Bedrock credentials with AWS authentication set to Assume role: Role ARN, External ID, Role session name and Session duration](/img/llm-gateway/ui/create-app-provider-bedrock-assume-role.png)

![Google Vertex AI form with Vertex authentication set to Service account, GCP project ID, GCP region and Service account JSON](/img/llm-gateway/ui/models-add-provider-google-vertex-service-account.png)

![Custom endpoint form for the Rerank API with API key and Base URL](/img/llm-gateway/ui/models-add-provider-custom-endpoint.png)

## Chat Completions

`/openai_compatible/v1/chat/completions` works with OpenAI SDKs and OpenAI-compatible wrappers. Providers that already speak the OpenAI format (OpenAI, Azure OpenAI, Anthropic OpenAI-compatible, DeepSeek, Gemini, xAI, Mistral, Cerebras, Groq, Oracle, Sarvam, custom endpoints) get the request natively. `bedrock` (native Bedrock chat or Converse), `vertex_ai` (Gemini `generateContent`) and the `anthropic_messages*` types use the built-in [Chat Completions adapters](../api-reference/any-to-any-formats#chat-completions-adapters); every other provider is reached through [any-to-any formats](../api-reference/any-to-any-formats).

Sarvam serves only its chat models here. Its speech and text models use the [Sarvam routes](#sarvam-speech-and-text).

## Anthropic Messages

`/anthropic_messages/v1/messages` takes the native Anthropic request shape. Use it with the Anthropic SDKs and Claude Code. Served natively by `anthropic_messages`, `anthropic_messages_bedrock`, `anthropic_messages_azure`, `anthropic` and Claude models on `bedrock`; DeepSeek through its Anthropic-compatible endpoint. Every other conversational provider (for example GPT on Azure OpenAI) is reached through [any-to-any formats](../api-reference/any-to-any-formats).

### Claude Opus 5.6 and Sonnet 5.6 {#claude-opus-5-6}

Claude Opus 5.6 and Claude Sonnet 5.6 work on the same provider types as Claude Opus 5.5 and Sonnet 5.5. Select the model on the provider and send its name as usual.

| Provider type | Model name |
|---------------|------------|
| `anthropic_messages`, `anthropic` | `claude-opus-5-6`, `claude-sonnet-5-6` |
| `bedrock`, `anthropic_messages_bedrock` | An inference profile ID: `global.anthropic.claude-opus-5-6` or `us.anthropic.claude-opus-5-6` (for Sonnet, `global.anthropic.claude-sonnet-5-6` or `us.anthropic.claude-sonnet-5-6`) |
| `anthropic_messages_azure` | Your deployment name. Claude Opus 5.6 needs a deployment hosted on Anthropic; Claude Sonnet 5.6 also runs on one hosted on Azure. |

| Topic | Behavior |
|-------|----------|
| Cost | Same list prices as the 5.5 models, per million tokens. Opus 5.6: $4 input, $20 output, $0.20 cache read, cache writes $5 (5 minutes) and $8 (1 hour). Sonnet 5.6: $2 input, $10 output, $0.10 cache read, cache writes $2.50 and $4. Regional inference profiles on AWS Bedrock (such as `us.`) cost 1.1 times these prices. |
| Limits | 1 million tokens of context and up to 128,000 output tokens. |
| Thinking | Always on. Set the depth with `output_config.effort` (`low`, `medium`, `high`, `xhigh`, `max`; the default is `medium`). A thinking budget or `thinking: {"type": "disabled"}` on a native Messages request returns Anthropic's 400. When a translated request turns reasoning off, the gateway sends effort `low` instead, if the model name shows it is Claude Opus 5.6 or Sonnet 5.6 (a custom Azure deployment name may not). |
| Sampling | Anthropic rejects non-default `temperature`, `top_p` and `top_k`. Remove them from your requests. |
| Tool choice | Anthropic rejects a forced tool choice (`any` or a named tool) with a 400. Use `auto` and name the tool in the prompt. |
| Structured output | Claude can stop with `schema_enforcement_failed` when its output does not match your schema. Discard that response, run none of its tool calls, and send the request again. Anthropic Messages clients receive this stop reason as is. Chat Completions clients receive `content_filter`, and Responses clients receive `incomplete` with the reason `content_filter`. These models reject the `nullable` schema keyword. Use `"type": ["string", "null"]` instead, or for a field with `enum`, `anyOf` with the enum and `{"type": "null"}`. The gateway makes this change for you on translated requests, such as a Responses client calling Claude, when the model name shows it is Claude Opus 5.6 or Sonnet 5.6 (a custom Azure deployment name may not). Chat Completions on the `anthropic_messages*` types does not support structured output. |
| Conversation history | See [Edited conversation history](#edited-conversation-history). |
| AWS Bedrock | Served through the Bedrock Runtime endpoint only (InvokeModel and Converse). |
| Data retention | Claude Opus 5.6 needs 30-day data retention on your provider account. An Anthropic organization with zero data retention gets a 400 unless Anthropic has approved it for this model. Claude Sonnet 5.6 does not have this requirement. |

#### Edited conversation history {#edited-conversation-history}

Claude ties each `thinking` block to the exact conversation before it. If an earlier message changes and your client sends the `thinking` blocks back, Claude 5.6 refuses the request with a 400 (`The block is bound to a different conversation`). Request redaction can cause this: the provider received the redacted message, and your client later sends back its original copy.

When this happens and the request still has time left, the gateway sends it once more and lets Claude drop only the thinking blocks that no longer match. Your messages, text and tool calls stay as they are, and the refused request is not billed. The response then carries the header `x-quilr-thinking-dropped: prefix_mismatch`. If the second request also fails, you receive that error.

- To avoid most extra requests, send each assistant turn back exactly as you received it, and add new messages at the end instead of changing old ones. A conversation with a redacted message still needs the extra request on later turns while it sends those `thinking` blocks back.
- To receive Anthropic's 400 instead, set `thinking.block_binding.prefix_mismatch_behavior` to `error` in your request, with Anthropic's `thinking-binding-controls-2026-08-01` beta.

## AWS Bedrock Runtime (boto3)

Point a boto3 `bedrock-runtime` client at `https://guardrails-usa-2.quilr.ai/bedrock-runtime` (or your [region](../get-started/integration-guide#region)) and sign with the Quilr key as both access key ID and secret. Paths: `/model/{model_id}/converse`, `/converse-stream` and `/invoke` (also under `/bedrock-runtime/`).

| Operation | Coverage |
|-----------|----------|
| `converse` | Any selected model that supports Converse. Request and response guardrails. |
| `converse_stream` | Request guardrails; the event stream passes through unchanged. |
| `invoke_model` | Amazon Nova, Anthropic and OpenAI-style Bedrock models. Request and response guardrails. |
| `invoke_model_with_response_stream` | Returns `ValidationException`. |

Converse and Claude-body InvokeModel requests can also reach providers that are not on Bedrock (for example a Mistral or OpenAI model on the same app); see [any-to-any formats](../api-reference/any-to-any-formats#routing-across-formats). Only Bedrock Runtime is proxied, not the Bedrock control plane or Agent Runtime. See [AWS Bedrock - boto3 Runtime](./aws-bedrock).

## Vertex AI

`/vertex_ai/` accepts `generateContent` requests for Gemini models on the app, including multimodal and image-output models. Guardrails scan request text. When [attachment scanning](../protect/attachment-scanning) is enabled, supported inline images and documents can also be inspected using OCR, document text extraction and the enabled Image Risks. Remote file references are not downloaded for scanning. Audio, video and non-text model outputs are not content-scanned by this feature.

## Embeddings

`/openai_compatible/v1/embeddings` takes the OpenAI embeddings shape for `openai`, `azureopenai`, `mistral` (for example `mistral-embed`), `perplexity` (`pplx-embed-v1-0.6b`, `pplx-embed-v1-4b`, `pplx-embed-v2-context-0.6b`, `pplx-embed-v2-context-9b`; see [Perplexity embeddings](#perplexity-embeddings)), `cohere` (`embed-v4.0`, `embed-v5.0-pro`, the v3 models; see [Cohere](#cohere)), `deepinfra` (for example `BAAI/bge-m3`; see [DeepInfra](#deepinfra)), `together_ai` (see [Together AI](#together-ai)), `general` and `bedrock_embeddings` (Titan and Cohere Embed on Bedrock).

## Rerank

All three rerank paths take a Cohere-compatible body (`model`, `query`, `documents`, optional `top_n`, `return_documents`) and return a response in Cohere format. Guardrails scan `query` and `documents`. Responses are scores and indices, so they are not scanned. `bedrock_rerank` serves Cohere Rerank 3.5 and Amazon Rerank and uses the `bedrock:InvokeModel` permission. `cohere` and `cohere_rerank` are billed from Cohere's billed units: search units for Rerank 3 and 4, input tokens for Rerank 5.

## TTS & STT

`/openai_compatible/v1/audio/speech`, `/audio/transcriptions` and `/audio/translations` work with `openai`, `azureopenai`, `sarvam`, `groq` (Whisper and Orpheus models; see [Groq](#groq)) and `together_ai` (Whisper, Parakeet, Kokoro and other voices; see [Together AI](#together-ai)). `elevenlabs` serves `/audio/speech` and `/audio/transcriptions` (see [ElevenLabs](#elevenlabs)). `mistral` serves `/audio/transcriptions` only (Voxtral models, for example `voxtral-mini-latest`), and so does `cohere` (`cohere-transcribe-03-2026`; `language` is required). Azure deployments use the `/openai/deployments/{deployment}/` prefix. Gemini's transcription models use Google's own APIs instead; see [Gemini Transcribe](#gemini-transcribe).

On a Sarvam provider these routes adapt to Sarvam's APIs:

| OpenAI field | Sarvam field |
|--------------|--------------|
| `input` | `text` |
| `voice` | `speaker` |
| `speed` | `pace` |
| `response_format` | `output_audio_codec` (default MP3; `pcm` is raw linear16) |

Transcriptions accept `response_format` of `json`, `verbose_json` or `text`, and `timestamp_granularities[]=segment`. `model` is required.

These rules apply to every speech provider:

| Topic | Behavior |
|-------|----------|
| Billing | Text to speech is billed per character sent for character-priced models (`tts-1`, `tts-1-hd`, Orpheus, ElevenLabs, Bulbul). `gpt-4o-mini-tts` is billed from OpenAI's token usage when you request `stream_format: "sse"`; for binary audio OpenAI reports no usage, so the gateway estimates the tokens from the text and the audio's length and marks them estimated. Transcription is billed per second of audio: the duration the provider reports, or the uploaded file's measured length when it reports none (Groq, Sarvam, translations). `gpt-4o-*-transcribe` models are billed from their token usage; with `response_format` `text`, `srt` or `vtt` OpenAI returns no usage, so the gateway estimates the audio input tokens from the audio's length (10 per second) and marks them estimated. ElevenLabs reports what it billed on every call (credits, and on transcription the exact USD charge on your plan); the log keeps it, and when ElevenLabs reports the USD charge it is the request's cost (marked `provider_reported_cost`) unless you set your own model costs on the provider. |
| Budgets | Speech requests count toward request limits. Token and spend budgets do not charge them. |
| Request id | Every speech response carries `x-quilr-request-id`, the id of its request log entry. |
| Upload size | Audio uploads above 200 MB are refused with `413` and `attachment_too_large` before reaching the provider. Providers apply their own lower limits (25 MB for OpenAI-style APIs). |
| Errors | A provider failure carries `X-Quilr-Error-Source: upstream`, like every other route. On the ElevenLabs and Sarvam routes it also carries `X-Quilr-Error-Code` and `"source": "upstream"` in the error body, and the provider's own message is never echoed. A refusal by the gateway itself (for example `webhook=true` under guardrails) carries no upstream marker. |
| Guardrails | The text to speak and the returned transcript are scanned, and so is every text hint sent with the audio: a transcription `prompt` for every provider, and ElevenLabs `previous_text`, `next_text`, `keyterms` and `transcript_edit`. Each field is scanned in full and can block the request or be redacted before it is sent. When response guardrails apply, `stream=true` transcription is returned after the scan as one `transcript.text.delta` and the final `transcript.text.done` event. A redacted `verbose_json` transcript is returned without word timings, which would repeat the original text. |

### Gemini Transcribe

Google's speech-to-text models take audio and return text. They need a Gemini API key, and they do not use `/audio/transcriptions`.

| Model | Use | Provider type | How to call it | Price (per million tokens) |
|-------|-----|---------------|----------------|----------------------------|
| `gemini-transcribe-1` | A whole recording | `gemini_chatcompletions` | `generateContent` / `streamGenerateContent` at `/vertex_ai/v1/publishers/google/models/gemini-transcribe-1:generateContent`, or Chat Completions with an `input_audio` part | $1.25 audio input, $7.50 output |
| `gemini-transcribe-live-1` | Text while someone talks | `gemini_live` | Gemini Live session (`BidiGenerateContent`), `TEXT` responses only | $2.50 audio input, $15.00 output |

```bash
curl https://guardrails-usa-2.quilr.ai/vertex_ai/v1/publishers/google/models/gemini-transcribe-1:generateContent \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"contents": [{"role": "user", "parts": [{"inlineData": {"mimeType": "audio/wav", "data": "<base64 audio>"}}]}]}'
```

| Topic | Gemini Transcribe |
|-------|-------------------|
| Billing | Google counts audio as 25 tokens a second. Batch calls are billed from Google's reported usage. Google reports no usage on a Live transcription session, so the gateway estimates it from the PCM audio the client sent (25 tokens a second) and the final transcript of each turn, and marks it estimated in the log. This also applies to `gemini-3.5-transcribe-live`. |
| Live sessions | Send 16-bit PCM with its rate in `mimeType` (for example `audio/pcm;rate=16000`). A session that asks for `AUDIO` responses is closed by Google with 1007. |
| Vertex AI | Not supported yet: Vertex AI serves these models only in the `us` and `eu` multi-regions, which the `vertex_ai` provider type cannot use. |

## Gemini Image Models

`gemini-nano-banana-3` (and `gemini-nano-banana-2.1`) generate and edit images on a `vertex_ai` provider set to the `global` region, or on a paid Gemini API key. Enable the model on the provider before you call it.

| Feature | `imageConfig` value |
|---------|---------------------|
| Transparent background (PNG) | `"background": "TRANSPARENT"` |
| Layered SVG | `"task": "SVG_LAYERING"`; the answer holds `image/svg+xml` parts and a PNG preview, often 20 to 30 MB in total |
| Upscaling | `"task": "UPSCALE"` with the target `imageSize` |
| Size | `"imageSize": "1K"`, `"2K"` or `"4K"`; `"8K"` on `gemini-nano-banana-3` only |

With `generateContent` the fields go in `generationConfig.imageConfig`, exactly as in Google's API:

```bash
curl https://guardrails-usa-2.quilr.ai/vertex_ai/v1/publishers/google/models/gemini-nano-banana-3:generateContent \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"contents": [{"role": "user", "parts": [{"text": "A flat icon of a blue sailboat"}]}],
       "generationConfig": {"responseModalities": ["TEXT", "IMAGE"], "imageConfig": {"background": "TRANSPARENT"}}}'
```

With Chat Completions on a `vertex_ai` provider, send the same fields in `image_config`. The image comes back as a data URL in `choices[0].message.images[]`, or in `delta.images[]` when streaming:

```python
reply = client.chat.completions.create(
    model="gemini-nano-banana-3",
    messages=[{"role": "user", "content": "A flat icon of a blue sailboat"}],
    modalities=["text", "image"],
    extra_body={"image_config": {"aspect_ratio": "16:9", "image_size": "4K", "background": "transparent"}},
)
url = reply.choices[0].message.images[0]["image_url"]["url"]
```

| Topic | Gemini image models |
|-------|---------------------|
| Editing | Send the source image as an `image_url` part with a base64 data URL. To keep editing, send the previous assistant message back with its `images`. |
| Other client APIs | Anthropic Messages and OpenAI Responses clients do not receive the generated image. Use `generateContent` or Chat Completions. |
| Billing | `gemini-nano-banana-3`: $1.50 per million input tokens, $7.50 text and thinking output, $30 image output. An image is 1,120 tokens at 1K, 1,680 at 2K, 3,780 at 4K and 11,340 at 8K. Google Search grounding is billed per search query. |
| Unsupported | `temperature` is refused by the model with a `400`. |

## GPT-6.3 Astra

`gpt-6.3-astra` works on Chat Completions and on the Responses API (`openai` and `openai_responses` providers). Audio, video and persistent mode are Responses features.

| Feature | Request |
|---------|---------|
| Audio input | `{"type": "input_audio", "audio_url": "data:audio/mpeg;base64,..."}`, or `file_id` for an uploaded file |
| Video input | `{"type": "input_video_reference", "execution": "server", "file_id": "..."}` and `{"type": "video_read", "execution": "server"}` in `tools` |
| Persistent mode | `"background": true` and `"reasoning": {"experimental": {"persistent": {"deadline": "24h"}}}` and `{"type": "clock"}` in `tools`, without `reasoning.effort` |

| Topic | GPT-6.3 Astra |
|-------|---------------|
| Following a long run | `GET /openai_responses/v1/responses/{id}?stream=true&starting_after=<sequence number>` resumes the event stream. `GET` without `stream` returns the current status. |
| Guardrails | Audio sent as a data URL is checked by attachment scanning. Files given by id cannot be read by the gateway and follow the app's setting for unscannable attachments. The output of a background response is not scanned when it is fetched later. |
| Cost | $8 per million input tokens ($0.40 cached) and $40 output; above 272,000 input tokens $16 and $60. Priority is 2x. Flex and Ultrafast are not available. A background request is logged when it is submitted, with an estimated input cost; its final usage is not in the log yet. |
| Effort limits | Persistent mode has no effort setting. When a person's self-service profile limits reasoning effort below `max`, the request runs at that limit without persistent mode. |

## Sarvam Speech and Text

Native routes accept and return Sarvam's own formats. Auth: `Authorization: Bearer`, `api-key` or `api-subscription-key`, each with the Quilr key.

| Endpoint | Purpose | Models |
|----------|---------|--------|
| `/sarvam/text-to-speech` | Speech synthesis | `bulbul:v3` (default), `bulbul:v2` |
| `/sarvam/speech-to-text` | Transcription (`multipart/form-data`, one `file`) | `saaras:v3` (default), `saaras:v4` |
| `/sarvam/speech-to-text-translate` | Speech translation | `saaras:v3`, `saaras:v4` (both need `mode=translate`), `saaras:v2.5` |
| `/sarvam/translate` | Text translation | `mayura:v1` (default), `sarvam-translate:v1` |
| `/sarvam/transliterate` | Transliteration | `sarvam-transliterate` |
| `/sarvam/text-lid` | Language detection | `sarvam-text-lid` |

Chat models (`sarvam-105b`, `sarvam-105b-conversations`, and the beta `glm5.2`, `gemma4`, `deepseekv4-flash`) use the standard Chat Completions endpoint.

| Topic | Limit or behavior |
|-------|-------------------|
| Models | Enable every model and alias you call, including `sarvam-transliterate` and `sarvam-text-lid`. |
| Synthesis | `language_code` is required. `bulbul:v3`: 2500 characters, speaker `shubh`, 24000 Hz. `bulbul:v2`: 1500 characters, speaker `anushka`, 22050 Hz. |
| Recognition | Modes `transcribe`, `translate`, `verbatim`, `translit`, `codemix`. Segment timestamps only. Keep recordings under 30 seconds; bodies are capped at 25 MB. |
| Translation | `mayura:v1`: 11 languages, `auto` source, 1000 characters. `sarvam-translate:v1`: 23 languages, explicit source, 2000 characters. |
| Guardrails | Scan synthesized text, transcripts, text hints and translated output. Uploaded audio is forwarded unchanged and never logged. |
| Not covered | Embeddings, rerank, Responses, Realtime, batch and streaming speech. |

## Responses API

`/openai_responses/v1/responses` is a native passthrough for `openai`, `openai_responses`, `azureopenai`, `openai_responses_azure`, `xai_responses`, `oracle_responses`, `bedrock`, `groq`, `perplexity` (its Agent API), `perplexity_orchestrator`, `meta` and `general` endpoints that serve `/responses`; `xai` switches to xAI's Responses endpoint with the same key. Create, retrieve, cancel, delete and list input items are supported; Groq's Responses API and Perplexity's Orchestrator are stateless and Perplexity's Agent API serves no stored-response routes, so `groq`, `perplexity` and `perplexity_orchestrator` serve create only. Meta serves everything except listing input items, and `tool_choice` `none` goes to its Messages API (see [Meta](#meta)). Azure-style paths work too: `/openai_responses/openai/deployments/{deployment}/responses`. The deployment goes in `body.model`.

Guardrails scan `input_text` parts and `instructions` on the request, and `output_text` on non-streaming responses. On native providers, `previous_response_id` and built-in tools pass through.

Other providers (Claude on Anthropic, Bedrock or Azure AI Foundry, Gemini, Mistral, Cerebras, DeepSeek and more) are reached by translation. Stored state such as `previous_response_id` does not carry over, and hosted tools are dropped so the model answers without them; see [Limits](../api-reference/any-to-any-formats#limits).

## Azure AI Foundry models {#azure-ai-foundry-models}

An Azure AI Foundry resource can hold Azure OpenAI deployments and Foundry Models deployments from other vendors. They are served by two provider types:

| Deployment | Provider type | API | Listed by **Check key and list models** |
|------------|---------------|-----|------------------------------------------|
| Azure OpenAI models (for example `gpt-5.4-mini`) | `azureopenai` | Chat, Responses, embeddings, speech and more | Yes |
| Mistral Document AI (`mistral-document-ai-2512`, `mistral-ocr-*`) | `azureopenai` | Document OCR at `/openai_compatible/v1/ocr` | Yes, as an OCR model |
| Microsoft-Decision-1 | `azureopenai` | [Decision models](#decision-models) | Yes, as a decision model |
| Claude (for example `claude-opus-4-5`) | `anthropic_messages_azure` | Anthropic Messages | No: enter the deployment name |

Other Foundry Models deployments, such as Mistral chat models, are not listed or supported yet.

### Add the provider

1. In Azure AI Foundry, open the resource's deployment details page and copy the resource endpoint and key.
2. For Azure OpenAI, Mistral Document AI and Microsoft-Decision-1 deployments, add an **Azure** › **OpenAI chat** provider (`azureopenai`) with the endpoint and key. Click **Check key and list models**: the list includes the resource's deployments by deployment name, with their type.
3. For Claude, add an **Azure** › **Anthropic messages** provider (`anthropic_messages_azure`) with the key and the Base URL `https://<resource>.services.ai.azure.com`, then enter each deployment name (for example `claude-opus-4-5`). Azure does not list Claude deployments.

The deployment list is read on a best-effort basis. If a resource does not return it, the models from Azure OpenAI's catalog are still listed, and you can add other deployment names yourself.

### Azure document OCR example

```bash
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/ocr \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "mistral-document-ai-2512", "document": {"type": "document_url", "document_url": "data:application/pdf;base64,<base64 PDF>"}}'
```

`model` is the deployment name. The request and response are Mistral's OCR format.

### Azure Foundry behavior

| Topic | Behavior |
|-------|----------|
| Documents | Azure cannot fetch URLs. Send `document_url` or `image_url` as a base64 `data:` URI. Any other URL returns `400 ocr_document_url_unsupported` before the request is counted or sent. Azure's own size and page limits apply. |
| Model check | Model validation confirms that an OCR deployment exists on the OCR route without running OCR, under any deployment name: the gateway asks the resource which model the deployment runs. Unknown deployments return Azure's `404 DeploymentNotFound`. |
| Usage accounting | OCR counts requests, like the other [endpoint families](../api-reference/endpoint-families), and is billed per processed page (`usage_info.pages_processed`): $3 per 1,000 pages for `mistral-document-ai-2512`. Annotation pages are not billed. |
| Guardrails | OCR runs no guardrails and no failover, like the other endpoint families. |

## xAI and Mistral

`xai` and `xai_responses` call `https://api.x.ai/v1`; `mistral` calls `https://api.mistral.ai/v1`. Each takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `mistral` | **Mistral AI** › Chat completions | Chat, embeddings, transcription, moderation, document OCR, Codestral fill-in-the-middle (FIM). Files and batch jobs when enabled. |
| `xai` | **xAI** › Chat completions | Chat, Grok Imagine image generation and edits. Video generation and batches when enabled. |
| `xai_responses` | **xAI** › Responses | xAI's Responses API, which xAI recommends for new integrations. |

### Add the provider

1. Open **Settings > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `mistral`, `grok` or `xai` and select the **Mistral AI** or **xAI** tile. For xAI, choose **Chat completions** or **Responses** under **Which API does the gateway talk to?**.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

Mistral lists models from `/v1/models` and sorts each into chat, embedding, moderation, OCR, transcription or FIM from its capability flags. xAI lists language models, plus image and video models your key can reach; `xai_responses` lists language models only. Enable every model you call, on every API.

### Vendor routes

Each vendor's own APIs have their own route under `/mistral/` or `/xai/`. These take and return the vendor's own request format, unchanged, and serve only that vendor's connections:

| API | Path | Provider types |
|-----|------|----------------|
| Mistral document OCR | `/mistral/v1/ocr` | `mistral` |
| Mistral fill-in-the-middle | `/mistral/v1/fim/completions` | `mistral` |
| xAI Responses, with xAI's server-side tools (web search, X search) | `/xai/v1/responses`; `GET`, `DELETE /xai/v1/responses/{response_id}` | `xai_responses`, `xai` |
| xAI image generation and edits | `/xai/v1/images/generations`, `/xai/v1/images/edits` (JSON body) | `xai` |
| xAI video generation (off by default) | `/xai/v1/videos/generations`, `/edits`, `/extensions`; `GET /xai/v1/videos/{request_id}` | `xai` |
| xAI batches (off by default) | `/xai/v1/batches` (create, list); `/xai/v1/batches/{batch_id}` (get); `/xai/v1/batches/{batch_id}/requests` (add, list); `/xai/v1/batches/{batch_id}/results`; `/xai/v1/batches/{batch_id}:cancel` | `xai` |

The shared endpoints serve them too:

| API | Path | xAI | Mistral |
|-----|------|:---:|:-------:|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ (`xai`; switch on `xai_responses`) | ✓ |
| Responses | `/openai_responses/v1/responses` | ✓ (`xai_responses`; switch on `xai`). The multi-agent model is Responses only. | Translated to Chat |
| Anthropic Messages, Gemini, Bedrock Converse | Their native paths | Translated | Translated |
| Embeddings | `/openai_compatible/v1/embeddings` | - | ✓ |
| Transcription | `/openai_compatible/v1/audio/transcriptions` | - | ✓ |
| Moderations | `/openai_compatible/v1/moderations` | - | ✓ |
| Files, batches (off by default) | `/openai_compatible/v1/files`, `/batches` | Files | ✓ |

Chat requests with PDF or file parts on an `xai` key go to xAI Responses, which reads them; Mistral receives them as document URLs. Files, batches and videos are off by default; see [Endpoint Families](../api-reference/endpoint-families#enabling-families).

### xAI and Mistral examples

```bash
# xAI Responses with xAI's own web search tool
curl https://guardrails-usa-2.quilr.ai/xai/v1/responses \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "grok-4.20-0309-non-reasoning", "input": "What is new at xAI?", "tools": [{"type": "web_search"}]}'

# xAI image generation with xAI's own fields
curl https://guardrails-usa-2.quilr.ai/xai/v1/images/generations \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "grok-imagine-image", "prompt": "A plain white square.", "aspect_ratio": "16:9"}'

# Codestral fill-in-the-middle (Mistral's own request and response; streaming works too)
curl https://guardrails-usa-2.quilr.ai/mistral/v1/fim/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "codestral-latest", "prompt": "def add(a, b):\n    return", "suffix": "\n\nprint(add(1, 2))", "max_tokens": 32}'

# Mistral document OCR
curl https://guardrails-usa-2.quilr.ai/mistral/v1/ocr \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "mistral-ocr-latest", "document": {"type": "document_url", "document_url": "https://example.com/invoice.pdf"}}'
```

The OpenAI SDK works against the xAI route: set `base_url` to `https://guardrails-usa-2.quilr.ai/xai/v1` and call `client.responses.create(...)` with your Quilr key.

### Provider behavior

| Topic | Mistral AI | xAI |
|-------|-----------|-----|
| Vendor routes | Request and response are Mistral's own (FIM `random_seed`, chat-shaped FIM choices). | Request and response are xAI's own (`aspect_ratio`, `resolution`, `duration`, xAI video and batch objects). |
| Output limit on chat | Send `max_tokens`. Mistral has no `max_completion_tokens` and no `stream_options`. | `max_completion_tokens` is accepted. The gateway requests streaming usage for you. |
| Rejected fields | Unsupported fields come back as Mistral's own HTTP 422. | Reasoning models reject `presence_penalty`, `frequency_penalty` and `stop`; the error is passed through. |
| Streaming | Chat and FIM. | Chat and Responses. |
| Moderation | The response gets OpenAI's per-result `flagged` field. | - |
| Responses | - | Create, retrieve and delete. `cancel` and `input_items` return `400 operation_not_supported`. |
| Not available | Audio translations. | Legacy completions: xAI rejects `/v1/completions` for every current model. |

When a converted request reaches xAI or Mistral, the gateway adapts parameters the provider does not accept (for example, Mistral's `random_seed` for `seed`; unsupported penalties and `logit_bias` are dropped for xAI).

### Guardrails, routing and limits

- **Chat, Responses (including `/xai/v1/responses`), embeddings and transcription** get the same [guardrails](../protect/security-guardrails#endpoint-coverage) as any other provider.
- **OCR, FIM, images, moderation, files, batches and videos** are not scanned by DLP, on the vendor routes as on the shared ones. Access controls, model allow-lists, rate and token limits and quotas apply. See [Endpoint Families](../api-reference/endpoint-families#what-applies-on-family-routes).
- **A vendor route serves only its vendor's connections.** On an app with several providers it picks the vendor's connection for the model; another provider is refused with `400` (`unsupported_provider_for_<family>`, or `provider_not_supported_on_route` on `/xai/v1/responses`).
- **Routing groups:** `mistral` and `xai` are own-family members of **Chat Completions** groups; `xai_responses` of **OpenAI Responses** groups. On `/xai/v1/responses`, group members of other provider types are skipped. See [Routing and Fallbacks](../cost-and-traffic/routing-and-fallbacks#which-providers-a-group-can-mix).

## Cerebras

`cerebras` calls `https://api.cerebras.ai/v1`. It takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `cerebras` | **Cerebras** › Chat completions | Chat and legacy text completions on open-weight models such as gpt-oss and Qwen. |

### Add the provider

1. Open **Settings > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `cerebras` and select the **Cerebras** tile.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

Cerebras lists models from `/v1/models`; every model is a chat model. Enable every model you call.

| API | Path | Cerebras | Example model |
|-----|------|:--------:|---------------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ | `gpt-oss-120b` |
| Legacy completions | `/openai_compatible/v1/completions` | ✓ | `gpt-oss-120b` |
| Responses | `/openai_responses/v1/responses` | Translated to Chat | `gpt-oss-120b` |
| Anthropic Messages, Gemini, Bedrock Converse | Their native paths | Translated to Chat | - |
| Embeddings, images, speech, moderations | - | - (Cerebras does not serve them) | - |
| Files, batches | - | - (Cerebras Batch is a private preview) | - |

### Cerebras examples

```bash
# Chat Completions (streaming and tool calls work too)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "gpt-oss-120b", "messages": [{"role": "user", "content": "Say hello."}], "max_completion_tokens": 256}'

# Legacy text completions
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "gpt-oss-120b", "prompt": "The capital of France is", "max_tokens": 16}'

# Anthropic Messages client, translated to Cerebras Chat Completions
curl https://guardrails-usa-2.quilr.ai/anthropic_messages/v1/messages \
  -H "x-api-key: <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "gpt-oss-120b", "max_tokens": 256, "messages": [{"role": "user", "content": "Say hello."}]}'
```

### Cerebras behavior

| Topic | Cerebras |
|-------|----------|
| Reasoning | Reasoning models such as `gpt-oss-120b` return their reasoning to every client format: `thinking` blocks for Anthropic Messages, `reasoning` items for Responses. Reasoning effort is fitted to `low`, `medium` or `high`. |
| Tool loops | Multi-turn tool calls work from every client format; earlier reasoning is sent back in Cerebras' `reasoning` field. |
| Rejected fields | Cerebras rejects unknown fields; the error comes back as Cerebras' own HTTP 400 (`wrong_api_format`). |
| Streaming | Chat and legacy completions. |
| Context window | An over-long request is classified as a context-length error, so [routing failover](../cost-and-traffic/routing-and-fallbacks) can move it to a model with a larger window. |

## DeepInfra

`deepinfra` calls `https://api.deepinfra.com/v1/openai`. It takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `deepinfra` | **DeepInfra** › Chat completions and embeddings | Chat and embeddings on open models such as gpt-oss, Llama, Qwen, DeepSeek and BGE. |

### Add the provider

1. Open **Settings > AI Gateway > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `deepinfra` and select the **DeepInfra** tile.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

DeepInfra lists models from `/v1/openai/models`. The gateway sorts each one into chat or embedding from DeepInfra's own tags and leaves out the image, video and speech models, which it does not route. Model ids carry the publisher, for example `openai/gpt-oss-20b`. Enable every model you call.

| API | Path | DeepInfra | Example model |
|-----|------|:---------:|---------------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ | `openai/gpt-oss-20b` |
| Embeddings | `/openai_compatible/v1/embeddings` | ✓ | `BAAI/bge-m3` |
| Responses | `/openai_responses/v1/responses` | Translated to Chat | `openai/gpt-oss-20b` |
| Anthropic Messages, Bedrock Converse | Their native paths | Translated to Chat | `openai/gpt-oss-20b` |
| Gemini generateContent | - | - (see [DeepInfra behavior](#deepinfra-behavior)) | - |
| Legacy completions, rerank, images, video, speech, files, batches | - | - (not routed to DeepInfra) | - |

### DeepInfra examples

```bash
# Chat Completions (streaming and tool calls work too)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-oss-20b", "messages": [{"role": "user", "content": "Say hello."}], "max_tokens": 256}'

# Embeddings
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/embeddings \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "BAAI/bge-m3", "input": "The quick brown fox"}'

# Anthropic Messages client, translated to DeepInfra Chat Completions
curl https://guardrails-usa-2.quilr.ai/anthropic_messages/v1/messages \
  -H "x-api-key: <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-oss-20b", "max_tokens": 256, "messages": [{"role": "user", "content": "Say hello."}]}'
```

### DeepInfra behavior

| Topic | DeepInfra |
|-------|-----------|
| Gemini clients | Gemini clients cannot name these models: the `publisher/model` id does not fit the Gemini request path. Call them from another format. |
| Output limit | Send `max_tokens`; DeepInfra's Chat Completions API documents that field. |
| Streaming | Chat Completions. Token usage is requested on every stream so the request is logged and billed. |
| Errors | DeepInfra's own errors come back in the OpenAI error shape, for example `401` `invalid_api_key`. |
| Pricing | Open models are hosted by several vendors at different prices. Set the prices you pay DeepInfra under the provider's model costs so cost reports match your invoice. |

## Together AI

`together_ai` calls `https://api.together.ai/v1`. It takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `together_ai` | **Together AI** › Chat, speech & images | Chat on open models such as Qwen, DeepSeek, MiniMax and Kimi, text to speech, speech to text, image generation, legacy completions, files and batches, and (on dedicated endpoints) embeddings and rerank. |

### Add the provider

1. Open **Settings > AI Gateway > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `together` and select the **Together AI** tile.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

Together AI lists models from `/v1/models`. The gateway lists the chat, base completion, embedding, rerank, image, speech and transcription models, each with its type, and leaves out the video models, which it does not route. The list includes models that run only on a dedicated endpoint in your Together AI account; calling one without an endpoint returns Together AI's own error. Model ids carry the publisher, for example `MiniMaxAI/MiniMax-M3.1-Flash`. Enable every model you call.

| API | Path | Together AI | Example model |
|-----|------|:-----------:|---------------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ | `MiniMaxAI/MiniMax-M3.1-Flash` |
| Responses | `/openai_responses/v1/responses` | Translated to Chat | `MiniMaxAI/MiniMax-M3.1-Flash` |
| Anthropic Messages, Bedrock Converse | Their native paths | Translated to Chat | `MiniMaxAI/MiniMax-M3.1-Flash` |
| Gemini generateContent | - | - (see [Together AI behavior](#together-ai-behavior)) | - |
| Text to speech | `/openai_compatible/v1/audio/speech` | ✓ | `hexgrad/Kokoro-82M` |
| Speech to text | `/openai_compatible/v1/audio/transcriptions` | ✓ | `openai/whisper-large-v3` |
| Speech translation to English | `/openai_compatible/v1/audio/translations` | ✓ | `openai/whisper-large-v3` |
| Image generation | `/openai_compatible/v1/images/generations` | ✓ (see [Together AI behavior](#together-ai-behavior)) | `black-forest-labs/FLUX.2-pro` |
| Embeddings | `/openai_compatible/v1/embeddings` | ✓ (dedicated endpoint) | `BAAI/bge-base-en-v1.5` |
| Rerank | `/rerank/v1/rerank` | ✓ (dedicated endpoint) | `mixedbread-ai/mxbai-rerank-large-v2` |
| Legacy completions | `/openai_compatible/v1/completions` | ✓ | `MiniMaxAI/MiniMax-M3.1-Flash` |
| Files (off by default) | `/openai_compatible/v1/files` | ✓ (see [Together AI behavior](#together-ai-behavior)) | - |
| Batches (off by default) | `/openai_compatible/v1/batches` | ✓ (see [Together AI behavior](#together-ai-behavior)) | - |
| Image edits, video, fine-tuning | - | - (not routed to Together AI) | - |

### Together AI examples

```bash
# Chat Completions (streaming and tool calls work too)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "MiniMaxAI/MiniMax-M3.1-Flash", "messages": [{"role": "user", "content": "Say hello."}], "max_tokens": 1024}'

# Anthropic Messages client, translated to Together AI Chat Completions
curl https://guardrails-usa-2.quilr.ai/anthropic_messages/v1/messages \
  -H "x-api-key: <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "MiniMaxAI/MiniMax-M3.1-Flash", "max_tokens": 1024, "messages": [{"role": "user", "content": "Say hello."}]}'

# Text to speech (send a voice of the model you call)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/audio/speech \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "hexgrad/Kokoro-82M", "input": "Hello from QuilrAI.", "voice": "af_alloy"}' --output speech.mp3

# Speech to text
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/audio/transcriptions \
  -H "Authorization: Bearer <Quilr key>" \
  -F model=openai/whisper-large-v3 -F file=@speech.mp3
```

### Together AI behavior

| Topic | Together AI |
|-------|-------------|
| Reasoning | Reasoning models return their reasoning as `reasoning_content` on Chat Completions and as `thinking` blocks to Anthropic Messages clients. Reasoning counts toward the output limit, so give these models room (for example 1024 tokens). |
| Tool loops | Multi-turn tool calls work from Chat Completions, Anthropic Messages and Responses clients. |
| Gemini clients | Gemini clients cannot name these models: the `publisher/model` id does not fit the Gemini request path. Call them from another format. |
| Streaming | Chat Completions. Token usage is requested on every stream so the request is logged and billed. |
| Speech | Text to speech needs a `voice` that belongs to the model you call. Whisper and Parakeet transcribe uploaded files; models that only stream over WebSocket return Together AI's `streaming_only` error. |
| Images | Together AI's own fields (`steps`, `width`, `height`) pass through. Image models from other vendors return `403` `third_party_data_sharing_blocked` until third-party data sharing is enabled in your Together AI organization. |
| Dedicated endpoints | Embedding, rerank and base (non-chat) completion models run on dedicated endpoints only. Without one, Together AI returns `400` `model_not_available`. Legacy completions work on serverless chat models. |
| Files and batches | Served on the shared file and batch routes, which are off by default (see [endpoint families](../api-reference/endpoint-families)). Upload a batch input file in OpenAI's form with `purpose` `batch`; the gateway sends it to Together AI as `batch-api` and adds the file name Together AI requires. Batches come back in OpenAI's shape with OpenAI's statuses, and Together AI's own status is kept in `provider_status`. Each line of a batch file follows Together AI's format (`custom_id` and `body`). |
| Errors | Together AI's own errors come back in the OpenAI error shape, for example `401` `invalid_api_key` and `404` `model_not_available`. |
| Pricing | Open models are hosted by several vendors at different prices. Set the prices you pay Together AI under the provider's model costs so cost reports match your invoice. |

## Meta

`meta` calls Meta's Model API at `https://api.meta.ai/v1`. It takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `meta` | **Meta** › Chat, Responses, Messages & images | Muse text models (Wonder, Spark and Ember) on Chat Completions, Responses and Anthropic Messages, and Muse Image generation and edits. |

### Add the provider {#add-meta-provider}

1. Open **Settings > AI Gateway > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `meta` and select the **Meta** tile.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

Meta lists models from `/v1/models`. The gateway lists the chat and image models, each with its type, and leaves out the video, voice and segmentation models, which it does not route. Checking an image model does not generate an image. Enable every model you call. On an app whose main provider is not Meta, a request reaches Meta when its model is enabled only on the Meta connection, or when it names that connection with `X-Provider-Label`. Adding Meta does not change where your other requests go.

| API | Path | Meta | Example model |
|-----|------|:----:|---------------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ | `muse-ember-1.1` |
| Responses | `/openai_responses/v1/responses` | ✓ | `muse-ember-1.1` |
| Responses, Meta's own route | `/meta/v1/responses`; `GET`, `DELETE /meta/v1/responses/{response_id}`; `POST /meta/v1/responses/{response_id}/cancel` | ✓ | `muse-ember-1.1` |
| Anthropic Messages, Bedrock InvokeModel (Claude body) | Their native paths | ✓ (sent to Meta's Messages API) | `muse-ember-1.1` |
| Gemini generateContent, Bedrock Converse | Their native paths | Translated to Chat | `muse-ember-1.1` |
| Image generation | `/openai_compatible/v1/images/generations` | ✓ | `muse-image-2.0` |
| Image edits | `/openai_compatible/v1/images/edits` (JSON or multipart) | ✓ | `muse-image-2.0` |
| Embeddings, rerank, speech, video, files, batches | - | - (not routed to Meta) | - |

`/meta/v1/responses` serves only `meta` connections: another provider is refused with `400` `provider_not_supported_on_route`. Creating a response there gets the same guardrails, limits and logging as on the shared Responses route; reading, deleting and cancelling one check access only (see Stored responses below).

### Meta examples

```bash
# Chat Completions (streaming and tool calls work too)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "muse-ember-1.1", "messages": [{"role": "user", "content": "Say hello."}], "max_completion_tokens": 1024}'

# Responses on Meta's own route, with Meta's web search
curl https://guardrails-usa-2.quilr.ai/meta/v1/responses \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "muse-ember-1.1", "input": "What changed in the news today?", "tools": [{"type": "web_search"}]}'

# Anthropic Messages client
curl https://guardrails-usa-2.quilr.ai/anthropic_messages/v1/messages \
  -H "x-api-key: <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "muse-ember-1.1", "max_tokens": 1024, "messages": [{"role": "user", "content": "Say hello."}]}'

# Image generation
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/images/generations \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "muse-image-2.0", "prompt": "A red bicycle on a beach", "n": 1}'
```

### Meta behavior

| Topic | Meta |
|-------|------|
| Tool choice | Meta's Chat and Responses APIs take only `tool_choice` `auto`. A request with `none` (also Gemini `NONE`) is sent to Meta's Messages API instead and answered in your format. If you set no output limit, that call uses 32,768 tokens. Three cases stay on Meta's own API and return its `400`: a Responses request with `previous_response_id` or another stored reference, a Responses request with `background: true`, and a request that also declares a tool Meta runs itself, such as `web_search`. No Meta API forces a tool call, so `required`, `any` or one named function returns Meta's `400` on every route: use `auto` and tell the model in the prompt to call the tool. |
| Unsupported parameters | Meta answers `400` to `stop`, `logprobs`, `logit_bias` and `n` above 1 on Chat, and to `stop_sequences` on Messages. The gateway passes that error on, except that a Chat request sent to Messages because of its `tool_choice` `none` goes without `logprobs` and `logit_bias`. `top_k` is left out of Messages requests, because Meta refuses it. |
| Web search | Meta runs the `web_search` tool itself on Responses and Messages. Each search is billed ($2.50 per 1,000). |
| Stored responses | Create, retrieve, delete and cancel. `input_items` returns `400 operation_not_supported` on the shared route; `/meta/v1` has no such route. Meta stores a response by default, under your Meta account; send `store: false` to turn that off. A response answered through Messages (see Tool choice) is not stored: its id starts with `resp_qtx_` and cannot be retrieved or used as `previous_response_id`. On an app whose main provider is not Meta, send the Meta connection's label in the `X-Provider-Label` header on retrieve, delete and cancel, and leave `X-Provider-Name` out: the gateway reads that one first. Apps that share one Meta key can read, cancel and delete each other's stored responses by id; give an app its own Meta key to keep them apart. |
| Background responses | `background: true` works, but the gateway records only an estimate when the response is created. The tokens and web searches Meta bills when it finishes are not added to spend or limits, and the answer, which you fetch later, is not scanned by guardrails. Leave it off where you rely on budgets or on scanning answers. |
| Reasoning | Reasoning comes back as `reasoning_content` on Chat Completions. It counts toward the output limit, so leave room (for example 1024 tokens). |
| Images | Billed per image returned ($0.01), not by the token counts in the answer. `muse-image-2.0` returns `b64_json` only. Streaming image generation is not supported. |
| Guardrails | Text requests and answers are scanned like any other provider's. A stored response is returned as Meta stored it, so retrieving one does not redact it again. Image requests are not scanned by DLP, as on every image provider. |
| Errors | Meta's own errors come back in the OpenAI error shape, for example `401` `invalid_api_key` and `402` `billing_error`. |
| Pricing | Priced from the catalog. `muse-ember-1.0` costs more for the whole request above 200,000 input tokens. |

## Groq

`groq` calls `https://api.groq.com/openai/v1`. It takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `groq` | **Groq** › Chat completions and Responses | Chat, Responses, speech to text and text to speech on open-weight models such as gpt-oss, Qwen, Whisper and Orpheus. |

### Add the provider

1. Open **Settings > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `groq` and select the **Groq** tile.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

Groq lists models from `/models`. Whisper models are listed as speech to text, Orpheus models as text to speech, and every other model as chat; inactive models are left out. Enable every model you call.

| API | Path | Groq | Example model |
|-----|------|:----:|---------------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ | `openai/gpt-oss-20b` |
| Responses (create only) | `/openai_responses/v1/responses` | ✓ | `openai/gpt-oss-20b` |
| Speech to text | `/openai_compatible/v1/audio/transcriptions` | ✓ | `whisper-large-v3-turbo` |
| Speech translation to English | `/openai_compatible/v1/audio/translations` | ✓ | `whisper-large-v3` |
| Text to speech | `/openai_compatible/v1/audio/speech` | ✓ (WAV) | `canopylabs/orpheus-v1-english` |
| Anthropic Messages, Gemini, Bedrock Converse | Their native paths | Translated to Chat | - |
| Legacy completions, embeddings, images, moderations, files, batches | - | - (not routed to Groq) | - |

### Groq examples

```bash
# Chat Completions (streaming and tool calls work too)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-oss-20b", "messages": [{"role": "user", "content": "Say hello."}], "max_completion_tokens": 256}'

# Responses (Groq stores nothing: leave store unset or false)
curl https://guardrails-usa-2.quilr.ai/openai_responses/v1/responses \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-oss-20b", "input": "Say hello."}'

# Speech to text
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/audio/transcriptions \
  -H "Authorization: Bearer <Quilr key>" \
  -F model=whisper-large-v3-turbo -F file=@meeting.wav

# Text to speech (WAV)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/audio/speech \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "canopylabs/orpheus-v1-english", "voice": "autumn", "input": "Hello from Groq."}' \
  --output hello.wav
```

### Groq behavior

| Topic | Groq |
|-------|------|
| Responses | Groq's Responses API is a stateless beta. `store` must be unset or `false` and `previous_response_id` is not supported; Groq's own HTTP 400 comes back. Retrieve, cancel, delete and list input items return `400` (`operation_not_supported`). |
| Reasoning | Reasoning models such as `openai/gpt-oss-20b` return their reasoning to every client format: `thinking` blocks for Anthropic Messages, `reasoning` items for Responses. Translated requests fit reasoning effort to `low`, `medium` or `high`. |
| Tool loops | Multi-turn tool calls work from every client format; earlier reasoning is sent back in Groq's `reasoning` field. Give reasoning models enough output tokens (for example 1024), or the tool call can fail with Groq's `tool_use_failed`. |
| History from other providers | Groq rejects some fields other providers return, so Chat history is fitted before it is sent: OpenAI's `refusal`, `annotations` and `audio` and any field set to `null` are removed, and `reasoning_content` is sent as `reasoning`. A conversation can move to Groq from OpenAI or DeepSeek, for example by failover. |
| Speech | Orpheus returns WAV only; the gateway asks for WAV when you send no `response_format`. Each Orpheus model's terms must be accepted once in the Groq console for the key's organization, or Groq answers `model_terms_required` (also shown by **Check key and list models**). `/audio/translations` works on `whisper-large-v3` only. |
| Streaming | Chat and Responses. Streams always carry usage, so billing has it. |
| Capacity | Groq's `498` `capacity_exceeded` (flex tier full) is treated as a rate limit, so [routing failover](../cost-and-traffic/routing-and-fallbacks) can retry or move the request. |
| Billing | Chat by tokens, Whisper by audio seconds, Orpheus by characters. Groq bills a transcription shorter than 10 seconds as 10 seconds; the gateway records the actual length, so very short clips are logged slightly below Groq's invoice. Groq's browser search tool (`{"type": "browser_search"}` on gpt-oss models) adds $5 per 1,000 searches and $1 per 1,000 page visits, on Chat and Responses. |

## Perplexity

`perplexity` calls `https://api.perplexity.ai`. It takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored. Perplexity's Agent API needs paid API credits on the Perplexity account (without them it answers `403 restricted_api_key`).

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `perplexity` | **Perplexity** › Agent API, Decisions and Embeddings | Perplexity's Agent API, which runs OpenAI, Anthropic, Google, xAI and Perplexity models (including `perplexity/sonar`) with built-in web search, its `pplx-decider` [decision models](#perplexity-decisions) and its `pplx-embed` [embedding models](#perplexity-embeddings). |
| `perplexity_orchestrator` | **Perplexity** › Orchestrator | Perplexity's Orchestrator, which serves Anthropic, OpenAI, Google, xAI and open-weight models (and `perplexity/auto`) without web search, natively on Chat Completions, Responses and Anthropic Messages. See [Perplexity Orchestrator](#perplexity-orchestrator). |

The same `vendor/model` ids (such as `openai/gpt-6-luna`) exist on both. Choose `perplexity` for answers grounded in Perplexity's web search, and `perplexity_orchestrator` to call the model alone in your app's own format.

Perplexity's older Sonar chat completions (`/chat/completions` with `sonar`, `sonar-pro`, `sonar-reasoning-pro`, `sonar-deep-research`) are closed to new Perplexity accounts ("Sonar is now the Agent API"), so the gateway serves every Perplexity model on the Agent API. Perplexity recommends `perplexity/sonar` or another Agent API model in their place.

### Add the provider

1. Open **Settings > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `perplexity` and select the **Perplexity** tile ("Web-grounded answers & Orchestrator · Direct API"), then **Agent API, Decisions and Embeddings**.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

Perplexity lists its Agent API models from `/v1/models` (for example `openai/gpt-6-luna`, `anthropic/claude-sonnet-5-5`, `perplexity/sonar`); the gateway adds the decision models `pplx-decider-latest`, `pplx-decider-flash-latest`, `pplx-decider-v1.3`, `pplx-decider-flash-v1.3`, `pplx-decider-v1.2` and `pplx-decider-flash-v1.2` and the embedding models `pplx-embed-v1-0.6b`, `pplx-embed-v1-4b`, `pplx-embed-v2-context-0.6b` and `pplx-embed-v2-context-9b`. Model validation sends one small request per model: a Responses call with no tools, a one-question decision request, or a one-word embedding. Enable every model you call.

| API | Path | Perplexity | Example model |
|-----|------|:----------:|---------------|
| Responses (create only) | `/openai_responses/v1/responses` | ✓ (Agent API) | `openai/gpt-6-luna` |
| Chat Completions | `/openai_compatible/v1/chat/completions` | Translated to Responses | `perplexity/sonar` |
| Anthropic Messages, Gemini, Bedrock Converse | Their native paths | Translated to Responses | - |
| Decisions | `/openai_compatible/v1/decisions`, `/typesafe/v1/systemone`, `/perplexity/v1/decisions` | ✓ | `pplx-decider-latest` |
| Embeddings (OpenAI-style unit floats) | `/openai_compatible/v1/embeddings` | ✓ | `pplx-embed-v1-0.6b` |
| Embeddings (Perplexity's int8 or binary) | `/perplexity/v1/embeddings` | ✓ | `pplx-embed-v1-4b` |
| Contextualized embeddings v1 (`/v1/contextualizedembeddings`), Search API, images, files, batches | - | - (not routed to Perplexity) | - |

### Perplexity examples

```bash
# Responses on the Agent API, with Perplexity's web search tool
curl https://guardrails-usa-2.quilr.ai/openai_responses/v1/responses \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-6-luna", "input": "What changed in the EU AI Act this month?",
       "tools": [{"type": "web_search"}], "max_output_tokens": 800}'

# Chat Completions (translated to the Agent API; streaming and tool calls work too)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "perplexity/sonar", "messages": [{"role": "user", "content": "Say hello."}], "max_tokens": 256}'
```

### Perplexity behavior

| Topic | Perplexity |
|-------|------------|
| Responses | The Agent API continues a conversation by `previous_response_id`, but serves no stored-response routes: retrieve, cancel, delete and list input items return `400` (`operation_not_supported`) instead of Perplexity's `404`. `max_output_tokens` is required for `anthropic/*` models. |
| Agent options | `preset`, `effort`, `max_steps` and `models` pass through unchanged on Responses requests. Send `model` with them: the gateway routes by `model`, and Perplexity runs `model` when both it and `preset` are set. Billing uses the model Perplexity reports serving, so a `models` fallback is priced as the model that answered. Model access rules check `model`; models named only in `models` are not checked. |
| Web search and tools | Perplexity's own tools (`web_search`, `fetch_url`, `finance_search`, ...) pass through on Responses requests. Responses can carry a `search_results` output item beside the answer; clients of other formats receive the answer text. |
| Other formats | Chat Completions, Anthropic Messages, Gemini and Bedrock clients are translated to the Agent API, including streaming and multi-turn tool calls. |
| Billing | Tokens at each model's rate (Perplexity passes other vendors' models through at their list price; the catalog prices Perplexity's own ids). Cache writes the Agent API reports are billed at the model's cache-write rate. Web search and URL fetch calls are counted from Perplexity's `tool_calls_details`: Perplexity's own model ids are priced at $2.50 and $0.50 per 1,000 calls; other vendors' ids (`openai/...`, `anthropic/...`) use that vendor's catalog rate, which you can override per provider with your own model costs. |
| Not covered | Perplexity's Sonar chat completions (closed to new accounts), contextualized embeddings v1 (`/v1/contextualizedembeddings`) and the Search API. The Orchestrator is its own provider type: see [Perplexity Orchestrator](#perplexity-orchestrator). |

### Perplexity embeddings {#perplexity-embeddings}

Perplexity's embedding models return quantized vectors only (`base64_int8` or `base64_binary`), and they are not normalized; Perplexity recommends cosine similarity. The gateway serves them two ways:

| Route | What you send | What you get |
|-------|---------------|--------------|
| `/openai_compatible/v1/embeddings` | The OpenAI shape. `encoding_format` `float` (default) or `base64` (the OpenAI Python SDK's default) | Unit-length vectors: the int8 vector divided by its length, so cosine similarity is unchanged and a dot product equals it, as vector stores built for OpenAI embeddings expect. `base64` returns little-endian float32, as from OpenAI. |
| `/openai_compatible/v1/embeddings` with `encoding_format` `base64_int8` or `base64_binary` | Perplexity's own encodings | Perplexity's vectors exactly as it sent them |
| `/perplexity/v1/embeddings` | Perplexity's request (the Perplexity SDK with `base_url=https://guardrails-usa-2.quilr.ai/perplexity`) | Perplexity's answer unchanged; this route serves Perplexity providers only (`400 provider_not_supported_on_route` otherwise) |

`dimensions` is passed to Perplexity (128 up to the model's size: 1024 for `pplx-embed-v1-0.6b`, 2560 for `pplx-embed-v1-4b`). A request takes up to 512 non-empty texts. Int8 vectors are quantized, so floats decoded from them are close to, not identical with, full-precision embeddings. Input tokens are billed at $0.004 (0.6b) or $0.03 (4b) per 1M.

The v2 contextualized models `pplx-embed-v2-context-0.6b` and `pplx-embed-v2-context-9b` use the same routes and need `input_type`: `query` for search queries or `document` for the texts you index (Perplexity answers `400` without it). With the OpenAI SDK, send it in `extra_body`. Text input is billed at $0.02 (0.6b) or $0.12 (9b) per 1M tokens.

```bash
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/embeddings \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "pplx-embed-v1-0.6b", "input": ["What is retrieval-augmented generation?"]}'
```

### Perplexity Orchestrator {#perplexity-orchestrator}

`perplexity_orchestrator` calls Perplexity's Orchestrator at `https://api.perplexity.ai/orchestrator/v1` with the same Perplexity API key. The base URL is fixed by QuilrAI. The Orchestrator serves Anthropic, OpenAI, Google, xAI and open-weight models (`anthropic/claude-sonnet-5-5`, `openai/gpt-6-luna`, `google/gemini-3.5-flash-lite`, `xai/grok-4.7`, `perplexity/glm-5.3`, ...) in all three formats, and `perplexity/auto` picks a model for each request. It has no web search: use `perplexity` (the Agent API) for web-grounded answers.

#### Add the provider

1. Open **Settings > Models > Models** and click **Add your own models**.
2. Search for `perplexity`, select the **Perplexity** tile, then **Orchestrator**.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save.

The list comes from the Orchestrator's `/models`, which shows only the models your Perplexity usage tier can call, plus `perplexity/auto`. Usage tiers rise with the credits bought on the Perplexity account: tier 0 covers the Gemini Flash, xAI and `perplexity/` open-weight models, tier 1 adds the OpenAI and most Anthropic models and `perplexity/auto`'s default routing, and tier 2 adds the Claude Opus 5 and Fable models. Model validation reads each model's free model card, then sends a 3-token chat request, so a model your organization cannot call (zero data retention or model settings on the Perplexity account) fails validation. When Perplexity rate-limits that request, the model card's answer stands.

| API | Path | Orchestrator | Example model |
|-----|------|:------------:|---------------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ | `google/gemini-3.5-flash-lite` |
| Responses (create only) | `/openai_responses/v1/responses` | ✓ | `xai/grok-4.7` |
| Anthropic Messages | `/anthropic_messages/v1/messages` | ✓ (endpoint switch to `/messages`, same key) | `anthropic/claude-sonnet-5-5` |
| Bedrock InvokeModel (Claude body) | `/bedrock-runtime/model/{modelId}/invoke` | ✓ (endpoint switch to `/messages`) | `anthropic/claude-haiku-5-5` |
| Bedrock Converse | `/bedrock-runtime/model/{modelId}/converse` | Translated to Chat Completions | - |
| Embeddings, decisions, speech, images | - | - (not served by the Orchestrator) | - |

```bash
# Chat Completions
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "google/gemini-3.5-flash-lite", "messages": [{"role": "user", "content": "Say hello."}], "max_tokens": 256}'

# Anthropic Messages (any Orchestrator model, Claude or not)
curl https://guardrails-usa-2.quilr.ai/anthropic_messages/v1/messages \
  -H "x-api-key: <Quilr key>" -H "anthropic-version: 2023-06-01" -H "Content-Type: application/json" \
  -d '{"model": "xai/grok-4.7", "max_tokens": 256, "messages": [{"role": "user", "content": "Say hello."}]}'
```

| Topic | Perplexity Orchestrator |
|-------|-------------------------|
| Formats | Each client format is sent to the Orchestrator in its own format, with streaming and tool calls. Bedrock Converse clients are translated to Chat Completions. Gemini clients cannot name these models: the `vendor/model` id does not fit the Gemini request path. |
| Stateless | `previous_response_id`, `store: true` and `background: true` return Perplexity's `400`, and retrieve, cancel, delete and list input items return `400` (`operation_not_supported`). Send the whole conversation with each request. |
| `perplexity/auto` | Perplexity picks one model per request (optionally with your `routing` object) and reports it in the response's `model`. Its default routing uses OpenAI models, which need usage tier 1. |
| Parameters | Perplexity rejects some OpenAI fields with `400` (for example `seed`, `logit_bias`, `n` above 1, `web_search_options`, `audio`), and `thinking` is accepted on Anthropic Messages only. Hosted web search tools are served only when the app turns on [web search by the gateway](../cost-and-traffic/gateway-functions#web-search-by-the-gateway). |
| Prompt caching | Chat and Responses send `prompt_cache_key`, and Claude models take `prompt_cache_options` (`ttl` `30m`, or `1h` on Anthropic models) or `cache_control` on Messages. |
| Billing | Tokens at the served model's rate, cache reads at the cache-read rate, and cache writes at the model's write rate (one-hour writes requested with `prompt_cache_options.ttl: "1h"` at the one-hour rate). `perplexity/auto` is billed at the model that answered. `service_tier` `flex` (0.5x) and `priority` (2x) apply on OpenAI models. |
| Errors | A model above your usage tier returns `402`; a model your organization's zero-data-retention or model settings block returns `403`; a rate limit returns `429` with `retry-after`. |

## Cohere

`cohere` calls `https://api.cohere.com`. It takes one API key; the endpoint is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored. Chat, OpenAI-shaped embeddings and transcription use Cohere's OpenAI-compatible API (`https://api.cohere.com/compatibility/v1`); rerank, Cohere-shaped embeddings and the [Cohere routes](#cohere-routes) use Cohere's own API.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `cohere` | **Cohere** › Chat, embeddings & rerank | Command and Aya chat models, Embed, Rerank, Transcribe and Parse models, and Cohere's tokenize, batch, embed-job and dataset APIs. |
| `cohere_rerank` | **Cohere** › Rerank only | Rerank only, with an optional base URL. Unchanged. |

### Add the provider

1. Open **Settings > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Select the **Cohere** tile ("Chat, embeddings & rerank · Direct API"), then **Chat, embeddings & rerank**.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

The gateway lists Cohere's models from its `/v1/models`, typed by what each model serves: chat, embedding, rerank, speech to text or parse. Validation sends a 3-token chat request for chat models and reads the model's own entry for the others. Cohere trial keys are rate limited and not licensed for production use.

| API | Path | Cohere | Example model |
|-----|------|:------:|---------------|
| Chat Completions | `/openai_compatible/v1/chat/completions` | ✓ | `command-a-03-2025` |
| Anthropic Messages, Responses, Gemini, Bedrock Converse | Their native paths | Translated to Chat | `command-r7b-12-2024` |
| Embeddings (OpenAI shape) | `/openai_compatible/v1/embeddings` | ✓ | `embed-v4.0` |
| Embeddings (Cohere shape) | `/cohere/v2/embed` | ✓ | `embed-v4.0` |
| Rerank | `/rerank/v1/rerank`, `/cohere/v2/rerank` | ✓ | `rerank-v3.5`, `rerank-v5.0-pro` |
| Speech to text | `/openai_compatible/v1/audio/transcriptions` | ✓ | `cohere-transcribe-03-2026` |
| Parse, tokenize, batches, embed jobs, datasets | [Cohere routes](#cohere-routes) | ✓ | `parse-v5.0` |
| Cohere's native `/v2/chat` (documents, citations), text to speech | - | - (not routed) | - |

### Cohere examples

```bash
# Chat Completions (streaming and tool calls work too)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/chat/completions \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "command-a-03-2025", "messages": [{"role": "user", "content": "Say hello."}], "max_tokens": 256}'

# Cohere's own embed request, with int8 vectors
curl https://guardrails-usa-2.quilr.ai/cohere/v2/embed \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "embed-v4.0", "texts": ["What is retrieval-augmented generation?"],
       "input_type": "search_document", "embedding_types": ["float", "int8"]}'
```

With the Cohere SDK, set the base URL to `https://guardrails-usa-2.quilr.ai/cohere` and the API key to your Quilr key.

### Cohere behavior

| Topic | Cohere |
|-------|--------|
| Reasoning | Cohere's reasoning is on or off: `reasoning_effort` other than `none` is sent as `high`, which is the only other value Cohere accepts. |
| Unsupported parameters | Cohere refuses `n` above 1 and some OpenAI-only fields with its own `422` error, which the gateway returns as sent. |
| Embeddings | Every Embed model works on the OpenAI route; Cohere supplies `input_type` there. On `/cohere/v2/embed`, v3 models need `input_type`. The texts are scanned by the app's request guardrails; image inputs (`images`, `inputs`) are refused with `400 invalid_cohere_embed_input` because they cannot be scanned on this route. |
| Rerank | Billed from Cohere's billed units: $2.00 per 1,000 searches for Rerank 3, 3.5 and 4 Fast, $2.50 for Rerank 4 Pro, and input tokens for Rerank 5. Existing `cohere_rerank` providers are billed the same way. |
| Speech to text | Transcriptions only; `language` is required. |
| Billing | Tokens at Cohere's catalog rates. Parse is billed per page from Cohere's billed units ($1.50 per 1,000 pages for `parse-v5.0`). Command A Plus, Aya Vision, Tiny Aya, North and Transcribe have no published price yet and show as unpriced; add your own model costs to price them. |

### Cohere routes {#cohere-routes}

Cohere's own APIs, in Cohere's request and response format, for Cohere providers only. Point the Cohere SDK at `https://guardrails-usa-2.quilr.ai/cohere`.

| Route | What it does | Guardrails | Enabled |
|-------|--------------|------------|---------|
| `POST /cohere/v2/embed` | Embeddings in Cohere's shape (float, int8, uint8, binary, ubinary) | Request | Always |
| `POST /cohere/v2/rerank` | Rerank (`cohere` and `cohere_rerank` providers) | Request | Always |
| `POST /cohere/v2/parse` | Parse an image document with `parse-v5.0` | - | Always |
| `POST /cohere/v1/tokenize`, `/cohere/v1/detokenize` | Tokenize text or turn tokens back into text (no model call) | - | Always |
| `/cohere/v2/batches`, `/cohere/v2/batches/{id}`, `:cancel` | Create, list, get and cancel batches | - | When the deployment enables batches |
| `/cohere/v1/embed-jobs`, `/{id}`, `/{id}/cancel` | Create, list, get and cancel embed jobs | - | When the deployment enables batches |
| `/cohere/v1/datasets`, `/usage`, `/{id}` | Upload (multipart), list, get, delete datasets and read usage | - | When the deployment enables files |

Batch, embed-job and dataset ids belong to the Cohere account that created them, so later calls must use the same app. Cohere's raw model list and API key check are not exposed; the gateway's model list applies the app's model visibility.

## ElevenLabs

`elevenlabs` calls `https://api.elevenlabs.io` for text to speech, speech to text and ElevenLabs' other generation APIs (see [ElevenLabs routes](#elevenlabs-routes)). It takes one API key; the console always uses that endpoint. Through the Management API you can instead set `base_url` to one of ElevenLabs' own hosts (`https://api.us.elevenlabs.io` or the data-residency hosts `https://api.eu.residency.elevenlabs.io`, `https://api.in.residency.elevenlabs.io`, `https://api.sg.residency.elevenlabs.io`); any other value is refused. ElevenLabs serves speech only, so it has no chat or embeddings.

| Provider type | Console tile and API | What one key serves |
|---------------|----------------------|---------------------|
| `elevenlabs` | **ElevenLabs** › Speech | Text to speech with the Eleven v4, v3, Multilingual and Flash models, speech to text with the Scribe models, and ElevenLabs' other generation APIs (dialogue, sound effects, music, voice changer, voice design, dubbing). |

### Add the provider

1. Open **Settings > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Select the **ElevenLabs** tile ("Text to speech & speech to text"), then **Speech**.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

The gateway lists the text-to-speech models your key can use from ElevenLabs' `/v1/models`, plus the models ElevenLabs does not list there: the Scribe models (`scribe_v3`, `scribe_v2`, `scribe_v2_medical`, `scribe_v1`), `eleven_text_to_sound_v2` (sound effects), `music_v1` (music), `eleven_multilingual_sts_v2` and `eleven_english_sts_v2` (voice changer) `eleven_multilingual_ttv_v2` (voice design) and `elevenlabs-dubbing` (dubbing). Select the ones the app may use. Validation reads that list, so checking a key generates no audio and costs nothing.

| API | Path | ElevenLabs | Example model |
|-----|------|:----------:|---------------|
| Text to speech (OpenAI shape) | `/openai_compatible/v1/audio/speech` | ✓ | `eleven_flash_v2_5` |
| Speech to text (OpenAI shape) | `/openai_compatible/v1/audio/transcriptions` | ✓ | `scribe_v2` |
| Text to speech (ElevenLabs shape) | `/elevenlabs/v1/text-to-speech/{voice_id}`, `.../stream` | ✓ | `eleven_v3` |
| Speech to text (ElevenLabs shape) | `/elevenlabs/v1/speech-to-text` | ✓ | `scribe_v2` |
| Speech with character timing | `/elevenlabs/v1/text-to-speech/{voice_id}/with-timestamps`, `.../stream/with-timestamps` | ✓ | `eleven_v3` |
| Text to dialogue (several voices) | `/elevenlabs/v1/text-to-dialogue`, `/stream`, `/with-timestamps`, `/stream/with-timestamps` | ✓ | `eleven_v3` |
| Stored transcripts | `GET`/`DELETE /elevenlabs/v1/speech-to-text/transcripts/{transcription_id}` | ✓ | - |
| Sound effects | `/elevenlabs/v1/sound-generation` | ✓ | `eleven_text_to_sound_v2` |
| Music | `/elevenlabs/v1/music`, `/stream`, `/detailed`, `/detailed/stream`, `/plan`, `/stem-separation`, `/video-to-music` | ✓ (paid ElevenLabs plan) | `music_v1` |
| Voice changer | `/elevenlabs/v1/voice-changer/{voice_id}`, `/stream` | ✓ | `eleven_multilingual_sts_v2` |
| Audio isolation | `/elevenlabs/v1/audio-isolation`, `/stream` | ✓ | - |
| Voice design | `/elevenlabs/v1/text-to-voice/design`, `/create-previews`, `/{voice_id}/remix`, `/elevenlabs/v1/text-to-voice` | ✓ (paid ElevenLabs plan) | `eleven_multilingual_ttv_v2` |
| Forced alignment | `/elevenlabs/v1/forced-alignment` | ✓ | - |
| Dubbing | `/elevenlabs/v1/dubbing` (create, list), `/{dubbing_id}` (get, delete), `/{dubbing_id}/audio/{language}`, `/{dubbing_id}/transcript/{language}` | ✓ | `elevenlabs-dubbing` |
| Models and voices | `GET /elevenlabs/v1/models`, `/v1/voices`, `/v2/voices`, `/v1/voices/{voice_id}`, `/v1/shared-voices` | ✓ | - |
| Speech translation, chat, embeddings | - | - (ElevenLabs has none) | - |
| Realtime WebSocket speech, voice agents (Agents platform), voice cloning, Studio, account and workspace APIs | - | - (not routed) | - |

Every `/elevenlabs/` route goes to the app's ElevenLabs provider; a `model_id` must be one of the app's models (otherwise `403 model_access_denied`). When a request leaves `model_id` out, the model ElevenLabs uses by default is the one checked and sent: `eleven_multilingual_v2` for speech, `eleven_v3` for dialogue, `eleven_text_to_sound_v2` for sound effects, `music_v1` for music and `eleven_english_sts_v2` for the voice changer. Voice design, previews, remix and saving a designed voice need `eleven_multilingual_ttv_v2` among the app's models. Dubbing takes no model, so every dubbing route (create, list, get, delete, audio, transcript) needs `elevenlabs-dubbing` among the app's models: dubbing projects belong to the ElevenLabs account, so only apps you enable can create, read or delete them. Reading or deleting a stored transcript likewise needs one of the Scribe models among the app's models. Content-based policy rules see the text each route sends (the same fields guardrails scan), never a `messages` or `input` field the client adds. A form that sends `model_id` twice, or a part without a plain `name="..."`, is refused with `400`.

Text that leaves the gateway is scanned by guardrails in full: the text to speak and its `previous_text` / `next_text`, every dialogue line, sound and music prompts, music styles and lyrics (`music_v1` sections and `music_v2` chunks, including a plan's source plan), voice descriptions, alignment text and dubbing names. A blocked request answers 400; redacted text is what ElevenLabs receives. Stored transcripts (every channel and any transcript edit) and dubbing transcripts (JSON, SRT and WebVTT) are scanned before they are returned. Uploaded audio and video are forwarded unchanged and are not scanned. ElevenLabs refusals keep ElevenLabs' status and code, marked `X-Quilr-Error-Source: upstream`.

### ElevenLabs examples

```bash
# Text to speech with the OpenAI SDK shape (voice is an ElevenLabs voice id)
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/audio/speech \
  -H "Authorization: Bearer <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model": "eleven_flash_v2_5", "input": "Hello from the gateway.", "voice": "JBFqnCBsd6RMkjVDRZzb", "response_format": "mp3"}' \
  --output hello.mp3

# ElevenLabs' own streaming route: audio arrives as ElevenLabs produces it
curl "https://guardrails-usa-2.quilr.ai/elevenlabs/v1/text-to-speech/JBFqnCBsd6RMkjVDRZzb/stream?output_format=mp3_44100_128" \
  -H "xi-api-key: <Quilr key>" -H "Content-Type: application/json" \
  -d '{"text": "Hello from the gateway.", "model_id": "eleven_v3"}' --output hello.mp3

# Speech to text with word timings
curl https://guardrails-usa-2.quilr.ai/elevenlabs/v1/speech-to-text \
  -H "xi-api-key: <Quilr key>" -F model_id=scribe_v2 -F file=@meeting.mp3

# Two-voice dialogue
curl https://guardrails-usa-2.quilr.ai/elevenlabs/v1/text-to-dialogue \
  -H "xi-api-key: <Quilr key>" -H "Content-Type: application/json" \
  -d '{"model_id": "eleven_v3", "inputs": [{"text": "Hi there.", "voice_id": "JBFqnCBsd6RMkjVDRZzb"}, {"text": "Hello!", "voice_id": "EXAVITQu4vr4xnSDxMaL"}]}' \
  --output dialogue.mp3

# Sound effect from a prompt
curl https://guardrails-usa-2.quilr.ai/elevenlabs/v1/sound-generation \
  -H "xi-api-key: <Quilr key>" -H "Content-Type: application/json" \
  -d '{"text": "a short door knock", "duration_seconds": 1}' --output knock.mp3
```

With the ElevenLabs SDK, set the base URL to `https://guardrails-usa-2.quilr.ai/elevenlabs` and the API key to your Quilr key; the SDK's `xi-api-key` header carries it. `xi-api-key` is accepted on the `/elevenlabs/` routes only; the OpenAI-shaped routes take `Authorization: Bearer`, `api-key` or `x-api-key`.

### ElevenLabs behavior

| Topic | ElevenLabs |
|-------|------------|
| Voices | `voice` (OpenAI shape) or the path's `voice_id` must be an ElevenLabs voice id from your ElevenLabs account. OpenAI voice names such as `alloy` are not mapped. |
| Audio formats | `response_format` `mp3` (default), `opus`, `pcm` (24 kHz) and `wav` (24 kHz) map to ElevenLabs formats; you can also pass an ElevenLabs `output_format` value such as `mp3_44100_192`. `aac` and `flac` are refused with `400`. Some formats need a higher ElevenLabs plan. |
| Unsupported OpenAI options | `instructions`, `stream_format: "sse"` on speech, and `prompt`, `stream=true`, `srt` and `vtt` on transcription are refused with `400` rather than ignored. `webhook` and `use_multi_channel` work on `/elevenlabs/v1/speech-to-text` only. |
| Streaming | The `/stream` routes (speech, dialogue, music, voice changer, audio isolation) relay audio as it arrives. If ElevenLabs fails partway, the transfer ends with an error rather than as a complete file. The OpenAI-shaped speech route returns the whole file. |
| Transcripts | `verbose_json` returns the text, language, duration and word timings. |
| Guardrails | Every text ElevenLabs receives is scanned: the text to speak with `previous_text` and `next_text`, and transcription `keyterms` and `transcript_edit`. The returned transcript is scanned too; a redacted transcript is returned without word timings, entities or extra export formats, since those repeat the text. `webhook=true` and `transcript_edit` are refused with `400` on `/elevenlabs/v1/speech-to-text` while the app's guardrails or a QuilrQL policy apply: ElevenLabs would deliver a webhook transcript without the gateway seeing it, and `transcript_edit` returns a second, edited transcript that is not scanned. Query parameters such as `enable_logging=false` (zero retention) are passed to ElevenLabs unchanged. Uploaded audio is forwarded unchanged and never logged. |
| Billing | Text to speech per character sent ($0.08 per 1,000 for v4, v3 and Multilingual v2; $0.04 for v4 Turbo, v3 Conversational, Flash and Turbo); speech to text per second of audio from ElevenLabs' reported duration ($0.20 per hour, `scribe_v2_medical` included). Options ElevenLabs charges extra for are billed too: `keyterms` (+$0.05 per hour, and at least 20 seconds with more than 100 keyterms), `transcript_edit` (+$0.07 per hour, at least 10 seconds), `detect_speaker_roles` (+10%), and `use_multi_channel` (every channel at the full duration). The request log shows how the billed audio was reached. The other APIs are billed at ElevenLabs' list prices: sound effects $0.12 and music $0.15 per minute of generated audio; voice changer and audio isolation $0.12 per minute of audio sent; dubbing $0.50 per minute of the uploaded media ($0.33 with `watermark=true`). Voice design, forced alignment, stem separation and music plans have no published price and are logged as unpriced. Every call also logs the credits ElevenLabs reports, and when ElevenLabs reports the exact charge in US dollars (transcription), that charge is the logged cost. Speech requests count toward request limits; token and spend budgets do not charge them. |
| Errors | ElevenLabs' status code is kept and its error status (for example `invalid_api_key`) becomes `error.code`; ElevenLabs' message is not passed through because it can quote your text. |

### ElevenLabs routes {#elevenlabs-routes}

ElevenLabs' own APIs, in ElevenLabs' request and response format, for ElevenLabs providers only. Point the ElevenLabs SDK at `https://guardrails-usa-2.quilr.ai/elevenlabs`. Every route below is on by default.

| Route | What it does | Guardrails | Model checked |
|-------|--------------|------------|---------------|
| `POST /elevenlabs/v1/text-to-speech/{voice_id}`, `/stream`, `/with-timestamps`, `/stream/with-timestamps` | Speech, whole file or streamed, optionally with character timing | Request (`text`, `previous_text`, `next_text`) | `model_id`, default `eleven_multilingual_v2` |
| `POST /elevenlabs/v1/text-to-dialogue`, `/stream`, `/with-timestamps`, `/stream/with-timestamps` | Several voices in one clip | Request (every line) | `model_id`, default `eleven_v3` |
| `POST /elevenlabs/v1/speech-to-text` | Transcribe uploaded audio or video | Request (`keyterms`, `transcript_edit`) and response | `model_id` (required) |
| `GET`, `DELETE /elevenlabs/v1/speech-to-text/transcripts/{transcription_id}` | Read or delete a stored transcript | Response (every channel and edit) | Any `scribe_*` model |
| `POST /elevenlabs/v1/sound-generation` | Sound effect from a prompt | Request (`text`) | `model_id`, default `eleven_text_to_sound_v2` |
| `POST /elevenlabs/v1/music`, `/stream`, `/detailed`, `/detailed/stream` | Compose music | Request (prompt, styles, lyrics) | `model_id`, default `music_v1` |
| `POST /elevenlabs/v1/music/plan` | Build a composition plan | Request (prompt and source plan) | `model_id`, default `music_v1` |
| `POST /elevenlabs/v1/music/video-to-music` | Music for an uploaded video | Request (`description`, `tags`) | `model_id`, default `music_v1` |
| `POST /elevenlabs/v1/music/stem-separation` | Split uploaded audio into stems | - (audio only) | - |
| `POST /elevenlabs/v1/voice-changer/{voice_id}`, `/stream` | Re-voice uploaded speech | - (audio only) | `model_id`, default `eleven_english_sts_v2` |
| `POST /elevenlabs/v1/audio-isolation`, `/stream` | Remove background noise | - (audio only) | - |
| `POST /elevenlabs/v1/text-to-voice/design`, `/create-previews`, `/{voice_id}/remix`, `POST /elevenlabs/v1/text-to-voice` | Design, preview, remix and save a voice | Request (voice description, preview text, voice name) | `eleven_multilingual_ttv_v2` |
| `POST /elevenlabs/v1/forced-alignment` | Align text to uploaded audio | Request (`text`) | - |
| `/elevenlabs/v1/dubbing` (create, list), `/{dubbing_id}` (get, delete), `/{dubbing_id}/audio/{language_code}` | Dub uploaded media and fetch the result | Request (`name`) | `elevenlabs-dubbing` |
| `GET /elevenlabs/v1/dubbing/{dubbing_id}/transcript/{language_code}` | Dubbing transcript (JSON, SRT or WebVTT) | Response | `elevenlabs-dubbing` |
| `GET /elevenlabs/v1/models` | List models, filtered to the app's models and its policy | - | - |
| `GET /elevenlabs/v1/voices`, `/v2/voices`, `/v1/voices/{voice_id}`, `/v1/shared-voices` | List voices | - | - |

Stored transcripts, dubbings and designed voices belong to the ElevenLabs account that created them, so later calls must use the same app.

## Endpoint families

Moderations, images, completions (including DeepSeek fill-in-the-middle), files, batches and videos are served under `/openai_compatible/v1/` in the OpenAI shape for the providers that support them:

| Family | Providers |
|--------|-----------|
| Moderations | `openai`, `mistral`, `general` |
| Images | `openai`, `azureopenai`, `gemini_chatcompletions`, `general`, `meta` |
| Completions | `openai`, `azureopenai`, `deepseek`, `cerebras`, `general` |
| Files (off by default) | `openai`, `azureopenai`, `mistral`, `xai` |
| Batches (off by default) | `openai`, `azureopenai`, `mistral` |
| Videos (off by default) | `openai` |

Mistral OCR and FIM, and xAI images, videos and batches, have their own [vendor routes](#vendor-routes) under `/mistral/` and `/xai/`. These routes enforce access, model allow-lists and limits but are not scanned by guardrails. See [Endpoint Families](../api-reference/endpoint-families).

## Decision models

Decision models answer typed questions about text or JSON with probabilities instead of generated text. Use them for classification, routing, ranking and yes/no gates. Three providers serve them:

| Provider | Provider type | Models | `model` value |
|----------|---------------|--------|---------------|
| Microsoft-Decision-1 on Azure AI Foundry | `azureopenai` | Your Microsoft-Decision-1 deployment | The deployment name |
| TypeSafe | `typesafe` | Jev: `jev-latest`, `jev-preview`, `jev-1.14.0`, `jev-1.13.0` | A Jev model id or alias |
| Perplexity | `perplexity` | `pplx-decider-latest`, `pplx-decider-flash-latest`, `pplx-decider-v1.3`, `pplx-decider-flash-v1.3`, `pplx-decider-v1.2`, `pplx-decider-flash-v1.2` (the aliases select v1.3) | A decider id or alias (the `perplexity/` prefix also works) |

Call any of them in either format:

| Format | Path | Questions | Answers |
|--------|------|-----------|---------|
| OpenAI Decisions | `/openai_compatible/v1/decisions` | `input` and a `questions` array of `predicate`, `choice` and `score` | An `answers` array in question order |
| System One | `/typesafe/v1/systemone`, or `/perplexity/v1/decisions` (Perplexity's own path, for the Perplexity SDK) | `state` and a `questions` map of `noul`, `choice` and `score` | An `answers` map keyed by question name |

The three question types:

| OpenAI Decisions | System One | Answer |
|------------------|------------|--------|
| `predicate` | `noul` | A probability from 0 to 1 that the statement is true |
| `choice` with `choices` | `choice` with a `criteria` map | The chosen option, a probability per option and a confidence |
| `score` with `levels` | `score` with a `criteria` list | A score on the levels, a probability per level and a confidence |

### Microsoft-Decision-1 on Azure

1. In Azure AI Foundry, deploy **Microsoft-Decision-1** under a name of your choice (Azure does not allow the name `Microsoft-Decision-1` itself), for example `decision-1`.
2. Add an Azure provider (`azureopenai`) with the resource endpoint and key from the deployment details page. **Check key and list models** lists the deployment as a decision model, or add its name yourself. Model validation checks it on the decision route, since the model has no chat route.
3. Send the deployment name as `model`.

### TypeSafe

`typesafe` calls `https://api.typesafe.ai/v1`. It takes one API key; the base URL is fixed by QuilrAI, and any `base_url` sent through the Management API is ignored. TypeSafe serves only decision models, so the provider is available on the decision routes and nowhere else.

1. Open **Settings > Models > Models** and click **Add your own models** (the same picker appears when you create or edit an app).
2. Search for `typesafe` and select the **TypeSafe** tile ("Decision models · Direct API"). It has one API, **System One**.
3. Keep or edit the **Provider label**, paste the **API key**, click **Check key and list models**, then select the models and save. See [Providers and Models](./providers-and-models#add-a-provider).

TypeSafe lists the aliases `jev-latest` and `jev-preview`; the gateway also lists the versioned `jev-1.14.0` and `jev-1.13.0` so an app can pin a version. All four are decision models. Model validation sends a one-question System One request for each, which costs a few input tokens. Answers name the version that answered, for example `jev-1.14.0` for `jev-latest`.

**TypeSafe SDK:** point the SDK at the gateway and use your Quilr key. Pass `compression=False`: the SDK compresses request bodies of 1 KB or more with zstd on Python 3.14 and later or with the `typesafe-sdk[zstd]` extra, and the gateway refuses zstd bodies with `415`.

```python
from typesafe_sdk import TypeSafeClient, Noul, Choice

client = TypeSafeClient(
    api_key="<Quilr key>",
    base_url="https://guardrails-usa-2.quilr.ai/typesafe",
    model="jev-latest",
    compression=False,
)
response = client.system_one(
    state="I was charged twice for my plan. Please refund the duplicate charge.",
    questions={
        "refund": Noul(instructions="Is the customer asking for a refund?"),
        "team": Choice(instructions="Which team should handle this ticket?",
                       criteria={"billing": "Charges and refunds", "engineering": "Bugs and outages"}),
    },
)
print(response.answers["refund"].noul, response.answers["team"].choice)
print([model.name for model in client.models.list().models])
```

`client.models.list()` calls `GET /typesafe/v1/models`, which returns the decision models the app may use in TypeSafe's format. It is answered from the app's configuration, so `release_date` is empty.

### Perplexity decisions {#perplexity-decisions}

A [Perplexity provider](#perplexity) also serves Perplexity's decision models (its Decisions API, `https://api.perplexity.ai/v1/decisions`, which takes the System One format). Select the `pplx-decider` models with your other Perplexity models. `pplx-decider-latest` selects `pplx-decider-v1.2` and `pplx-decider-flash-latest` selects `pplx-decider-flash-v1.2`.

**Perplexity SDK:** point the SDK at `https://guardrails-usa-2.quilr.ai/perplexity` and use your Quilr key; `client.decisions.create(...)` calls `POST /perplexity/v1/decisions`.

```python
from perplexity import Perplexity

client = Perplexity(api_key="<Quilr key>", base_url="https://guardrails-usa-2.quilr.ai/perplexity")
response = client.decisions.create(
    model="pplx-decider-latest",
    state={"review": "The headphones sound great, but the battery stopped charging after two weeks."},
    questions={"defect": {"type": "noul", "instructions": "Does the review report a product defect?"}},
)
print(response.answers["defect"].noul)
```

### Decision model examples

```bash
curl https://guardrails-usa-2.quilr.ai/openai_compatible/v1/decisions \
  -H "Authorization: Bearer <Quilr key>" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "decision-1",
    "input": "The API returns 500 on every call.",
    "questions": [
      {"type": "choice", "name": "team", "instructions": "Which team should handle this ticket?",
       "choices": [{"value": "billing", "description": "Charges and refunds"},
                   {"value": "engineering", "description": "Bugs and outages"}]}
    ]
  }'
```

The same question in System One format, on TypeSafe:

```bash
curl https://guardrails-usa-2.quilr.ai/typesafe/v1/systemone \
  -H "Authorization: Bearer <Quilr key>" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "jev-latest",
    "state": "The API returns 500 on every call.",
    "questions": {
      "team": {"type": "choice", "instructions": "Which team should handle this ticket?",
               "criteria": {"billing": "Charges and refunds", "engineering": "Bugs and outages"}}
    }
  }'
```

```json
{
  "model": "jev-1.14.0",
  "answers": {
    "team": {"type": "choice", "choice": "engineering", "confidence": 0.9,
             "probabilities": {"billing": 0.05, "engineering": 0.95}}
  },
  "usage": {"input_tokens": 120, "output_tokens": 3}
}
```

Use your Azure deployment name, a Jev model or a `pplx-decider` model as `model` in either format.

### Decision model behavior

| Topic | Behavior |
|-------|----------|
| Upstream | Azure: `<resource>/providers/microsoft/v1/systemone`. Any endpoint copied from the portal works (`/openai/v1`, `/models` and project URLs are trimmed to the resource). TypeSafe: `https://api.typesafe.ai/v1/systemone` with the stored key as a bearer token. Perplexity: `https://api.perplexity.ai/v1/decisions` with the stored key as a bearer token. |
| Format conversion | OpenAI Decisions requests are converted to System One and the answers converted back. Text parts of `input` join into the state; `safety_identifier` is dropped. System One requests are forwarded as sent. |
| Guardrails | Scan the input or state and every question field before conversion, including object keys. Answers are probabilities and your own labels, so they are not scanned. |
| Not covered | Images, Box questions, audio and video, refused with `400 decision_media_not_supported` (Microsoft-Decision-1 reads text and JSON only; TypeSafe's image support is a preview; image content could not be scanned). No streaming. |
| Compression | Request bodies may be gzip or deflate encoded. zstd is refused with `415 invalid_content_encoding`. |
| Routing | Decision routes serve only Azure, TypeSafe and Perplexity providers. They never join a routing group or route. Chat Completions refuses TypeSafe models. |
| Model access | A request reaches only models listed in the serving provider's models; any other model is refused with `403 model_access_denied`. An Azure provider with no models listed serves every deployment. |
| Billing | Input tokens are charged ($0.042 per 1M on Azure and TypeSafe; $0.02 for `pplx-decider` and $0.01 for `pplx-decider-flash` on Perplexity); output tokens are free. Token, quota and budget limits apply as on other routes. |
| Errors | Gateway errors use the OpenAI `{"error": {...}}` shape. TypeSafe's and Perplexity's own errors are returned as they sent them. |

## Assistants API

`/openai_assistants/` serves the OpenAI Assistants API (threads, runs, file search) through `openai_assistants` and `openai_assistants_azure`. Use it only for apps already built on Assistants.

## Realtime API

`wss://<base>/openai_realtime/v1/realtime` is a websocket passthrough for OpenAI Realtime voice and text, served by `openai_realtime` and `openai_realtime_azure`. Aliases: `/openai/v1/realtime`, `/openai/realtime`, `/openai_realtime/openai/v1/realtime`, `/openai_realtime/openai/realtime`.

The Quilr key is accepted, in priority order, as an `Authorization: Bearer` header, an `api-key` header, an `api-key` or `api_key` query parameter, an `authorization` query parameter, or the `openai-insecure-api-key.<key>` subprotocol (stripped before forwarding).

:::note Guardrails coverage
Guardrails are not yet applied to live Realtime events. Session logging (handshake status, byte counts, usage) still runs.
:::

## Selecting a Provider on Multi-Provider Apps

When an app has several providers that can serve a request, choose one by provider type or label. Without a selector, the gateway uses the one enabled provider that has the requested model; if several have it, one is selected at random.

| Endpoint | Body field | Header | Query parameter |
|----------|-----------|--------|-----------------|
| Chat Completions, Anthropic Messages, Vertex AI, Embeddings, Rerank, Responses, Decision models | `provider` or `provider_label` | `X-Provider-Name` / `X-Provider-Label` | - |
| Sarvam native (multipart routes: as a form field) | `provider` or `provider_label` | `X-Provider-Name` / `X-Provider-Label` | - |
| Realtime | - | `X-Provider-Name` / `X-Provider-Label` | `provider` or `provider_label` |

For apps linked to [platform providers](./providers-and-models), the label is the platform provider's label.

## SDK

`/sdk/v1/check` scans text, messages or JSON for guardrail findings without calling any LLM. On gateway deployments with SDK attachment support, request checks also inspect inline images, documents and data URLs embedded in text using the app's [attachment protections](../protect/attachment-scanning). Create an app with the `quilr_sdk` provider. Install with `pip install quilrai` or `npm install quilrai`. See [SDK Mode](./sdk-mode#images-and-documents-request-checks), or try it in the [LLM Gateway Playground](/llm-gateway-playground).

## Microsoft Copilot Studio

Create an app with the `copilot_studio` provider and register `https://guardrails-usa-2.quilr.ai/copilot_studio/<Quilr key>` (or your region) in Power Platform. Copilot Studio calls `/validate` and `/analyze-tool-execution` before tool execution. Block, redact and partial-redact outcomes return `blockAction: true`; scanning errors fail open. See [Copilot Studio](../../integrations/pull-ai-usage-and-inventory/microsoft-copilot-studio).
