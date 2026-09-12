# User flow

Companion to [DESIGN.md](DESIGN.md). Diagrams are mermaid; GitHub renders them.

## 1. The funnel, per person

```mermaid
flowchart TD
    P[Level 0: fill in founder profile] --> L1[Level 1: swipe industries]
    L1 -->|both yes on industry X| L2[Level 2: swipe X's sub-sectors and customer types]
    L2 -->|both finished X's L2 deck| BTN[Either presses Generate opportunity decks for X]
    BTN -->|queued job| H1[(laptop harness generates cards)]
    H1 --> L3[Level 3: swipe opportunity cards, one deck per matched path]
    L3 -->|both yes on a card| IDEA[Write an idea against that card]
    IDEA -->|Analyse| H2[(laptop harness writes report)]
    H2 --> SCORE[Both score discretionary + excitement, blind]
    SCORE --> SHORT[Shortlist ranked by scorecard]
    SHORT -.->|pick two to validate| OUT([Go build])
```

## 2. What a mutual match unlocks

```mermaid
flowchart LR
    subgraph L1[Level 1]
        I1[Industry A]
        I2[Industry B]
        I3[Industry C]
    end
    subgraph L2[Level 2 · per matched industry]
        S1[sub-sector A.1]
        S2[sub-sector A.2]
        C1[customer: B2B SMB]
        C2[customer: B2C]
    end
    subgraph L3[Level 3 · per matched path]
        PA[path A.1 × B2B SMB]
        PB[path A.1 × B2C]
        PC[path A.2 × B2B SMB]
        O1[opportunity cards ×8–12]
        O2[opportunity cards ×8–12]
        O3[opportunity cards ×8–12]
    end
    I1 -->|match| S1 & S2 & C1 & C2
    I2 -->|one-sided| X1[(disagreements list)]
    I3 -->|no| X2[( )]
    S1 & C1 --> PA --> O1
    S1 & C2 --> PB --> O2
    S2 & C1 --> PC --> O3
    O1 -->|match| IDEA1[idea slot]
```

A path exists only when its sub-sector *and* its customer type are both mutual matches.

## 3. Idea lifecycle

```mermaid
stateDiagram-v2
    [*] --> draft: author writes on a matched L3 card
    draft --> queued: author presses Analyse
    queued --> analysing: harness claims it (sets locked_at)
    analysing --> analysed: report v(n+1) stored
    analysing --> failed: error stored
    analysing --> queued: lock older than 30 min, reclaimed
    failed --> queued: Retry
    analysed --> queued: edit body or press Re-analyse
    analysed --> scored: both humans enter discretionary + excitement
```

## 4. Deck-generation job lifecycle

```mermaid
stateDiagram-v2
    [*] --> queued: button pressed (both finished the industry's L2)
    queued --> running: harness claims it
    running --> done: cards written to nodes, decks appear
    running --> failed: error stored, button reappears
    running --> queued: lock older than 30 min, reclaimed
```

## 5. Where things run

```mermaid
flowchart LR
    subgraph Phone[Phones / browsers]
        U1[Founder 1]
        U2[Founder 2]
    end
    subgraph CF[Cloudflare · free plan · letsgo.example.com]
        ACC[Access: two emails + one service token]
        W[Worker: Hono API + static SPA]
        D1[(D1: users, profiles, nodes, swipes, jobs, ideas, idea_scores, reports, runs)]
        R2[(R2: evidence bundles, claude -p transcripts)]
        CRON[Worker cron: reclaim stale locks]
    end
    subgraph Laptop[Laptop · launchd hourly]
        HAR[harness: claim jobs → claude -p → post results]
        CLI[claude -p, fable, web search + fetch]
        SRC[HN Algolia and other structured sources]
    end
    U1 & U2 --> ACC --> W
    W <--> D1
    W --> R2
    CRON --> D1
    HAR -->|service token| ACC
    HAR --> CLI
    HAR --> SRC
```

## 6. One hourly harness run

```mermaid
sequenceDiagram
    participant L as launchd
    participant H as harness
    participant W as Worker API
    participant C as claude -p
    L->>H: fire (hourly, or on wake if missed)
    H->>W: POST /api/harness/runs
    H->>W: POST /api/harness/jobs/claim
    loop each generate_deck job
        H->>C: industry brief + matched paths → cards JSON
        H->>W: POST /api/harness/jobs/:id/complete (cards)
    end
    H->>W: POST /api/harness/ideas/claim (max 5)
    loop each idea, serially
        H->>H: fetch structured sources (HN, ...)
        H->>C: bundle + report template → markdown + scores
        H->>W: PUT /api/harness/artifacts/:key (transcript → R2)
        H->>W: POST /api/harness/ideas/:id/report
    end
    H->>W: PATCH /api/harness/runs/:id (finish)
```
