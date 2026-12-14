import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "發售日", value: "好評發售中" },
    { label: "遊玩人數", value: "1人" },
    { label: "類型", value: "科幻動作冒險" },
    { label: "分級", value: "CERO：C（15歲以上）" },
  ],
  platforms: "支援平台",
  languages: {
    label: "支援語言",
    value: "日文、英文、法文、義大利文、德文、西班牙文、波蘭文、葡萄牙文（巴西）、中文（繁體、簡體）、韓文、阿拉伯文",
  },
  toTop: "返回頁面頂端",
  notices: [
    "本網站是為作品集而自主製作的虛構遊戲宣傳網站，並未實際販售或提供下載任何遊戲。",
    "除「CHARACTER」區塊的角色插圖外，本網站刊載的圖片皆使用生成式AI製作。",
    "實際存在的公司名稱、產品名稱及標誌之權利，均歸屬各權利人所有。本網站並非各公司的官方網站，亦未獲得各公司的認可或贊助。關於遊戲平台的記載均為虛構設定。",
  ],
} satisfies FooterMessages;

export default messages;
