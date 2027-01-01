<div align="center">

# DeTLeng AI

### One platform. Multiple AI possibilities.

**Intelligent multi-provider routing · Controlled AI access · Transparent usage**

**Human-led, AI-assisted development | Controlled live pilot**

[![Live platform](https://img.shields.io/badge/Explore-Live%20Platform-087e79?style=for-the-badge)](https://ai.detleng.com/)
[![Routing logic](https://img.shields.io/badge/Discover-Why%20this%20AI%3F-142c42?style=for-the-badge)](https://ai.detleng.com/why-this-ai.html)
[![Technical review](https://img.shields.io/badge/Review-Technical%20Due%20Diligence-087e79?style=for-the-badge)](https://ai.detleng.com/technical-due-diligence.html)

[![Development journey](https://img.shields.io/badge/Read-How%20We%20Built%20It-225d50?style=for-the-badge)](https://ai.detleng.com/how-we-built-it.html)
[![Interactive script](https://img.shields.io/badge/Explore-Video%20Script-142c42?style=for-the-badge)](https://ai.detleng.com/beyond-coding-video-script.html)
[![Employer access](https://img.shields.io/badge/Request-Employer%20Evaluation-8a641c?style=for-the-badge)](mailto:info@detleng.com?subject=DeTLeng%20AI%20Employer%20Evaluation%20Access)

**Designed and directed by Muhammad Naveed Ishaque, with ChatGPT as an AI development collaborator.**

*From a conversation to a live platform.*

</div>

---

## Start here

| If you are a… | Your next step |
| --- | --- |
| Visitor | [Explore the live platform](https://ai.detleng.com/) and its public showcase. |
| Hiring manager or technical reviewer | [Open the Technical Due Diligence Pack](https://ai.detleng.com/technical-due-diligence.html). |
| Developer or AI engineer | [Understand the routing decisions](https://ai.detleng.com/why-this-ai.html) and inspect the [public preview code](src/). |
| Employer interested in hands-on evaluation | [Request an invitation](mailto:info@detleng.com?subject=DeTLeng%20AI%20Employer%20Evaluation%20Access). |
| Learner or educator | [Read the development story](https://ai.detleng.com/how-we-built-it.html), [explore the interactive documentary script](https://ai.detleng.com/beyond-coding-video-script.html), or [watch Beyond Coding](https://www.youtube.com/watch?v=8qBRKH7EEck). |

> [!IMPORTANT]
> This repository is a deliberately limited **public portfolio preview**, not the complete live production application. The repository's v0.6.10 preview contains simulated functionality. The separately deployed Cloudflare application progressed through a controlled live pilot and employer evaluation editions. Live capabilities described below belong to that application, not to this static checkout.

## Contents

- [Executive summary](#executive-summary)
- [The development journey](#the-development-journey)
- [System architecture](#system-architecture)
- [Why this AI? — routing logic](#why-this-ai--routing-logic)
- [Controlled AI requests and accounting](#controlled-ai-requests-and-accounting)
- [Employer evaluation access](#employer-evaluation-access)
- [Role-based communication](#role-based-communication)
- [Security and deployment](#security-and-deployment)
- [Technical evidence and testing](#technical-evidence-and-testing)
- [Explore this repository](#explore-this-repository)
- [Current scope and roadmap](#current-scope-and-roadmap)
- [Beyond Coding — the human–AI story](#beyond-coding--the-humanai-story)
- [Contact and professional review](#contact-and-professional-review)

## Executive summary

DeTLeng AI is a multi-provider AI application designed to answer a practical question: **which AI should handle a particular task, under what conditions, and how can that decision be made transparent to the user?**

Connecting to an AI API is only the starting point. The project's central contribution is an application-level orchestration layer that brings together task classification, model recommendations, provider permissions, budget and token allowances, real response delivery, usage evidence and delegated employer evaluation.

Rather than asking every provider to answer every prompt, the router evaluates configured criteria, recommends an eligible provider and sends the request to the selected service when live generation is authorized.

| Capability | Live pilot scope |
| --- | --- |
| Multi-provider integration | OpenAI GPT, Anthropic Claude and Google Gemini |
| Intelligent recommendation | Configured task-fit rules and estimated costs |
| User control | Automatic recommendation or manual selection of an eligible provider |
| Access management | Owner, employer evaluator and client workflows |
| Usage visibility | Provider-reported model, tokens and estimated USD cost |
| Budget control | Account and group allowances; request reservations; global live cap |
| Employer evaluation | Invitation-based access, delegated test clients and limited entitlements |
| Communication | Scoped support conversations and unread-message tracking |
| Cloud infrastructure | Cloudflare Workers, static assets and D1 persistence |
| Public documentation | Technical evidence pack, interactive routing explanation and documentary |

**The project is an application and routing engine, not a newly trained foundation model.** Its value is in the decision, integration, controls and experience surrounding existing AI services.

## The development journey

The work began with a conversation and a simple question about connecting several AI systems. Through experiments, versioned implementations, failed attempts, testing and reflection, that question developed into a functioning platform.

```mermaid
flowchart TD
    A["Conversation"] --> B["Idea: choose the appropriate AI"]
    B --> C["Experiments and prototypes"]
    C --> D["Provider integration and routing"]
    D --> E["Authentication and usage controls"]
    E --> F["Cloudflare deployment"]
    F --> G["Controlled live platform"]
    G --> H["Employer evaluation and evidence pack"]
    C -. "Review and refine" .-> B
    H -. "Feedback" .-> D
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class B,G,H focus
```

| Milestone | What changed |
| --- | --- |
| 26 December 2026 | Project exploration and early prototypes. |
| Iterative development | Public showcase, provider adapters, live requests, budgets and administrative controls. |
| Break and reflection | Time to reconsider what mattered most: the router and the experience, not simply API connectivity. |
| 28 December 2026 | Public preview release checkpoint v0.6.10. |
| 30 December 2026 | Operational live-pilot milestone, with continued refinement. |
| 31 December 2026 | Employer evaluation, delegated client testing and communication improvements. |
| 1 January 2027 | Technical evidence prominently showcased on the public landing page and documentation consolidated. |

This timeline describes project milestones, not uninterrupted working hours. Detailed version notes and the interactive case study provide the wider journey.

### Two collaborators, one shared project

```mermaid
flowchart TD
    H["Human direction: goals, decisions and feedback"] --> R["Review, test and refine"]
    A["AI assistance: design, code and debugging"] --> R
    R --> P["Shared progress"]
    P --> H
    P --> A
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class R,P focus
```

The human collaborator defined the requirements, challenged design decisions, operated deployment tools, performed live browser tests and determined when the experience was satisfactory. ChatGPT supported implementation, technical exploration, debugging, documentation and iterative review. The live application's provider connections are separate from that development collaboration.

[Read the complete development journey →](https://ai.detleng.com/how-we-built-it.html)

## System architecture

DeTLeng AI separates public documentation, authenticated application workflows, routing decisions, provider calls and persistent usage records.

The following is a conceptual view of the live application, not an exposure of private implementation details.

```mermaid
flowchart TD
    V["Public visitor"] --> P["Public showcase and documentation"]
    U["Authorized client or employer"] --> W["Cloudflare Worker"]
    O["Owner administration"] --> W
    W --> A["Authentication and scoped permissions"]
    A --> R["DeTLeng AI routing engine"]
    R --> Q["Budget, token and request controls"]
    Q --> G["OpenAI GPT"]
    Q --> C["Anthropic Claude"]
    Q --> M["Google Gemini"]
    G --> S["Response and usage settlement"]
    C --> S
    M --> S
    S --> U
    A <--> DB[("Cloudflare D1")]
    Q <--> DB
    S --> DB
    W --> P
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class W,R,Q focus
```

| Layer | Responsibility |
| --- | --- |
| Public interface | Project showcase, demonstration, routing explanation and technical review materials. |
| Authenticated workspace | Prompts, provider selection, response display, account controls and usage dashboard. |
| Cloudflare Worker | Serves approved assets and handles application requests; enforces server-side boundaries. |
| Routing engine | Classifies the task, filters eligible providers and recommends a fit using configured rules. |
| Provider adapters | Submit authorized requests and normalize provider responses and usage. |
| Cloudflare D1 | Persists accounts, sessions, grants, group membership, request tracking, usage and support messages. |
| Administration | Manages access, limits, provider permissions, usage inspection and recovery workflows. |

<details>
<summary><strong>Technology stack and working environment</strong></summary>

| Technology | Purpose |
| --- | --- |
| HTML, CSS, JavaScript | Responsive public and authenticated interfaces; interactive documentation |
| JavaScript / Node.js tooling | Router and application development; local regression testing |
| Cloudflare Workers | Server-side application runtime and deployment |
| Cloudflare D1 | Persistent application data |
| Cloudflare static assets | Delivery of approved frontend resources |
| Wrangler | Cloudflare configuration and controlled deployment workflow |
| OpenAI, Anthropic, Google APIs | Selected live AI providers |
| Windows and PowerShell | Local installation, backups, package handling and release operations |
| Git and GitHub | Version control and reviewed public portfolio preview |

</details>

## Why this AI? — routing logic

**The router decides which eligible provider is recommended; the selected model generates the answer.** These are two different responsibilities.

The current engine uses deterministic rules, not a live benchmark tournament between providers. It does not claim that one model is universally the best.

```mermaid
flowchart TD
    P["User prompt and routing preference"] --> T["Classify task and estimate size"]
    T --> F["Filter allowed, available and verified providers"]
    F --> E{"Eligible provider exists?"}
    E -->|No| N["Explain unavailable access or limits"]
    E -->|Yes| R{"Routing preference"}
    R -->|"Best fit"| B["Configured task fit first, then estimated cost"]
    R -->|"Budget conscious"| C["Estimated cost first, then configured task fit"]
    B --> Q["Recommend a provider with explanation"]
    C --> Q
    Q --> M["User accepts or selects an eligible provider"]
    M --> V["Validate and reserve at generation time"]
    V --> A["Call selected AI provider"]
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class T,F,Q focus
```

### Routing criteria

| Criterion | How it is used |
| --- | --- |
| Task type | Rules classify broad categories of work from the prompt. |
| Capability and task fit | The engine uses configured provider suitability scores. |
| Provider status | Disabled, paused, unverified or unavailable candidates are excluded as applicable. |
| Account authorization | Only permitted providers and live-access grants may be used. |
| Input and output limits | Estimated prompt size and selected output cap affect eligibility and quoting. |
| Estimated cost | Configured pricing supports best-fit tie-breaking and budget-conscious ranking. |
| Available budget and tokens | A recommendation cannot override the relevant account and platform constraints. |

<details>
<summary><strong>Who evaluates AI quality?</strong></summary>

In the present pilot, configured rules and suitability scores are authored and maintained by the platform's human-led development process. The router applies those rules; it does not independently measure the factual accuracy or response quality of every provider in real time.

A future benchmark-driven system could introduce representative test prompts, repeatable quality evaluation rubrics, measured latency, cost and human feedback. Until that is implemented and validated, the recommendation is a **rule-based estimate of suitability**, not an empirical quality ranking.

</details>

### Provider scope

| Provider | Pilot status |
| --- | --- |
| OpenAI GPT | Integrated; live calls tested |
| Anthropic Claude | Integrated; live calls tested |
| Google Gemini | Integrated; live calls tested |
| Mistral AI | Displayed as a provider family; paused in the documented live pilot |

Availability is subject to configuration and account permissions, not a guarantee of current uptime.

[Explore the interactive Why this AI? explanation →](https://ai.detleng.com/why-this-ai.html)

## Controlled AI requests and accounting

Provider selection alone does not authorize spending. A live generation request passes through eligibility and allowance checks before submission. A recommendation by itself does not generate a paid model response.

```mermaid
sequenceDiagram
    participant U as User
    participant W as DeTLeng API
    participant D as D1 usage ledger
    participant P as Selected provider
    U->>W: Request recommendation
    W-->>U: Eligible provider and estimate
    U->>W: Confirm generation
    W->>D: Validate limits and reserve allowance
    D-->>W: Reservation result
    alt Authorized request
        W->>P: Submit prompt
        P-->>W: Response and usage
        W->>D: Record settlement and release reservation
        W-->>U: Answer, model, tokens and estimated cost
    else Request not authorized
        W-->>U: Explain restriction
    end
```

The application accounts for estimated usage, available balances and held reservations. If a provider outcome is uncertain, an unresolved reservation is treated conservatively rather than blindly retrying a potentially chargeable request. Administrative recovery can be used where appropriate.

| Displayed value | Meaning |
| --- | --- |
| Allocated | Authorized account allowance |
| Estimated used | Recorded estimate of consumed usage |
| Held | Allowance temporarily reserved for pending or unresolved requests |
| Available | Remaining spend headroom after applicable usage and reservations |
| Tokens used / held / available | Token equivalents of those usage states |

These are platform estimates and authorization controls, not provider invoices or refundable wallet funds.

## Employer evaluation access

> **Don't just watch. Experience it.**

The employer evaluation edition extends the portfolio beyond screenshots and source code. An invited reviewer can try a limited AI workspace, create authorized test clients, manage their permissions and investigate the user experience from more than one role.

```mermaid
flowchart TD
    O["Platform owner"] -->|"Invitation and group allowance"| E["Employer evaluator"]
    E -->|"Allocate within authorized limits"| C1["Test client 01"]
    E -->|"Allocate within authorized limits"| C2["Test client 02"]
    E -->|"Allocate within authorized limits"| C3["Test client 03"]
    E --> U["Scoped usage and access management"]
    C1 --> L["Shared parent allowance"]
    C2 --> L
    C3 --> L
    E --> L
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class E,L focus
```

### Example controlled evaluation configuration

| Limit | Illustrative configuration |
| --- | ---: |
| Evaluation period | 7 days |
| Successful sign-ins | 5 |
| Total estimated budget | $0.05 USD |
| Total token allowance | 5,000 |
| Maximum lifetime test clients | 3 |
| Permitted providers | GPT, Claude, Gemini |

These are example limits from the documented test account, not an offer of unlimited access. Actual entitlements are assigned by the owner.

An employer can distribute the parent allowance rather than create independent additional funds. For example, an employer might receive $0.01 / 1,000 tokens for personal testing and allocate $0.02 / 2,000 tokens to a test client. In that illustrative split, $0.02 / 2,000 tokens remains unallocated before any further allocation. Consumption and reservations are accounted for separately.

<details>
<summary><strong>What an employer can evaluate</strong></summary>

1. Sign in using an individually authorized evaluation account.
2. Explore automatic and manual provider selection.
3. Generate a limited real AI response.
4. Inspect the provider-reported model and estimated usage.
5. Create a test client within the delegated lifetime limit.
6. Assign budget, tokens, permitted providers and live-access status.
7. Test a separate client workspace and scoped support conversations.
8. Inspect the effect of quota changes, account restrictions and archiving.

New successful sessions count toward the sign-in limit. Expiry, account revocation and individual/global caps still apply. In this edition, archived test clients retain their allocated quota for the evaluation period, rather than automatically returning it to the pool.

</details>

[Read the technical evidence pack](https://ai.detleng.com/technical-due-diligence.html) · [Request employer evaluation access](mailto:info@detleng.com?subject=DeTLeng%20AI%20Employer%20Evaluation%20Access)

## Role-based communication

Delegated access is meaningful only if the employer can also support the clients they created. Live testing revealed that a client message initially reached the owner without reaching its employer. Iterative fixes introduced employer-scoped conversations, direct employer-to-owner communication and read-state handling.

```mermaid
flowchart TD
    O["Owner"] <-->|"Direct support"| E["Employer"]
    E <-->|"Scoped support"| C["Employer-created client"]
    O <-->|"Direct support"| D["Owner-managed client"]
    O -. "Administrative oversight" .-> C
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class E focus
```

An employer manages its own test-client conversations, not those of another employer. The owner has administrative oversight; ordinary employer–client traffic is not the same as a direct owner notification. Unread state is tracked for the appropriate recipient. Support messages do not require AI model tokens.

## Security and deployment

The production workflow and public GitHub preview are intentionally distinct.

```mermaid
flowchart TD
    L["Private local working project"] --> N["Review and regression tests"]
    N --> R["Prepare reviewed public preview"]
    R --> G["GitHub repository"]
    G --> GP["Static portfolio preview"]
    N --> W["Wrangler controlled deployment"]
    W --> CF["Cloudflare Workers and assets"]
    CF <--> D[("Cloudflare D1")]
    S["Server-side runtime secrets"] --> CF
    CF --> LIVE["Controlled live application"]
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class G,CF,LIVE focus
```

The public repository is a portfolio artifact, not an automatic release pipeline for the live Cloudflare backend. Production deployment is separately managed.

Design controls documented in the live pilot include:

- Separate public and protected owner surfaces, with server-side authorization.
- Authenticated sessions, account access checks and scoped employer/client permissions.
- Provider credentials held on the server, not published in the browser or repository.
- Checked account grants, token and budget limits, and platform live caps.
- Reservation and settlement controls for paid requests.
- Owner controls for access changes, archival, usage inspection and recovery.

These controls describe the design and tested pilot behavior; they are not a claim of independent security certification or universal production readiness.

> [!CAUTION]
> Do not put live credentials, environment secrets, private database content, account passwords, support conversations or production configuration into a public repository. Use only sanitized evidence and the reviewed public preview. Do not send sensitive information through AI prompts.

## Technical evidence and testing

The pilot was evaluated using actual provider requests as well as local regression tests. Live testing helped reveal issues that a purely simulated interface would not expose.

### Example recorded live requests

The following example comes from documented pilot provider testing. Values are historical application estimates, not current prices, bills or comparative performance benchmarks.

| Provider | Tokens (input + output) | Estimated cost (USD) |
| --- | ---: | ---: |
| Gemini | 96 | $0.000203 |
| GPT | 108 | $0.000404 |
| Claude | 228 | $0.001028 |
| **Total** | **432** | **$0.001635** |

For a $0.05 and 5,000-token initial allowance, this example leaves **$0.048365** and **4,568 tokens**, assuming no other usage or reservations.

An additional employer test produced a real GPT answer using 377 tokens at an estimated $0.001596. An output-limit warning correctly indicated that the longer answer could be incomplete. A delegated client separately received a real GPT answer with 157 tokens and an estimated $0.000647 cost.

### What testing revealed

| Scenario | Lesson or observed outcome |
| --- | --- |
| Provider adapters | Documented live responses from three provider families; local adapter tests also exercised mocked responses. |
| Live news prompt | Text-only pilot identified that fresh news could not be verified without a live-search integration. |
| Long output | The interface displayed an output-limit warning rather than presenting a truncated response as complete. |
| Employer allocation | Client creation and allocation were tested separately; a saved grant was subsequently shown and the client generated a response. |
| Role boundaries | Employer and test-client workflows were exercised with separate accounts. |
| Support routing | Testing exposed missing employer visibility; subsequent changes introduced scoped conversations and unread-state controls. |
| Public technical pack | The landing-page link and access behavior were checked in regression testing. |

<details>
<summary><strong>Local automated evidence — scope and limitations</strong></summary>

- The technical-pack integration checkpoint recorded **16 passing local regression tests**, with no failures.
- Offline routing comparison covered **96 scenarios** against the corresponding routing implementation.
- Local tests used mocked provider network calls where applicable; they do not prove external uptime or an independent security audit.
- This public repository does not include the full private production test suite. Ask for a technical walkthrough if deeper verification is needed.

</details>

### Employer technical due diligence

The interactive evidence pack connects the executive summary, architecture, routing logic, delegated evaluation, controls and documented evidence into a single reviewer-facing resource.

**[Open the Technical Due Diligence Pack →](https://ai.detleng.com/technical-due-diligence.html)**

## Explore this repository

The repository is the reviewed static portfolio preview. Its file structure provides a way to inspect the public-facing interface and prototype routing without requiring real credentials or paid AI calls.

| File / directory | Purpose |
| --- | --- |
| [index.html](index.html) | Public preview landing page |
| [workspace.html](workspace.html) | Simulated AI workspace |
| [assets/](assets/) | Preview styles and visual resources |
| [src/router.js](src/router.js) | Public preview routing implementation |
| [src/portal.js](src/portal.js) | Public preview portal behavior |
| [src/showcase.js](src/showcase.js) | Public showcase behavior |
| [PUBLIC-RELEASE.md](PUBLIC-RELEASE.md) | Public release scope and publication notes |

<details>
<summary><strong>Run the public preview locally</strong></summary>

If Git and Python are installed:

```bash
git clone https://github.com/Navid-Ishaq/ai-detleng.git
cd ai-detleng
python -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000) in your browser. Open the public workspace to explore the simulated behavior. This is not a local installation of the private Cloudflare production service; it does not require or provide live provider credentials.

</details>

## Current scope and roadmap

| Available in the documented pilot | Potential future development |
| --- | --- |
| Rule-based recommendations | Versioned, benchmark-driven quality evaluation |
| Three verified provider integrations | Additional providers and model choices |
| Controlled text generation | Richer input and output types where supported |
| Configurable output limits | Larger outputs and use-based paid allowances |
| Account and group usage controls | More scalable entitlement and reporting workflows |
| Single-request text workflow | Conversation memory and context management |
| Explicit lack of verified live search | Dedicated search-grounded answers with sources |

The roadmap describes opportunities, not promised features or release dates. The live pilot is deliberately limited; a provider's full standalone product capabilities are not automatically available through its API integration.

## Beyond Coding — the human–AI story

### One Human. One AI. One Live Platform.

The documentary records a practical approach to working with AI: formulate a problem, translate it into an experiment, inspect the outcome, challenge the assumptions and improve the solution.

It also documents the reality of building: rejected ideas, debugging, security considerations, deployment work, versioned handovers, reflection and the human responsibility for final decisions.

```mermaid
flowchart LR
    I["Think"] --> X["Experiment"]
    X --> B["Build"]
    B --> T["Test"]
    T --> R["Reflect"]
    R --> I
    T --> S["Share the evidence"]
    classDef focus fill:#087e79,color:#fff,stroke:#075e59
    class R,S focus
```

- [How We Built It — interactive project case study](https://ai.detleng.com/how-we-built-it.html)
- [Beyond Coding — interactive video script](https://ai.detleng.com/beyond-coding-video-script.html)
- [Watch Beyond Coding on YouTube](https://www.youtube.com/watch?v=8qBRKH7EEck)
- [SIRAAT AI ACADEMY — educational channel](https://www.youtube.com/@SiraatAIAcademy)

The interactive script and documentation contain additional diagrams, step-by-step explanations and reading controls. This README summarizes the key ideas and links to the full experience.

## Contact and professional review

**Muhammad Naveed Ishaque**  
DeTLeng AI · Human-led, AI-assisted development

| Resource | Link |
| --- | --- |
| Live application | [ai.detleng.com](https://ai.detleng.com/) |
| Professional portfolio | [portfolio.detleng.com](https://portfolio.detleng.com/) |
| Technical review | [Technical Due Diligence Pack](https://ai.detleng.com/technical-due-diligence.html) |
| Employer evaluation | [Request an authorized invitation](mailto:info@detleng.com?subject=DeTLeng%20AI%20Employer%20Evaluation%20Access) |
| Development story | [How We Built It](https://ai.detleng.com/how-we-built-it.html) |
| Contact | [info@detleng.com](mailto:info@detleng.com) |
| Public code | [Navid-Ishaq/ai-detleng](https://github.com/Navid-Ishaq/ai-detleng) |

This project welcomes technical discussion and evaluation. The public code provides a starting point; the live application, technical evidence and authorized employer workspace provide complementary ways to understand the work.

---

<div align="center">

**Build with purpose. Test with evidence. Share with responsibility.**

**DeTLeng AI** · **SIRAAT AI ACADEMY**

[Explore the live platform](https://ai.detleng.com/) · [Review the technical evidence](https://ai.detleng.com/technical-due-diligence.html) · [Connect](mailto:info@detleng.com)

</div>
