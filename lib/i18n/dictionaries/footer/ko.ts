import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "발매일", value: "절찬 판매 중" },
    { label: "플레이 인원", value: "1명" },
    { label: "장르", value: "SF 액션 어드벤처" },
    { label: "등급", value: "CERO: C (15세 이상 대상)" },
  ],
  platforms: "지원 기종",
  languages: {
    label: "지원 언어",
    value: "일본어, 영어, 프랑스어, 이탈리아어, 독일어, 스페인어, 폴란드어, 포르투갈어(브라질), 중국어(번체·간체), 한국어, 아랍어",
  },
  toTop: "페이지 TOP으로 돌아가기",
  notices: [
    "본 사이트는 포트폴리오용으로 자체 제작한 가상의 게임 프로모션 사이트입니다. 실제 게임의 판매·배포는 하지 않습니다.",
    "‘CHARACTER’ 섹션의 캐릭터 일러스트를 제외한 모든 게재 이미지는 생성형 AI를 사용하여 제작했습니다.",
    "실존하는 회사명·제품명·로고에 대한 권리는 각 권리자에게 있습니다. 본 사이트는 각 회사의 공식 사이트가 아니며, 각 회사의 승인이나 협찬을 받지 않았습니다. 기종에 관한 기재 내용은 가상의 설정입니다.",
  ],
} satisfies FooterMessages;

export default messages;
