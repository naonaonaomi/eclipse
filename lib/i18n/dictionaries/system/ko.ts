import type { SystemMessages } from "./ja";

// スマホでは改行が消えるので、改行の前に空白を入れる
const messages = {
  tagline: ["싸우고, 수사하며, ", "사건의 진상으로"],
  intro: "C.S.B. 특수범죄수사부 수사관이 되어 Ghost가 얽힌 사건을 쫓는다. \n고속 액션과 수사가 교차하는 싱글 플레이 SF 액션 어드벤처.",
  combat: {
    label: "전투",
    features: {
      weapons: {
        label: "무기",
        text: "근접전에서는 블레이드로 파고들고, 멀리 있는 적에게는 핸드건으로 응전. 적의 간격과 움직임에 맞춰 무기를 바꿔 가며 물 흐르듯 공격을 이어 가라.",
        imageAlt: "화물 야드에서 수사관이 블레이드를 휘두르며 기계병에게 핸드건을 쏜다.",
      },
      hacking: {
        label: "해킹",
        text: "주변 설비와 적의 의체에 접속해 공격 기회를 만들어 낸다. 노릴 대상을 가려내고, 찰나의 빈틈을 연속 공격으로 연결한다.",
        imageAlt: "수사관의 단말기에 감시 카메라와 문 잠금장치가 표시된다.",
      },
      ghostlink: {
        label: "고스트링크",
        text: "특수 디바이스로 Ghost와 일시적으로 접속해 그 능력을 끌어낸다. 신체 능력을 뛰어넘는 힘을 무기와 조합해 나만의 연계를 펼칠 수 있다.",
        imageAlt: "Ghost와 연결된 수사관의 팔에 보랏빛이 흐른다.",
      },
    },
  },
  investigation: {
    label: "수사",
    worldLabel: "월드",
    lead: "번화가에서 불법 폐기 구역, 지하 네트워크까지. \n사건의 단서를 쫓아 AI가 관리하는 도시를 탐색한다. \n숨겨진 경로와 시설, 불법 네트워크를 찾아내고 거리에 남은 기억에서 진상에 다가서자.",
    scenesLabel: "도시 탐색 이미지 선택",
    scenes: {
      sky: {
        name: "공중 도시",
        imageAlt: "구름 위에 떠 있는 도시를 가느다란 연결 다리가 잇고 있다.",
      },
      reservoir: {
        name: "수몰된 시설",
        imageAlt: "물에 잠긴 낡은 시설 안을 난간이 달린 통로가 가로지르고 있다.",
      },
      outpost: {
        name: "황야의 거점",
        imageAlt: "석양에 물든 산기슭에 태양광 패널과 낮은 건물이 늘어서 있다.",
      },
      glacier: {
        name: "빙하의 현수교",
        imageAlt: "설산의 얼음 계곡에 건너편 시설로 이어지는 현수교가 놓여 있다.",
      },
      facility: {
        name: "시설 내부",
        imageAlt: "거대한 기둥을 둘러싼 시설 내부에 통로와 계단이 이어져 있다.",
      },
    },
  },
  cortex: {
    label: "코텍스",
    imageAlt: "수사관이 단말기를 의체의 팔에 연결해 남겨진 기록을 조사하고 있다.",
    paragraphs: [
      "통합 분석 AI ‘CORTEX’가 수집한 증거의 분석을 지원. \n인물의 행적과 사건의 타임라인을 시각화한다.",
      "기록의 모순을 쫓을 것인가, 새로운 장소로 향할 것인가. \n분석 결과를 읽어 내고 다음 수사 대상을 정하자.",
    ],
  },
} satisfies SystemMessages;

export default messages;
