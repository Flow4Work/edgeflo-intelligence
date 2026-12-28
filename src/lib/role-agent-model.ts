type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "funnel",
    "name": [
      "Funnel diagnosis loop",
      "퍼널 진단 루프"
    ],
    "steps": [
      "Weekly, read signup, activation, trial-to-paid, churn and CAC against the baseline, find the weakest step, and turn it into a testable opportunity.",
      "매주 가입, 활성화, 유료 전환, 이탈, CAC를 기준표와 비교해 가장 약한 단계를 찾고 실험 가능한 기회로 바꾼다."
    ],
    "measurement": [
      "Conversion rate at each funnel step moved per month; bottlenecks turned into experiments",
      "월별 단계별 전환율 변화, 실험으로 전환된 병목 수"
    ],
    "channels": [
      "analytics",
      "product",
      "docs"
    ]
  },
  {
    "id": "experiments",
    "name": [
      "Experiment review loop",
      "실험 리뷰 루프"
    ],
    "steps": [
      "Collect running tests, score lift and confidence, decide approve, extend or kill, then write the learning into a ranked backlog.",
      "진행 중인 테스트를 모아 상승폭과 신뢰도로 점수화하고 승인, 연장, 종료를 정한 뒤 배운 점을 우선순위 백로그에 적는다."
    ],
    "measurement": [
      "Tests reviewed within two weeks; share of tests with a clear decision",
      "2주 내 리뷰된 실험 수, 결정이 난 실험 비중"
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  },
  {
    "id": "lifecycle",
    "name": [
      "Lifecycle email and win-back",
      "라이프사이클 이메일·윈백"
    ],
    "steps": [
      "Trigger trial emails on behaviour, interview churned subscribers every two weeks, and send win-back emails to expired trials.",
      "행동 기준으로 트라이얼 메일을 보내고, 2주마다 해지 구독자를 인터뷰하며, 끝난 트라이얼에 윈백 메일을 보낸다."
    ],
    "measurement": [
      "Trial-to-paid rate, reactivation rate, churn reasons captured",
      "트라이얼 유료 전환율, 재활성화율, 수집된 이탈 사유"
    ],
    "channels": [
      "hubspot",
      "gmail",
      "analytics"
    ]
  },
  {
    "id": "acquisition",
    "name": [
      "Channel test and creator seeding",
      "채널 테스트·크리에이터 시딩"
    ],
    "steps": [
      "Scan where funded traders gather, shortlist creators, seed helpful posts weekly, test paid angles and pitch prop firm partnerships.",
      "펀딩 트레이더가 모이는 곳을 조사하고 크리에이터를 추리고, 매주 도움글을 시딩하며, 유료 광고 각도를 테스트하고 프롭펌 제휴를 제안한다."
    ],
    "measurement": [
      "CAC by channel, trials started per channel",
      "채널별 CAC, 채널별 트라이얼 시작 수"
    ],
    "channels": [
      "meta",
      "youtube",
      "reddit"
    ]
  },
  {
    "id": "reporting",
    "name": [
      "Growth reporting and CAC tracking",
      "그로스 리포팅·CAC 추적"
    ],
    "steps": [
      "Keep PostHog events clean, maintain the CAC and LTV view, publish the weekly growth note and hand over a written playbook.",
      "PostHog 이벤트를 깨끗하게 유지하고 CAC·LTV 화면을 관리하며 주간 그로스 노트를 발행하고 플레이북으로 인수인계한다."
    ],
    "measurement": [
      "Weekly note published on time; CAC payback by channel",
      "주간 노트 정시 발행, 채널별 CAC 회수 기간"
    ],
    "channels": [
      "analytics",
      "docs",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "funnel",
  "funnel-baseline": "funnel",
  "trial-journey-audit": "funnel",
  "activation-milestone": "funnel",
  "event-tracking-setup": "reporting",
  "channel-landscape-scan": "acquisition",
  "creator-shortlist": "acquisition",
  "community-seeding": "acquisition",
  "creator-demo-videos": "acquisition",
  "paid-social-test": "acquisition",
  "prop-firm-partnerships": "acquisition",
  "trial-email-sequence": "lifecycle",
  "onboarding-checklist-test": "experiments",
  "trial-to-paid-test": "experiments",
  "churn-interviews": "lifecycle",
  "winback-flow": "lifecycle",
  "weekly-growth-review": "reporting",
  "cac-ltv-dashboard": "reporting",
  "experiment-review": "experiments",
  "growth-playbook": "reporting"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
