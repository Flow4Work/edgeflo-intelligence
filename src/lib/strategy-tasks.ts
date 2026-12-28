export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Tour the product and trial",
    "ko": "제품과 트라이얼 살펴보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Walk through Trading, Guardrails, Journal and FloAI.",
      "Start a 7-day trial and note every friction point."
    ],
    "stepsKo": [
      "트레이딩, 가드레일, 저널, FloAI를 직접 써 본다.",
      "7일 트라이얼을 시작하고 불편한 점을 메모한다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "funnel-baseline",
    "phase": 0,
    "start": 1,
    "end": 4,
    "kind": "analytics",
    "en": "Baseline the signup to paid funnel",
    "ko": "가입부터 결제까지 퍼널 기준 측정",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Chart visitors, signups, activations and paid subscribers.",
      "Flag the weakest step as the first bottleneck."
    ],
    "stepsKo": [
      "방문, 가입, 활성화, 유료 구독 수치를 정리한다.",
      "가장 약한 단계를 첫 병목으로 표시한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "trial-journey-audit",
    "phase": 0,
    "start": 1,
    "end": 9,
    "kind": "research",
    "en": "Audit the 7-day trial journey",
    "ko": "7일 트라이얼 여정 감사",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Sign up as a new trader and record every step.",
      "List where users drop before connecting a broker."
    ],
    "stepsKo": [
      "새 트레이더로 가입하며 모든 단계를 기록한다.",
      "브로커 연결 전 이탈 지점을 목록화한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "activation-milestone",
    "phase": 0,
    "start": 5,
    "end": 12,
    "kind": "planning",
    "en": "Define the activation milestone",
    "ko": "활성화 기준 이벤트 정의",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Agree on the first action that predicts retention.",
      "Write the event spec for product and engineering."
    ],
    "stepsKo": [
      "잔존을 예측하는 첫 행동을 하나로 정한다.",
      "제품팀과 개발팀에 이벤트 명세를 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ]
  },
  {
    "id": "channel-landscape-scan",
    "phase": 0,
    "start": 5,
    "end": 14,
    "kind": "research",
    "en": "Map where funded traders gather",
    "ko": "펀딩 트레이더 활동 채널 파악",
    "channels": [
      "reddit",
      "youtube",
      "x"
    ],
    "steps": [
      "List communities, creators and keywords funded traders use.",
      "Score each channel by reach and fit."
    ],
    "stepsKo": [
      "펀딩 트레이더가 모이는 커뮤니티와 크리에이터를 적는다.",
      "채널마다 도달 범위와 적합도를 점수화한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "event-tracking-setup",
    "phase": 0,
    "start": 13,
    "end": 26,
    "kind": "building",
    "en": "Instrument the growth funnel events",
    "ko": "그로스 퍼널 이벤트 계측",
    "channels": [
      "analytics",
      "github"
    ],
    "steps": [
      "Ship signup, activation, trial and paid events in PostHog.",
      "Check each event fires once in a live test."
    ],
    "stepsKo": [
      "가입, 활성화, 트라이얼, 결제 이벤트를 PostHog에 심는다.",
      "실제 테스트로 각 이벤트가 한 번씩 찍히는지 확인한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "activation-milestone",
      "trial-journey-audit"
    ]
  },
  {
    "id": "creator-demo-videos",
    "phase": 1,
    "start": 25,
    "end": 40,
    "kind": "video",
    "en": "Film Guardrail demo clips",
    "ko": "가드레일 시연 영상 제작",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Record short clips of a trade blocked by Guardrails.",
      "Cut three variants for creators and paid ads."
    ],
    "stepsKo": [
      "가드레일이 매매를 막는 순간을 짧게 촬영한다.",
      "크리에이터용과 광고용으로 세 가지 버전을 편집한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-shortlist"
    ]
  },
  {
    "id": "community-seeding",
    "phase": 1,
    "start": 15,
    "end": 90,
    "kind": "seeding",
    "en": "Seed helpful posts in trader groups",
    "ko": "트레이더 커뮤니티에 도움글 공유",
    "channels": [
      "reddit",
      "discord"
    ],
    "steps": [
      "Share one journaling tip in two funded trader groups.",
      "Log replies and signups in a simple tracker."
    ],
    "stepsKo": [
      "펀딩 트레이더 그룹 두 곳에 일지 팁을 하나씩 올린다.",
      "댓글과 가입 수를 간단한 표에 기록한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "channel-landscape-scan"
    ],
    "repeatEvery": 7
  },
  {
    "id": "prop-firm-partnerships",
    "phase": 1,
    "start": 18,
    "end": 35,
    "kind": "partner",
    "en": "Partner with prop firm communities",
    "ko": "프롭펌 커뮤니티와 제휴",
    "channels": [
      "gmail",
      "discord"
    ],
    "steps": [
      "Pitch three prop firms on a Guardrails perk for members.",
      "Agree a shared trial link and co-branded post."
    ],
    "stepsKo": [
      "프롭펌 세 곳에 회원 전용 가드레일 혜택을 제안한다.",
      "공용 트라이얼 링크와 공동 게시물을 합의한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "channel-landscape-scan"
    ]
  },
  {
    "id": "creator-shortlist",
    "phase": 1,
    "start": 15,
    "end": 24,
    "kind": "seeding",
    "en": "Shortlist trader creators to seed",
    "ko": "시딩할 트레이더 크리에이터 선정",
    "channels": [
      "x",
      "instagram",
      "youtube"
    ],
    "steps": [
      "Pick 30 traders whose audience trades prop accounts.",
      "Rank them by audience fit and contact path."
    ],
    "stepsKo": [
      "프롭 계좌를 거래하는 시청자를 둔 트레이더 30명을 고른다.",
      "시청자 적합도와 연락 경로로 순위를 매긴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "channel-landscape-scan"
    ]
  },
  {
    "id": "paid-social-test",
    "phase": 1,
    "start": 28,
    "end": 48,
    "kind": "campaign",
    "en": "Test paid social to funded traders",
    "ko": "펀딩 트레이더 유료 소셜 테스트",
    "channels": [
      "meta",
      "instagram",
      "analytics"
    ],
    "steps": [
      "Run three Meta ad angles on funded trader audiences.",
      "Kill losers on day seven and scale the winner."
    ],
    "stepsKo": [
      "펀딩 트레이더 타깃으로 메타 광고 세 각도를 집행한다.",
      "7일째 지는 소재를 끄고 이기는 소재에 예산을 몰아준다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "event-tracking-setup",
      "trial-journey-audit"
    ]
  },
  {
    "id": "trial-to-paid-test",
    "phase": 2,
    "start": 42,
    "end": 62,
    "kind": "testing",
    "en": "Test annual plan at trial end",
    "ko": "트라이얼 종료 시 연간 플랜 테스트",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "Offer the annual plan with one month free at trial end.",
      "Compare trial-to-paid and plan mix for 14 days."
    ],
    "stepsKo": [
      "트라이얼 종료 화면에서 한 달 무료 연간 플랜을 제안한다.",
      "14일간 유료 전환율과 플랜 구성을 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "trial-email-sequence",
      "event-tracking-setup"
    ],
    "repeatEvery": 30
  },
  {
    "id": "onboarding-checklist-test",
    "phase": 2,
    "start": 30,
    "end": 52,
    "kind": "testing",
    "en": "Test a guided onboarding checklist",
    "ko": "온보딩 체크리스트 A/B 테스트",
    "channels": [
      "product",
      "analytics"
    ],
    "steps": [
      "A/B test a checklist against the current first login.",
      "Run two weeks and compare activation rate."
    ],
    "stepsKo": [
      "첫 로그인 화면에서 체크리스트를 A/B로 비교한다.",
      "2주간 운영하고 활성화율을 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "event-tracking-setup",
      "trial-journey-audit"
    ]
  },
  {
    "id": "churn-interviews",
    "phase": 2,
    "start": 33,
    "end": 90,
    "kind": "conversion",
    "en": "Run churn exit interviews",
    "ko": "이탈 고객 인터뷰 루틴",
    "channels": [
      "gmail",
      "analytics"
    ],
    "steps": [
      "Ask every cancelled trader one reason question.",
      "Tag reasons and feed the top one into roadmap."
    ],
    "stepsKo": [
      "해지한 트레이더에게 이유 한 가지를 묻는다.",
      "이유를 태그하고 1위를 로드맵에 올린다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline",
      "trial-journey-audit"
    ],
    "repeatEvery": 14
  },
  {
    "id": "winback-flow",
    "phase": 2,
    "start": 55,
    "end": 75,
    "kind": "conversion",
    "en": "Launch a win-back email flow",
    "ko": "윈백 이메일 플로우 출시",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Send three win-back emails to expired trials.",
      "Track reactivation and second trial starts."
    ],
    "stepsKo": [
      "트라이얼이 끝난 사용자에게 윈백 메일 세 통을 보낸다.",
      "재활성화와 두 번째 트라이얼 시작을 측정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "trial-email-sequence",
      "onboarding-checklist-test"
    ]
  },
  {
    "id": "trial-email-sequence",
    "phase": 2,
    "start": 14,
    "end": 28,
    "kind": "conversion",
    "en": "Rewrite the trial email sequence",
    "ko": "트라이얼 이메일 시퀀스 개편",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Send five short emails that each push one action.",
      "Trigger each email from behaviour, not days alone."
    ],
    "stepsKo": [
      "한 가지 행동씩 유도하는 짧은 메일 다섯 통을 보낸다.",
      "날짜만이 아니라 행동을 기준으로 메일을 발송한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "trial-journey-audit",
      "activation-milestone"
    ]
  },
  {
    "id": "cac-ltv-dashboard",
    "phase": 3,
    "start": 28,
    "end": 42,
    "kind": "analytics",
    "en": "Build a CAC and LTV dashboard",
    "ko": "CAC와 LTV 대시보드 구축",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Blend ad spend with paid subscriber and churn data.",
      "Show CAC payback by channel and plan."
    ],
    "stepsKo": [
      "광고비와 유료 구독, 이탈 데이터를 합친다.",
      "채널과 플랜별 CAC 회수 기간을 보여준다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "event-tracking-setup"
    ]
  },
  {
    "id": "growth-playbook",
    "phase": 3,
    "start": 68,
    "end": 86,
    "kind": "documentation",
    "en": "Write the growth playbook",
    "ko": "그로스 플레이북 문서화",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Document winning channels, tests and weekly rituals.",
      "Add checklists the next growth hire can run."
    ],
    "stepsKo": [
      "성과 낸 채널과 실험, 주간 루틴을 문서화한다.",
      "다음 그로스 담당자가 쓸 체크리스트를 넣는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-growth-review",
      "experiment-review"
    ],
    "repeatEvery": 7
  },
  {
    "id": "experiment-review",
    "phase": 3,
    "start": 19,
    "end": 90,
    "kind": "planning",
    "en": "Run a biweekly experiment review",
    "ko": "격주 실험 리뷰 진행",
    "channels": [
      "slack",
      "analytics"
    ],
    "steps": [
      "Score every running test on lift and confidence.",
      "Approve, extend or kill each test."
    ],
    "stepsKo": [
      "진행 중인 테스트를 상승폭과 신뢰도로 점수화한다.",
      "각 테스트를 승인, 연장, 종료한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 14
  },
  {
    "id": "weekly-growth-review",
    "phase": 3,
    "start": 5,
    "end": 90,
    "kind": "monitoring",
    "en": "Review growth numbers weekly",
    "ko": "주간 그로스 지표 리뷰",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Check signups, activation, trial-to-paid, churn and CAC.",
      "Pick one bottleneck for next week."
    ],
    "stepsKo": [
      "가입, 활성화, 유료 전환, 이탈, CAC를 확인한다.",
      "다음 주 집중할 병목 하나를 고른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "funnel-baseline"
    ],
    "repeatEvery": 7
  }
];

