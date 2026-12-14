import type { FooterMessages } from "./ja";

const messages = {
  facts: [
    { label: "发售日", value: "好评发售中" },
    { label: "游戏人数", value: "1人" },
    { label: "类型", value: "科幻动作冒险" },
    { label: "分级", value: "CERO：C（15岁以上）" },
  ],
  platforms: "支持平台",
  languages: {
    label: "支持语言",
    value: "日语、英语、法语、意大利语、德语、西班牙语、波兰语、葡萄牙语（巴西）、中文（繁体、简体）、韩语、阿拉伯语",
  },
  toTop: "返回页面顶部",
  notices: [
    "本网站是为作品集而自主制作的虚构游戏宣传网站，并不实际销售或发行任何游戏。",
    "除“CHARACTER”部分的角色插画外，本网站刊载的图片均使用生成式AI制作。",
    "现实中存在的公司名称、产品名称及标志的权利归各权利人所有。本网站并非各公司的官方网站，亦未获得各公司的认可或赞助。有关游戏平台的记载均为虚构设定。",
  ],
} satisfies FooterMessages;

export default messages;
