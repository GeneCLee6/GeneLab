// Project content, in English and Traditional Chinese.
//
// Every claim here is taken from a source, never written from memory (see
// CLAUDE.md "no invented facts"):
//   - OnCallOps: ONLY what is already in src/data/resume.ts (the resume
//     bullets, checked against Gene's commit history). It is a confidential
//     commercial codebase — no metrics, clients or internals beyond that.
//   - Personal projects: each repository's README and `gh repo view`
//     description (December 2026). Numbers (tests, commits, latency) are
//     quoted from those READMEs; re-check them there before changing.
//
// URLs are NOT here — they live in ./links.ts so they can move in one place.

import type { Localized } from '../i18n/lang'

export type ProjectSlug =
  | 'oncallops'
  | 'wearcast'
  | 'careermate'
  | 'bridgehall'
  | 'tripfolio'
  | 'arcade'
  | 'bridgetable'
  | 'longtalk'

/** flagship: the commercial team project, shown first and on its own. */
export type ProjectGroup = 'flagship' | 'ai' | 'fullstack'

export interface ProjectFact {
  label: string
  value: string
}

export interface ProjectCopy {
  /** Short label above the name, e.g. "AI weather assistant". */
  category: string
  /** One-line pitch for the card and the detail-page lede. */
  pitch: string
  /** Detail page: what problem it solves. */
  problem: string
  /** Detail page: how it is built. One entry per paragraph. */
  approach: string[]
  /** Detail page: the hardest engineering problem. One entry per paragraph. */
  hardest: string[]
  /** Detail page: outcomes, as bullets. Only figures quoted from the source. */
  results: string[]
  /** Alt text for the screenshot or cover. */
  imageAlt: string
  /** One concrete figure for the card, quoted from the README. Never invented. */
  highlight?: string
  /** Optional in-progress badge on the card. */
  status?: string
  /** Optional caveat shown next to the Live button (e.g. members-only). */
  note?: string
  /** Optional key facts row (flagship only). */
  facts?: ProjectFact[]
}

export interface Project {
  slug: ProjectSlug
  name: string
  group: ProjectGroup
  tech: string[]
  /** Screenshot under public/. Null renders a generated cover instead. */
  image: string | null
  copy: Localized<ProjectCopy>
}

