import type { NewsMessages } from "./ja";

const messages = {
  newLabel: "NEW",
  carouselLabel: "최신 뉴스",
  carouselRole: "캐러셀",
  trackLabel: "뉴스 목록. 좌우 방향키로 이동할 수 있습니다",
  scrollbarLabel: "뉴스 가로 스크롤 위치",
  filterLabel: "카테고리로 필터링",
  allCategories: "전체",
  categories: {
    UPDATE: "업데이트",
    DLC:    "추가 콘텐츠",
    INFO:   "공지",
    EVENT:  "이벤트·캠페인",
  },
  states: {
    ended: "종료",
  },
  status: "뉴스 {current} / {total}",
  viewerOpen: "기사 확대",
  pageTitle: "뉴스",
  moreLink: "더 보기",
  resultStatus: "{category}: {count}건",
  items: {
    "ver-1-2-echoes": {
      title: "Ver.1.2 ‘ECHOES’ 배포 시작",
      body: "신규 지역, GHOSTLINK 능력, 포토 모드를 추가하고 전투와 조작감도 개선했습니다.\n모든 지원 기종에서 배포 중이며, 신규 지역은 본편 클리어 후 개방됩니다.",
    },
    "dlc-fragments-of-you-date": {
      title: "추가 스토리 DLC ‘Fragments of You’ {year:+44}년 {date:+44} 배포 결정",
      body: "잃어버린 기억을 둘러싼 추가 스토리 DLC의 배포일이 결정되었습니다.\n본편과는 다른 사건에서 Ghost를 둘러싼 새로운 이야기가 시작됩니다.",
      movieTitle: "추가 스토리 DLC ‘Fragments of You’ 배포일 결정 트레일러",
    },
    "ver-1-2-announce": {
      title: "Ver.1.2 ‘ECHOES’ {date:+18} 배포 예정",
      body: "신규 지역, GHOSTLINK 능력, 포토 모드를 추가하는 무료 업데이트를 {date:+18}에 배포할 예정입니다.\n배포 시 개선·조정 내용도 함께 안내해 드립니다.",
      movieTitle: "Ver.1.2 ‘ECHOES’ 업데이트 트레일러",
    },
    "dlc-fragments-of-you-reveal": {
      title: "추가 스토리 DLC ‘Fragments of You’ 발표",
      body: "주인 없는 기억을 쫓는 새로운 수사가 시작됩니다.\n추가 스토리 DLC의 배포일은 추후 안내해 드립니다.",
    },
    "event-steam-sale": {
      title: "Steam판 게임 본편 20% 할인 세일 ({date:+0} ~ {date:+13})",
      body: "기간 중 Steam판 게임 본편을 정가에서 20% 할인 판매했습니다.",
    },
    "ver-1-1-2": {
      title: "Ver.1.1.2 배포 시작",
      body: "일부 상황에서 CORTEX의 분석 결과가 표시되지 않는 문제를 수정했습니다.\n아울러 일부 지역의 동작 안정성을 개선했습니다.",
    },
    "dlc-csb-field-colors": {
      title: "무료 외형 DLC ‘C.S.B. FIELD COLORS’ 배포 시작",
      body: "수사관 재킷에 새로운 컬러 바리에이션을 추가했습니다.\n외형만 바뀌는 DLC로, 능력치에는 영향이 없습니다.",
    },
    "info-cortex-analysis": {
      title: "수사 파트 소개 영상 ‘CORTEX ANALYSIS’ 공개",
      body: "증거 수집부터 CORTEX를 통한 행적·타임라인 분석까지 게임플레이 영상으로 소개합니다.\n전투와는 다른, 본 작품의 수사 흐름을 확인하실 수 있습니다.",
      movieTitle: "수사 파트 소개 ‘CORTEX ANALYSIS’",
    },
    "dlc-neon-veil-pack": {
      title: "외형 DLC ‘NEON VEIL PACK’ 배포 시작",
      body: "밤의 도시를 모티프로 한 수사관 의상과 무기 외형을 추가했습니다.\n외형만 바뀌는 DLC로, 전투 성능에는 영향이 없습니다.",
    },
    "ver-1-1-1": {
      title: "Ver.1.1.1 배포 시작",
      body: "전투 중 록온 대상이 의도치 않게 바뀌는 문제를 수정했습니다.\nCORTEX의 결과 표시와 맵의 목적지 안내도 조정했습니다.",
    },
    "info-weapons-hacking": {
      title: "액션 소개 영상 ‘WEAPONS & HACKING’ 공개",
      body: "블레이드를 활용한 근접전, 핸드건 사격, 적과 설비에 대한 해킹을 소개합니다.\n공격을 이어 가며 전황을 타개하는 본 작품의 액션을 확인하실 수 있습니다.",
      movieTitle: "액션 소개 ‘WEAPONS & HACKING’",
    },
    "ver-1-1": {
      title: "Ver.1.1 배포 시작",
      body: "자막 크기와 조작 설정의 선택지를 확충했습니다.\nCORTEX의 타임라인 표시도 개선하여 수사 중 정보를 더 쉽게 파악할 수 있습니다.",
    },
    "ver-1-0-2": {
      title: "Ver.1.0.2 배포 시작",
      body: "초반 일부 미션에서 진행이 불가능해지는 문제를 수정했습니다.\n해당 구간에서 멈추셨던 분은 업데이트 적용 후 다시 시도해 주세요.",
    },
    "ver-1-0-1": {
      title: "발매일 업데이트 Ver.1.0.1 배포 시작",
      body: "동작 안정성을 향상하고 일부 텍스트와 연출을 수정했습니다.\n플레이를 시작하기 전에 게임을 최신 버전으로 업데이트해 주세요.",
    },
    "info-launch-trailer": {
      title: "론치 트레일러 공개",
      body: "Ghost가 얽힌 사건을 쫓는 이야기와 블레이드·총·해킹을 조합한 고속 액션을 담은 발매 기념 영상을 공개했습니다.",
      movieTitle: "론치 트레일러",
    },
    "info-launch": {
      title: "『ECLIPSE: GHOST AWAKENING』 발매",
      body: "C.S.B. 수사관이 되어 Ghost 사건에 맞서는 싱글 플레이 SF 액션 어드벤처가 발매되었습니다.\n수사와 고속 전투 끝에서 도시에 숨겨진 진상을 쫓아 주세요.",
    },
  },
} satisfies NewsMessages;

export default messages;