const roadmapVersion = "20261228-edgeflo-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'edgeflo-growth-strategy-v1';
    const revisionKey = 'edgeflo-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use EdgeFlo as a new trader: connect a demo broker, set a guardrail, log a trade and ask FloAI one question. Note every moment where a first-time user could stall.",
    "briefKo": "신규 트레이더 입장에서 EdgeFlo를 써 보며 데모 브로커 연결, 가드레일 설정, 매매 일지 작성, FloAI 질문까지 경험한다. 처음 쓰는 사용자가 멈출 만한 지점을 모두 메모한다.",
    "kpi": "A written list of first-session friction points",
    "kpiKo": "첫 세션 불편 지점 목록 확보",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "funnel-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pull the current numbers for visitors, signups, activations, trial starts and paid subscribers to see conversion at each step. This baseline becomes the reference for every later test.",
    "briefKo": "방문, 가입, 활성화, 트라이얼 시작, 유료 구독 수치를 뽑아 단계별 전환을 확인한다. 이 기준표가 이후 모든 실험의 비교 기준이 된다.",
    "kpi": "A one-page baseline with the conversion rate at each funnel step",
    "kpiKo": "단계별 전환율이 담긴 한 장 기준표",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "trial-journey-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sign up with fresh accounts and walk the 7-day trial as an unprofitable trader would, from landing page to broker connection and first guardrail. Record every drop-off risk and confusing screen.",
    "briefKo": "새 계정으로 가입해 수익 없는 트레이더의 입장에서 랜딩 페이지부터 브로커 연결, 첫 가드레일까지 7일 트라이얼을 걸어 본다. 이탈 위험과 헷갈리는 화면을 모두 기록한다.",
    "kpi": "Number of friction points logged with screen and step",
    "kpiKo": "화면과 단계별로 기록한 불편 지점 수",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "activation-milestone": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Pick the single first action that best predicts a trial user becoming a paying subscriber, such as connecting a broker or saving a first guardrail. Write it as a tracked event so every later test measures the same thing.",
    "briefKo": "트라이얼 사용자가 유료 구독자로 바뀌는 것을 가장 잘 예측하는 첫 행동 하나를 고른다. 브로커 연결이나 첫 가드레일 저장 같은 행동을 추적 이벤트로 정의해 이후 모든 실험이 같은 기준으로 측정되게 한다.",
    "kpi": "One written activation definition agreed by product and engineering",
    "kpiKo": "제품팀과 개발팀이 합의한 활성화 정의 1건",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "channel-landscape-scan": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Spend a week mapping where funded and profitable traders already talk about discipline, prop accounts and risk rules. Include communities, creators and search terms, then score each channel on reach and fit with EdgeFlo's audience.",
    "briefKo": "펀딩·수익 트레이더가 규율, 프롭 계좌, 리스크 규칙을 이미 이야기하는 곳을 일주일간 조사한다. 커뮤니티, 크리에이터, 검색어를 모은 뒤 채널마다 도달 범위와 EdgeFlo 타깃 적합도를 점수화한다.",
    "kpi": "Channel map with at least 20 scored entries",
    "kpiKo": "점수화된 채널 20개 이상",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "event-tracking-setup": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Implement the funnel events from signup to paid subscription in PostHog and confirm each one fires correctly. No experiment should launch on numbers nobody trusts.",
    "briefKo": "가입부터 유료 구독까지의 퍼널 이벤트를 PostHog에 구현하고 각 이벤트가 정확히 발생하는지 확인한다. 신뢰할 수 없는 숫자로 실험을 시작하지 않는다.",
    "kpi": "All funnel events firing and verified in a live test",
    "kpiKo": "퍼널 이벤트 전부 발생·검증 완료",
    "gate": "Do not report test results until every funnel event is verified at least once.",
    "gateKo": "모든 퍼널 이벤트가 한 번 이상 검증되기 전에는 실험 결과를 보고하지 않는다.",
    "url": "/"
  },
  "creator-demo-videos": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Produce short vertical clips that show a real moment, such as Guardrails blocking a revenge trade after a loss. Cut creator-native versions and direct-response ad versions from the same footage.",
    "briefKo": "손실 뒤 복수 매매를 가드레일이 막는 순간처럼 실제 장면을 보여 주는 짧은 세로 영상을 만든다. 같은 영상 소스로 크리에이터용 버전과 광고용 버전을 편집한다.",
    "kpi": "Three finished clips ready for creators and ads",
    "kpiKo": "크리에이터·광고용 영상 3개 완성",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "community-seeding": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Show up weekly in two funded trader communities with genuinely useful journaling or risk tips, never naked promotion. Track replies and signups with a referral link per community.",
    "briefKo": "펀딩 트레이더 커뮤니티 두 곳에 매주 찾아가 일지 작성이나 리스크 관리에 실제로 쓸모 있는 팁을 공유한다. 노골적인 홍보는 하지 않고 커뮤니티별 추천 링크로 댓글과 가입을 추적한다.",
    "kpi": "Weekly seeded posts, replies and signups per community",
    "kpiKo": "주간 시딩 글 수, 댓글 수, 커뮤니티별 가입 수",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "prop-firm-partnerships": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Approach prop firms whose traders already care about risk limits and offer members a Guardrails-focused perk with a shared trial link. Start with three warm targets from the channel scan.",
    "briefKo": "트레이더가 이미 리스크 한도에 민감한 프롭펌에 접근해 회원 전용 가드레일 혜택과 공용 트라이얼 링크를 제안한다. 채널 조사에서 찾은 따뜻한 타깃 세 곳부터 시작한다.",
    "kpi": "Three conversations started and one co-marketing agreement",
    "kpiKo": "대화 3건 시작, 공동 마케팅 합의 1건",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "creator-shortlist": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a shortlist of 30 traders on YouTube, X and Instagram whose audience trades prop or funded accounts. Rank them by audience fit and a real contact path before any outreach.",
    "briefKo": "유튜브, X, 인스타그램에서 프롭·펀딩 계좌를 거래하는 시청자를 둔 트레이더 30명의 후보 목록을 만든다. 연락하기 전에 시청자 적합도와 실제 연락 경로 기준으로 순위를 매긴다.",
    "kpi": "30 ranked creators with contact path",
    "kpiKo": "연락 경로가 있는 크리에이터 30명 순위표",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "paid-social-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run three Meta ad angles against funded trader audiences, each pointing to a landing page with the trial. Kill underperformers on day seven and move budget to the best angle.",
    "briefKo": "펀딩 트레이더 타깃으로 메타 광고 세 가지 각도를 집행하고 각각 트라이얼이 있는 랜딩 페이지로 보낸다. 7일째 성과가 낮은 각도를 끄고 예산을 가장 좋은 각도로 옮긴다.",
    "kpi": "CAC and trial starts per ad angle",
    "kpiKo": "광고 각도별 CAC와 트라이얼 시작 수",
    "gate": "Launch only after events are verified and a daily budget cap is set.",
    "gateKo": "이벤트 검증과 일일 예산 상한 설정 후에만 집행한다.",
    "url": "/market-research/channels"
  },
  "trial-to-paid-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test presenting the annual plan with one month free at the moment the 7-day trial ends, next to the monthly plan. Compare trial-to-paid rate and plan mix over two full weeks.",
    "briefKo": "7일 트라이얼이 끝나는 시점에 월간 플랜 옆에서 한 달 무료 연간 플랜을 제시하는 안을 테스트한다. 2주 동안 트라이얼 유료 전환율과 플랜 구성을 비교한다.",
    "kpi": "Trial-to-paid conversion rate and annual share",
    "kpiKo": "트라이얼 유료 전환율과 연간 플랜 비중",
    "gate": "Stop early if refund or cancellation rate rises above the agreed guardrail.",
    "gateKo": "환불·해지율이 합의한 가드레일을 넘으면 조기 중단한다.",
    "url": "/"
  },
  "onboarding-checklist-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test a guided checklist on the first login that walks a new trader through connecting a broker, setting one guardrail and logging a first note. Compare activation rate against the current first-login experience over two weeks.",
    "briefKo": "첫 로그인에서 브로커 연결, 가드레일 하나 설정, 첫 메모 작성을 안내하는 체크리스트를 테스트한다. 2주 동안 현재 첫 로그인 화면과 활성화율을 비교한다.",
    "kpi": "Activation rate lift between checklist and control",
    "kpiKo": "체크리스트군과 대조군의 활성화율 차이",
    "gate": "Need events verified and both arms split evenly before reading results.",
    "gateKo": "이벤트 검증과 양쪽군 균등 배분이 확인된 뒤에만 결과를 읽는다.",
    "url": "/"
  },
  "churn-interviews": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every two weeks, email subscribers who cancelled and ask one question: what made you stop. Tag each answer and bring the top reason to the experiment review.",
    "briefKo": "2주마다 해지한 구독자에게 메일을 보내 무엇 때문에 그만두었는지 한 가지만 묻는다. 답변을 태그로 정리하고 가장 많은 이유를 실험 리뷰에 올린다.",
    "kpi": "Exit survey response rate and top three churn reasons",
    "kpiKo": "이탈 설문 응답률과 상위 이탈 사유 3개",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "winback-flow": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Launch a three-email win-back flow for trials that expired without paying, each email centred on one Guardrails or Journal use case. Measure how many start a second trial or resubscribe.",
    "briefKo": "결제 없이 끝난 트라이얼 사용자를 대상으로 가드레일이나 저널 활용 사례 하나씩을 담은 윈백 메일 세 통을 보낸다. 두 번째 트라이얼을 시작하거나 재구독한 비율을 측정한다.",
    "kpi": "Reactivation rate and second trial starts",
    "kpiKo": "재활성화율과 두 번째 트라이얼 시작 수",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "trial-email-sequence": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Rewrite the trial emails into five short messages that each push one activation step, from broker connection to first guardrail review. Trigger them on behaviour instead of fixed days wherever possible.",
    "briefKo": "트라이얼 메일을 브로커 연결부터 첫 가드레일 점검까지 행동 하나씩을 미는 짧은 다섯 통으로 다시 쓴다. 가능하면 고정 날짜가 아니라 행동을 기준으로 발송한다.",
    "kpi": "Trial-to-paid rate of the new sequence against control",
    "kpiKo": "새 시퀀스의 기존 대비 트라이얼 유료 전환율",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "cac-ltv-dashboard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Combine ad spend, paid subscriber and churn data into one view that shows CAC payback by channel and plan. Keep it simple enough to open every Monday.",
    "briefKo": "광고비, 유료 구독, 이탈 데이터를 한 화면에 합쳐 채널과 플랜별 CAC 회수 기간을 보여 준다. 매주 월요일 열어볼 수 있을 만큼 단순하게 유지한다.",
    "kpi": "CAC, payback months and LTV by channel",
    "kpiKo": "채널별 CAC, 회수 개월, LTV",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "growth-playbook": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write down the channels, tests and weekly rituals that produced measurable results, with checklists someone new could run. This is the handover document for the next growth hire.",
    "briefKo": "측정 가능한 성과를 낸 채널, 실험, 주간 루틴을 새 사람도 따라 할 수 있는 체크리스트와 함께 기록한다. 다음 그로스 담당자를 위한 인수인계 문서다.",
    "kpi": "One playbook covering all live channels and rituals",
    "kpiKo": "운영 중 채널과 루틴을 담은 플레이북 1부",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "experiment-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Meet every two weeks to score running tests on lift and confidence, then approve, extend or kill each one. The goal is a short active backlog and fast decisions.",
    "briefKo": "2주마다 모여 진행 중인 테스트를 상승폭과 신뢰도로 점수화하고 승인, 연장, 종료를 결정한다. 활성 백로그는 짧게, 결정은 빠르게 유지하는 것이 목표다.",
    "kpi": "Experiments reviewed within two weeks and a ranked backlog",
    "kpiKo": "2주 내 리뷰된 실험과 우선순위 백로그",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "weekly-growth-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every week review signups, activation, trial-to-paid, churn and CAC against baseline, then choose one bottleneck for the coming week. Keep the note short so decisions stay fast.",
    "briefKo": "매주 가입, 활성화, 유료 전환, 이탈, CAC를 기준표와 비교하고 다음 주에 집중할 병목 하나를 고른다. 결정이 빨라지도록 노트는 짧게 유지한다.",
    "kpi": "Weekly one-page growth note with one chosen bottleneck",
    "kpiKo": "주간 그로스 노트 1장과 선택한 병목 1개",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