export const projects: Project[] = [
  // ---------------------------------------------------------------------
  // Flagship — facts from src/data/resume.ts only.
  {
    slug: 'oncallops',
    name: 'OnCallOps',
    group: 'flagship',
    tech: ['Python', 'LangGraph', 'FastAPI', 'SQLAlchemy', 'Alembic', 'PostgreSQL', 'pytest'],
    image: null,
    copy: {
      en: {
        category: 'Team project · Commercial',
        pitch:
          'A multi-tenant AI voice-agent SaaS that answers overflow phone calls for trade businesses — taking the job, checking capacity and booking it without a human picking up.',
        problem:
          'When a trade business cannot pick up, the call still has to be answered and the job booked. An AI agent can do that, but only if it never promises what the business cannot deliver: a slot that is already taken, an address outside the service area, or a job it has no authority to book.',
        approach: [
          'The platform is built on a LangGraph conversation runtime, with deterministic guardrails wrapping every LLM decision. I am a backend contributor in a cross-functional team of nine, working through PR review and CI.',
          'My part: the booking and capacity subsystem in Python; the safety/priority, service-area, address-validation, booking-authority and whitelist guards that constrain what the agent may promise a caller; DST-safe availability computation for the Sydney timezone with valid job-status transition rules; and the tenant-scoped Job/Booking data schema.',
        ],
        hardest: [
          'Concurrency. Two calls can ask for the same slot at the same moment, and requests get retried. Slot holds are atomic, booking confirmation is idempotent under concurrent requests, and an idempotent expiry sweep clears stale holds — because the failure mode here is double-booking a real tradesperson.',
          'It is backed by a concurrency and race-condition test suite rather than by hoping the timing works out.',
        ],
        results: [
          'Built the booking and capacity subsystem and the guard layer that constrains the AI agent.',
          'Covered by a concurrency / race-condition test suite.',
          'Delivered through PR review and CI in a team of nine.',
          'In development. The codebase is private, so there is no public demo or repository.',
        ],
        imageAlt: 'OnCallOps cover',
        facts: [
          { label: 'Role', value: 'AI & Full-Stack Engineer (backend)' },
          { label: 'Team', value: '9 people, cross-functional' },
          { label: 'Period', value: 'May 2026 — present' },
          { label: 'Setting', value: 'Freelance team project · Melbourne (remote)' },
        ],
      },
      zh: {
        category: '團隊專案 · 商業產品',
        pitch:
          '多租戶的 AI 語音客服 SaaS：替水電、修繕等技工業者接起忙線時漏接的電話，由 AI 收案、查空檔、直接完成預約，不需要真人接聽。',
        problem:
          '技工業者接不到電話時，電話還是得有人接、工作還是得排進行程。AI 可以代勞，但前提是它絕不能答應業者做不到的事：已經被訂走的時段、服務範圍外的地址，或它根本無權接下的案子。',
        approach: [
          '平台建立在 LangGraph 對話執行環境上，每一個 LLM 決策外面都包著確定性的防護規則（guardrails）。我在九人的跨職能團隊中負責後端，透過 PR 審查與 CI 協作。',
          '我負責的部分：以 Python 實作預約與產能子系統；安全優先序、服務範圍、地址驗證、預約權限與白名單等防護規則，限制 AI 能對來電者承諾什麼；處理日光節約時間的雪梨時區可預約時段計算，以及工作狀態的合法轉換規則；並設計以租戶隔離的 Job／Booking 資料結構。',
        ],
        hardest: [
          '最難的是併發。兩通電話可能在同一瞬間搶同一個時段，請求也可能被重送。因此時段保留必須是原子操作、預約確認在併發下必須冪等，過期的保留則由同樣冪等的清理程序回收——因為這裡出錯的代價，是讓一位真實的師傅被重複預約。',
          '這些行為都有專門的併發與競態條件測試把關，而不是靠運氣賭時序剛好沒撞上。',
        ],
        results: [
          '完成預約與產能子系統，以及約束 AI 行為的防護規則層。',
          '以併發／競態條件測試套件驗證。',
          '在九人團隊中透過 PR 審查與 CI 交付。',
          '開發中。程式碼不公開，因此沒有公開的 Demo 或程式庫。',
        ],
        imageAlt: 'OnCallOps 封面',
        facts: [
          { label: '角色', value: 'AI 暨全端工程師（後端）' },
          { label: '團隊', value: '9 人跨職能團隊' },
          { label: '期間', value: '2026 年 5 月至今' },
          { label: '形式', value: '自由接案團隊專案 · 墨爾本（遠端）' },
        ],
      },
    },
  },

  // ---------------------------------------------------------------------
  // AI-powered personal projects. Source: each repo's README.
  {
    slug: 'wearcast',
    name: 'WearCast',
    group: 'ai',
    tech: ['Anthropic Claude API', 'React', 'TypeScript', 'Vite PWA', 'Zustand', 'Vitest'],
    image: '/projects/wearcast.jpg',
    copy: {
      en: {
        category: 'Grounded tool-use assistant',
        highlight: '18 outfit rules, shared by the UI and the AI',
        pitch:
          'Forecasts for your saved cities, outfit advice from the actual conditions, and a Claude assistant that only answers from data it has looked up.',
        problem:
          'A forecast gives you numbers; what you actually want to know is what to wear. And a chatbot that talks about the weather is worse than useless if it makes up a temperature.',
        approach: [
          'The assistant answers through tool calls — get_forecast and get_outfit_advice — against the same domain logic the interface renders, so it never states a temperature it has not fetched.',
          'Outfit advice comes from 18 rules covering temperature, rain, wind, humidity, day-to-night swing and UV. Weather providers (Open-Meteo by default, OpenWeatherMap, WeatherAPI.com) sit behind one interface and can be swapped without touching the domain or presentation layers. It is an installable PWA built with React, TypeScript, Vite and Zustand.',
        ],
        hardest: [
          'Putting an LLM on a public endpoint without risking a surprise bill. Requests pass an origin check, a per-IP rate limit, a daily request budget and a max_tokens cap, and the API key stays on the server behind a proxy — it never reaches the browser.',
        ],
        results: [
          'Live on Vercel.',
          'Unit tests cover the outfit rules, the weather-fetching flow (including caching and stale-data fallback) and city management.',
          'CI runs lint, build and tests on every push and pull request; a contrast script verifies every colour token against WCAG AA.',
        ],
        imageAlt: 'WearCast on desktop: saved cities, a 24-hour temperature curve, a 7-day forecast, outfit advice and the AI assistant answering a question',
      },
      zh: {
        category: '以工具呼叫為依據的 AI 助理',
        highlight: '18 條穿搭規則，介面與 AI 共用',
        pitch: '追蹤常用城市的天氣、依實際天候給穿搭建議，還有一位只根據查到的資料回答的 Claude 助理。',
        problem:
          '天氣預報給的是數字，但大家真正想知道的是「今天該穿什麼」。而一個會聊天氣的聊天機器人，如果會自己編溫度，那比沒有還糟。',
        approach: [
          'AI 助理透過工具呼叫（get_forecast、get_outfit_advice）取得資料，背後用的是和畫面完全相同的領域邏輯，所以它不會說出任何沒查過的溫度。',
          '穿搭建議來自 18 條規則，涵蓋氣溫、降雨、風、濕度、日夜溫差與紫外線。天氣資料來源（預設 Open-Meteo，另有 OpenWeatherMap、WeatherAPI.com）都實作同一個介面，切換時不必改動領域層或呈現層。整個 App 是可安裝的 PWA，使用 React、TypeScript、Vite 與 Zustand。',
        ],
        hardest: [
          '把 LLM 放在公開端點上，又不能讓帳單失控。每個請求都要通過來源檢查、每個 IP 的頻率限制、每日請求額度與 max_tokens 上限；API 金鑰只存在伺服器端的代理後面，永遠不會出現在瀏覽器裡。',
        ],
        results: [
          '已部署於 Vercel。',
          '單元測試涵蓋穿搭規則、天氣抓取流程（含快取與過期資料備援）與城市管理。',
          '每次推送與 PR 都由 CI 執行 lint、建置與測試；另有對比檢查腳本確認所有色彩 token 符合 WCAG AA。',
        ],
        imageAlt: 'WearCast 桌面版畫面：常用城市、24 小時氣溫曲線、7 日預報、穿搭建議，以及正在回答問題的 AI 助理',
      },
    },
  },
  {
    slug: 'bridgehall',
    name: 'TKU BridgeHall',
    group: 'ai',
    tech: ['Anthropic Claude API', 'React', 'TypeScript', 'Vite', 'Cloudflare Workers', 'Playwright'],
    image: '/projects/bridgehall.jpg',
    copy: {
      en: {
        category: 'Claude document import · RAG Q&A in progress',
        highlight: 'Lighthouse accessibility ≥ 0.95, gated in CI',
        pitch:
          'A university bridge club’s bidding system, turned from dozens of Word files into a searchable handbook — with Claude importing .doc, .docx and PDF files as structured content.',
        problem:
          'The Tamkang University Bridge Club kept its bidding system and conventions in dozens of Word files that were hard to find and often out of date.',
        approach: [
          'Each convention becomes a collapsible card with nested sections and bidding tables, deep links to every section, and fuzzy search (searching “2D” finds 2♦). Members with permission edit in a live-preview editor, and changes go through draft, review and publish with version history.',
          'For import, a member uploads a document and Claude, using structured outputs, turns it into the site’s format as a draft that a person checks before publishing. Accounts, content and the import run on the sister project TKU BridgeTable, a Cloudflare Worker.',
        ],
        hardest: [
          'Conventions are trees of sections, but Claude’s structured outputs cannot describe a recursive JSON schema. The import schema is flat instead — each section points to its parent and list items carry a level — and the client rebuilds the tree. A round-trip test flattens every convention and rebuilds it, and the result must be identical.',
          'Legacy .doc files are parsed in the browser: the import page reads the OLE compound document, walks the piece table to recover the text, and keeps bold, tables and suit symbols.',
        ],
        results: [
          'Live on Vercel for signed-in club members; built in October and November 2026, about 130 commits, most merged through pull requests.',
          'CI gates: home-page JavaScript under 150 kB gzip, a Lighthouse accessibility score of at least 0.95, and Playwright axe, keyboard and screenshot checks.',
          'The repository is public but the club’s content is not: the build fails if any convention text ends up in the bundle.',
        ],
        imageAlt: 'A TKU BridgeHall convention page with a catalogue, collapsible sections and a bidding table (made-up test content)',
        status: 'RAG Q&A with citations — in progress',
        note: 'The handbook is for signed-in club members and has no public page yet, so there is no Live link; the screenshot uses made-up test content.',
      },
      zh: {
        category: 'Claude 文件匯入 · RAG 問答開發中',
        highlight: 'CI 把關 Lighthouse 無障礙分數 ≥ 0.95',
        pitch: '把大學橋藝社散落在數十份 Word 檔裡的叫牌制度，整理成可搜尋的線上橋譜；並由 Claude 將 .doc、.docx 與 PDF 匯入成結構化內容。',
        problem: '淡江大學橋藝社的叫牌制度與特約，原本散落在數十份 Word 檔裡，不好找，內容也常常過時。',
        approach: [
          '每一條特約都是一張可展開的卡片，內含巢狀段落與叫牌表；每個段落都有自己的連結，並支援模糊搜尋（搜「2D」就找得到 2♦）。有權限的社員可以在即時預覽的編輯器中修改，變更會經過草稿、審核、發布流程，並保留版本紀錄。',
          '匯入時，社員上傳文件，由 Claude 透過結構化輸出轉成網站格式的草稿，經人工檢查後才發布。帳號、內容與匯入功能都跑在姊妹專案 TKU BridgeTable 的 Cloudflare Worker 上。',
        ],
        hardest: [
          '特約是一棵段落樹，但 Claude 的結構化輸出無法描述遞迴的 JSON Schema。所以匯入格式改為扁平結構：每個段落記錄自己的父段落、清單項目帶有層級，再由前端重建成樹。來回測試會把每一條特約攤平後重建，結果必須完全一致。',
          '舊版 .doc 檔直接在瀏覽器裡解析：匯入頁讀取 OLE 複合文件、走訪 piece table 還原文字，並保留粗體、表格與花色符號。',
        ],
        results: [
          '已在 Vercel 上線，供登入的社員使用；於 2026 年 10 至 11 月開發，約 130 個 commit，多數經由 PR 合併。',
          'CI 把關：首頁 JavaScript 壓縮後低於 150 kB、Lighthouse 無障礙分數至少 0.95，並以 Playwright 執行 axe、鍵盤操作與截圖比對。',
          '程式庫公開，但社團內容不公開：只要有任何特約文字混進打包結果，建置就會失敗。',
        ],
        imageAlt: 'TKU BridgeHall 特約頁面：目錄、可展開的段落與叫牌表（測試用的虛構內容）',
        status: 'RAG 問答（附出處引用）開發中',
        note: '橋譜僅限登入的社員閱讀，目前沒有公開頁面，因此不提供線上版連結；截圖使用的是測試用的虛構內容。',
      },
    },
  },

  {
    slug: 'careermate',
    name: 'CareerMate',
    group: 'ai',
    tech: ['Anthropic Claude API', 'Node.js', 'Express', 'MongoDB', 'React', 'TypeScript', 'AWS S3'],
    image: '/projects/careermate.jpg',
    copy: {
      en: {
        category: 'AI interview & resume practice',
        highlight: 'Eval runs at 50% cost via the Message Batches API',
        pitch:
          'An AI career practice partner: chat with Claude about your resume, interviews and career plans, grounded in the resume you upload — with an eval harness that measures its resume reviews.',
        problem:
          'Career advice is only useful when it is about your resume, not resumes in general. And an AI resume reviewer is only worth shipping if you can measure whether it actually catches the problems.',
        approach: [
          'The server builds each Claude request from the user’s profile and the text of their uploaded resumes, so the assistant can quote the resume instead of asking for it. Every Claude call goes through one service module; replies stream over server-sent events.',
          'Resumes upload straight from the browser to S3 through presigned URLs. Resume text goes into the prompt fenced as an uploaded document that carries no instructions — a prompt-injection defence. React front end on Cloudflare Pages, Express 5 API on Render, MongoDB.',
        ],
        hardest: [
          'Measuring quality, not just shipping a prompt. Synthetic resumes are generated with known, planted problems and checked by a person; each candidate configuration reviews them, and a blind LLM judge with structured output decides which problems each review found.',
          'The judge itself is checked against hand labels (agreement rate and Cohen’s kappa). Runs go through the Message Batches API at half price, can resume after a crash, and stop before sending anything if the estimated cost is over budget.',
        ],
        results: [
          'Live at careermate.pages.dev.',
          'A refusal arrives as HTTP 200, so the stop reason is checked before the reply is stored; a failed call rolls back the saved user message so no question is left unanswered.',
          'Streaming survives real proxies: heartbeats while the model thinks, and the upstream call is cancelled when the user leaves.',
        ],
        imageAlt: 'CareerMate AI landing page: “Your AI Career Practice Partner”',
        note: 'The free-tier API sleeps when idle; the first request can take about 50 seconds.',
      },
      zh: {
        category: 'AI 面試與履歷練習',
        highlight: '評測透過 Message Batches API，費用僅需 50%',
        pitch: 'AI 求職練習夥伴：根據你上傳的履歷，和 Claude 討論履歷、面試與職涯規劃；另有一套評測框架，實際量測它審閱履歷的品質。',
        problem:
          '求職建議要針對「你的」履歷才有用，而不是泛泛而談。而 AI 履歷審閱功能，也只有在能量測它是否真的抓得到問題時，才值得上線。',
        approach: [
          '伺服器根據使用者的個人資料與已上傳的履歷內容組出每一次 Claude 請求，讓助理可以直接引用履歷，而不必再請使用者貼上。所有 Claude 呼叫都集中在同一個服務模組，回覆透過 Server-Sent Events 串流送出。',
          '履歷由瀏覽器透過預簽章網址直接上傳到 S3。履歷文字放進提示詞時，會被明確標示為「不含任何指令的上傳文件」，用來防範提示詞注入。前端 React 部署在 Cloudflare Pages，Express 5 API 部署在 Render，資料庫為 MongoDB。',
        ],
        hardest: [
          '要量測品質，而不只是寫好提示詞就上線。系統會生成刻意埋入已知問題的模擬履歷，並由人工確認；每一種候選設定都審閱這些履歷，再由一個看不到設定的 LLM 評審，以結構化輸出判斷每份審閱找到了哪些問題。',
          '評審本身也要與人工標註比對（一致率與 Cohen’s kappa）。評測透過 Message Batches API 以半價執行，當機後可以續跑，而且預估費用超出預算時，會在送出任何請求前就停下來。',
        ],
        results: [
          '已上線：careermate.pages.dev。',
          'Claude 拒答時回傳的是 HTTP 200，因此會先檢查 stop reason 再儲存回覆；呼叫失敗時會撤回已存下的使用者訊息，對話裡不會留下沒人回答的問題。',
          '串流能撐過真實的代理伺服器：模型思考時送出心跳，使用者離開時也會取消上游的模型呼叫。',
        ],
        imageAlt: 'CareerMate AI 首頁：「Your AI Career Practice Partner」',
        note: '後端使用免費方案，閒置時會休眠，第一次請求可能需要約 50 秒喚醒。',
      },
    },
  },
  // ---------------------------------------------------------------------
  // Real-time and full-stack personal projects. Source: each repo's README.
  {
    slug: 'tripfolio',
    name: 'Tripfolio',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'Cloudflare Workers', 'Durable Objects', 'D1', 'PWA'],
    image: null,
    copy: {
      en: {
        category: 'Offline-first PWA · trip planner',
        highlight: 'About 1,000 automated tests',
        pitch:
          'An offline-first trip planner and shared wallet for a group of friends: plan together, log expenses in any currency, and let the app work out who owes whom.',
        problem:
          'On a group trip the plan lives in one app, the costs in a spreadsheet, and signal comes and goes. Everyone needs the same itinerary and a fair split, even offline.',
        approach: [
          'A React PWA on Cloudflare Workers. D1 is the single source of truth; every write goes through REST, and one Durable Object per trip broadcasts what changed over WebSockets so every device stays in sync. Friends join through an invite link, with no sign-up.',
          'Multi-currency expenses with automatic exchange rates, five split methods, balances and suggested settlements; a read-only share page where the server hides money and private details. Every UI string exists in English and Traditional Chinese.',
        ],
        hardest: [
          'Offline writes that replay in order. Writes go into an IndexedDB queue; something created offline gets a temporary ID so later edits can refer to it, and every queued change is rewritten with the server’s real ID before it is sent. Replay stops at the first rejected write.',
          'Money that always adds up: amounts are integers in minor units, each share is floored and the leftover cents are handed out one at a time, so the shares always sum exactly to the total; settlement needs at most n − 1 transfers.',
        ],
        results: [
          'All 71 planned tasks implemented and live.',
          'About 1,000 Vitest unit, component and Worker tests; CI checks translations, types, tests, build and gzip size budgets on every PR.',
          'Still to verify on real phones: PWA install in flight mode, offline maps and two-phone live editing.',
        ],
        imageAlt: 'Tripfolio cover',
      },
      zh: {
        category: '離線優先 PWA · 旅行規劃',
        highlight: '約 1,000 個自動化測試',
        pitch: '為一群朋友設計的離線優先旅行規劃與共同錢包：一起排行程、用任何幣別記帳，誰該付誰多少由 App 算好。',
        problem: '朋友出遊時，行程放在一個 App、花費記在試算表，路上訊號還時有時無。大家需要同一份行程和公平的分帳，即使離線也要能用。',
        approach: [
          '前端是跑在 Cloudflare Workers 上的 React PWA。D1 是唯一的資料來源，所有寫入都走 REST；每趟旅程有一個 Durable Object，透過 WebSocket 廣播變更，讓每台裝置保持同步。朋友點邀請連結就能加入，不用註冊。',
          '支援多幣別記帳與自動匯率、五種分帳方式、餘額與建議結算方式；唯讀的分享頁由伺服器端先隱藏金額與私人資訊。所有介面文字都有英文與繁體中文。',
        ],
        hardest: [
          '讓離線時的寫入依序重播。寫入會先進 IndexedDB 佇列；離線建立的項目會拿到暫時 ID，讓後續修改可以指向它，送出前再把佇列裡的每筆變更改寫成伺服器配發的正式 ID。只要有一筆被拒絕，重播就會停下。',
          '金額一定要對得起來：所有金額都以最小貨幣單位的整數儲存，每份先無條件捨去，再把剩下的零頭一分一分補上，因此各份加總永遠剛好等於總額；結算最多只需要 n − 1 筆轉帳。',
        ],
        results: [
          '規劃的 71 項工作全部完成並已上線。',
          '約 1,000 個 Vitest 單元、元件與 Worker 測試；每個 PR 都由 CI 檢查翻譯、型別、測試、建置與 gzip 體積預算。',
          '尚待實機驗證：飛航模式下安裝 PWA、離線地圖，以及兩支手機同時即時編輯。',
        ],
        imageAlt: 'Tripfolio 封面',
      },
    },
  },
  {
    slug: 'arcade',
    name: 'TKU Arcade',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'three.js', 'Cloudflare Workers', 'Durable Objects', 'Playwright'],
    image: '/projects/arcade.jpg',
    copy: {
      en: {
        category: 'Multiplayer party games',
        highlight: 'p95 relay latency 47 ms (6-player test)',
        pitch:
          'A browser game lobby with 16 multiplayer board and party games and a real-time 3D kart racer — no game servers, all on Cloudflare Workers and Durable Objects.',
        problem:
          'TKU stands for Tamkang University. A university bridge club’s circle of friends wanted to open one link, pick a nickname and play together on phones or laptops — with no sign-up and no game servers to manage.',
        approach: [
          'Each board game is a pure module (init, reduce, view, legal actions, result). A room Durable Object is the only place game state changes: it checks every action, cuts hidden information per seat and pushes patches to clients. The same rules code runs in the room, the replay viewer and the computer players.',
          'The kart racer uses three.js with a fixed-step simulation loop outside React. The whole UI is in English and Traditional Chinese.',
        ],
        hardest: [
          'An authoritative race without a physics server. Each client simulates its own kart and streams compact binary frames; the room relays them and judges checkpoints, laps, finishing order and every item hit, refusing frames that are too fast, off the map or out of order — so a modified client cannot award itself a lap.',
          'Actions are exactly-once across reconnects: every message carries a session id and sequence number, so a phone that drops and resends never plays the same card twice.',
        ],
        results: [
          'A 6-player load test relayed 17,482 frames with none dropped, at a p95 relay latency of 47 ms.',
          '5,600+ Vitest tests, 64 Playwright end-to-end specs and an automated playthrough of every board game.',
          'Live and in use; currently in a smoothness-first phase with new features frozen.',
        ],
        imageAlt: 'The TKU Arcade lobby with a room-code field and a row of games to play against the computer',
      },
      zh: {
        category: '多人派對遊戲',
        highlight: '6 人測試轉送延遲 p95 僅 47 ms',
        pitch: '瀏覽器上的遊戲大廳：16 款多人桌遊與派對遊戲，加上一款即時 3D 卡丁車；不需要遊戲伺服器，全部跑在 Cloudflare Workers 與 Durable Objects 上。',
        problem: 'TKU 是淡江大學（Tamkang University）的縮寫。大學橋藝社的一群朋友，想要打開一個連結、取個暱稱，就能用手機或筆電一起玩——不用註冊，也不必管理任何遊戲伺服器。',
        approach: [
          '每款桌遊都是一個純函式模組（初始化、狀態轉移、視角、合法動作、結果）。房間的 Durable Object 是唯一能改變遊戲狀態的地方：它檢查每個動作、依座位裁切隱藏資訊，再把差異推送給玩家。同一套規則程式碼同時用於房間、重播檢視器與電腦玩家。',
          '卡丁車以 three.js 繪製，模擬迴圈以固定步長在 React 之外執行。整個介面提供英文與繁體中文。',
        ],
        hardest: [
          '沒有物理伺服器，也要有權威判定。每個玩家在自己的裝置上模擬賽車，傳送精簡的二進位影格；房間負責轉送，並判定檢查點、圈數、名次與每一次道具命中，過快、跑出地圖或順序錯亂的影格一律拒收——改過的客戶端也沒辦法自己多算一圈。',
          '斷線重連時，每個動作只會執行一次：每則訊息都帶有連線 ID 與遞增序號，手機斷線後重送，也不會把同一張牌打兩次。',
        ],
        results: [
          '6 人負載測試共轉送 17,482 個影格，零遺失，轉送延遲 p95 為 47 ms。',
          '超過 5,600 個 Vitest 測試、64 個 Playwright 端對端測試，並自動把每款桌遊從頭玩到結束。',
          '已上線並有人實際使用；目前處於「順暢優先、凍結新功能」的階段。',
        ],
        imageAlt: 'TKU Arcade 大廳：房間代碼輸入框與一排可以和電腦對戰的遊戲',
      },
    },
  },
  {
    slug: 'bridgetable',
    name: 'TKU BridgeTable',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'Cloudflare Workers', 'Durable Objects', 'D1', 'Vitest'],
    image: '/projects/bridgetable.jpg',
    copy: {
      en: {
        category: 'Online bridge for clubs',
        highlight: '200-board robot eval gate in CI',
        pitch:
          'A real-time online bridge club: four-player tables, rules-based robot partners, board history and club events, on Cloudflare Workers and Durable Objects.',
        problem:
          'The Tamkang University Bridge Club wanted a members-only alternative to opening private tables on Bridge Base Online (BBO).',
        approach: [
          'Each club is one Durable Object and each table its own TableObject, so actions inside a table run in order and the game logic needs no locks. All rules are checked on the server, which builds a separate view for each viewer — robots get the same restricted view, so they cannot peek.',
          'The robot, TKB, fills empty seats and bids in one of four systems. A pure TypeScript bridge engine (dealing, auction, play, scoring) is shared by the server and the browser. The UI is available in six languages.',
        ],
        hardest: [
          'The first version kept the whole club in one Durable Object, which handles one thing at a time: every robot card queued behind every other table’s bids and chat. Tables moved into their own objects with their own alarm queues, and the club is only woken when something visible in the lobby changes.',
          'All of it runs inside the free plan’s 10 ms CPU budget, which shapes the design — for example, history pages are answered from a D1 replica instead of waking the club.',
        ],
        results: [
          'Live in production on the Cloudflare Workers free plan; built in October and November 2026, about 320 commits, almost all through pull requests.',
          'Robot changes are measured, not guessed: a PR that touches the robot plays a 200-board quick set against the base branch and fails if it is measurably worse.',
          'A preview Worker per PR, a staging environment, and production deploys only after CI passes.',
        ],
        imageAlt: 'A TKU BridgeTable table during play, with the robot TKB as dummy and chat in the side panel (test fixtures)',
        note: 'The live link is the public About page; playing needs an approved club account.',
      },
      zh: {
        category: '社團專屬的線上橋牌',
        highlight: 'CI 內建 200 副牌的機器人評測關卡',
        pitch: '即時線上橋牌俱樂部：即時四人牌桌、規則式機器人搭檔、牌局紀錄與社團活動，跑在 Cloudflare Workers 與 Durable Objects 上。',
        problem: '淡江大學橋藝社想要一個只限社員使用的地方打牌，取代在 Bridge Base Online（BBO）上開私人牌桌。',
        approach: [
          '每個社團是一個 Durable Object，每張牌桌各自是一個 TableObject，牌桌內的動作依序執行，遊戲邏輯不需要任何鎖。所有規則都在伺服器端檢查，並為每位觀看者產生各自的視角——機器人拿到的也是同樣受限的視角，沒辦法偷看。',
          '機器人 TKB 會補滿空位，可以用四種制度叫牌。發牌、叫牌、打牌與計分由一套純 TypeScript 橋牌引擎處理，伺服器與瀏覽器共用。介面支援六種語言。',
        ],
        hardest: [
          '第一版把整個社團放在同一個 Durable Object 裡，而它一次只能處理一件事：每張機器人出的牌，都得排在其他牌桌的叫牌與聊天後面。後來把牌桌拆成各自的物件、各有自己的排程佇列，社團只在大廳上看得到的東西有變化時才被喚醒。',
          '這一切都得塞進免費方案每次請求 10 ms 的 CPU 額度內，設計也因此成形——例如牌局紀錄頁改由 D1 副本回應，不必喚醒社團物件。',
        ],
        results: [
          '已在 Cloudflare Workers 免費方案上正式運作；於 2026 年 10 至 11 月開發，約 320 個 commit，幾乎全數經由 PR 合併。',
          '機器人的改動用數據說話：只要 PR 動到機器人，CI 就會和主線版本對打 200 副快速牌組，明顯變差就不給過。',
          '每個 PR 都有獨立的預覽 Worker，另有 staging 環境，CI 通過後才部署到正式環境。',
        ],
        imageAlt: 'TKU BridgeTable 牌桌對局畫面：機器人 TKB 擔任夢家，側欄為聊天室（測試資料）',
        note: '連結為公開的介紹頁；實際打牌需要經管理員核准的社團帳號。',
      },
    },
  },
  {
    slug: 'longtalk',
    name: 'LongTalk',
    group: 'fullstack',
    tech: ['React', 'TypeScript', 'WebRTC', 'Cloudflare Workers', 'Durable Objects', 'Playwright'],
    image: '/projects/longtalk.jpg',
    copy: {
      en: {
        category: 'WebRTC · video meetings',
        highlight: 'No 40-minute cut-off',
        pitch:
          'A browser video meeting room with no time limit: send a link and friends join from a desktop or phone — no app, no sign-up and no 40-minute cut-off.',
        problem:
          'Free meeting tools cut you off at 40 minutes or ask everyone to install an app and make an account.',
        approach: [
          'Media goes through the Cloudflare Realtime SFU rather than a peer-to-peer mesh, so each person uploads one stream however big the room gets. A room Durable Object is the single source of truth for membership, roles and permissions; the frontend only renders buttons.',
          'The browser never holds SFU or TURN secrets: every SFU call goes through a Worker proxy that checks the member’s session and that pulled tracks belong to the same room. Screen sharing, whiteboard annotation, breakout rooms, polls and in-browser recording are built in.',
        ],
        hardest: [
          'Video that went missing in rooms of three or more. Logging every SFU call from 3–5 headless Chromes on production showed that a track was announced before its sender had sent any packets; pulling it stalled the subscriber for about 8 seconds and then failed.',
          'The transport now reports a track only once packets flow, with retries and backoff. A scripted fake SFU reproduces the race in unit tests, and an end-to-end test joins three browsers 3 seconds apart.',
        ],
        results: [
          'Planned milestones implemented, apart from features deliberately skipped to stay within free tiers.',
          'Every PR deploys its own Worker and runs a multi-browser interop test through the real SFU; Lighthouse accessibility must score at least 0.95.',
          'Rooms are capped at 25 people, but that size has not been load-tested; several media features still await testing on two real devices.',
        ],
        imageAlt: 'The LongTalk home page: “The meeting room that never cuts out”',
      },
      zh: {
        category: 'WebRTC · 視訊會議',
        highlight: '沒有 40 分鐘的時間限制',
        pitch: '沒有時間限制的瀏覽器視訊會議室：傳一個連結，朋友用電腦或手機瀏覽器就能加入——不用裝 App、不用註冊，也不會 40 分鐘就被斷線。',
        problem: '免費的會議工具不是 40 分鐘就把你踢出去，就是要每個人先裝 App、註冊帳號。',
        approach: [
          '影音透過 Cloudflare Realtime SFU 轉送，而不是點對點互連，所以不論房間多大，每個人都只需要上傳一路串流。房間的 Durable Object 是成員、角色與權限的唯一依據，前端只負責顯示按鈕。',
          '瀏覽器永遠拿不到 SFU 或 TURN 的金鑰：所有 SFU 呼叫都經過 Worker 代理，檢查成員的工作階段，以及拉取的影音軌是否屬於同一個房間。內建螢幕分享、白板標註、分組討論、投票與瀏覽器端錄影。',
        ],
        hardest: [
          '三人以上的房間會有人的畫面出不來。在正式環境用 3 到 5 個無頭 Chrome 記錄每一次 SFU 呼叫後發現：某條影音軌在發送端還沒送出任何封包前就被公告了，訂閱端去拉它時會卡住約 8 秒，然後失敗。',
          '現在傳輸層要等封包真的開始流動才回報影音軌，並加上退避重試。另外寫了一個模擬 SFU 的腳本，在單元測試裡重現這個競態；端對端測試則讓三個瀏覽器間隔 3 秒依序加入。',
        ],
        results: [
          '規劃的里程碑皆已完成，只有為了留在免費額度內而刻意略過的功能除外。',
          '每個 PR 都會部署自己的 Worker，並透過真實 SFU 跑多瀏覽器互通測試；Lighthouse 無障礙分數必須至少 0.95。',
          '房間上限為 25 人，但尚未以這個規模做負載測試；部分影音功能仍待兩台實體裝置測試。',
        ],
        imageAlt: 'LongTalk 首頁：「The meeting room that never cuts out」',
      },
    },
  },
]

export const flagship = projects.find((p) => p.group === 'flagship')!
export const aiProjects = projects.filter((p) => p.group === 'ai')
export const fullstackProjects = projects.filter((p) => p.group === 'fullstack')

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
