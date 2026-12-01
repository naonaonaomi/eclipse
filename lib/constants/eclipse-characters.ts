// CHARACTERSセクションに並べる人物。言語に依存しない項目を持つ
// 読み・役割・紹介文は辞書の characters.items から slug で引く

// 画像の置き場所
const art = "/eclipse/characters";

// 組織の名前・正式名称・ロゴ・ロゴに付ける色。色は app/globals.css の定義を指す
export const factions = {
  csb:   { name: "C.S.B.",            fullName: "Civic Security Bureau",                          logo: `${art}/C.S.B..png`, color: "var(--color-csb)" },
  aegis: { name: "Aegis Directorate", fullName: "Aegis Directorate",                              logo: `${art}/AEGIS.png`,   color: "var(--color-aegis)" },
  echo:  { name: "ECHO",              fullName: "Equal Consciousness Humanitarian Organization", logo: `${art}/ECHO.png`,    color: "var(--color-echo)" },
} as const;

// 組織に属さない人物に使う色
export const unaffiliatedColor = "var(--color-white)";

// 組織を特定する名前
export type FactionKey = keyof typeof factions;

// 全身の立ち絵。顔の位置は画像の幅と高さに対する割合で持ち、顔の切り出しと立ち位置の調整に使う
export type CharacterArt = {
  src: string;
  width: number;  // 画像の幅（px）
  height: number; // 画像の高さ（px）
  faceX: number;  // 顔の中心の横位置
  faceY: number;  // 顔の中心の縦位置
  head: number;   // 頭の高さ
};

// 人物。faction と art は、ない人物では undefined
// playable は操作できる人物か
// banner は背景の下の帯に流す文字。undefined なら組織の正式名称を流す
export const characters = [
  {
    slug: "su-arslan",
    name: "Su Arslan",
    playable: true,
    faction: "csb",
    banner: undefined,
    art: { src: `${art}/1/1.png`, width: 1390, height: 3508, faceX: .575, faceY: .085, head: .15 },
  },
  {
    slug: "celia-hart",
    name: "Celia Hart",
    playable: false,
    faction: "csb",
    banner: undefined,
    art: { src: `${art}/2/1.png`, width: 1175, height: 3191, faceX: .5, faceY: .105, head: .16 },
  },
  {
    slug: "norman-keller",
    name: "Norman Keller",
    playable: false,
    faction: "aegis",
    banner: undefined,
    art: { src: `${art}/3/1.png`, width: 1077, height: 3507, faceX: .51, faceY: .08, head: .14 },
  },
  {
    slug: "fiorella-cloud",
    name: "Fiorella Cloud",
    playable: false,
    faction: "aegis",
    banner: undefined,
    art: { src: `${art}/4/1.png`, width: 1271, height: 3438, faceX: .44, faceY: .08, head: .145 },
  },
  {
    slug: "ruth-sweet",
    name: "Ruth Sweet",
    playable: false,
    faction: "echo",
    banner: undefined,
    art: undefined,
  },
  {
    slug: "miguel-tanner",
    name: "Miguel Tanner",
    playable: false,
    faction: undefined,
    banner: "ORIGIN",
    art: undefined,
  },
] as const satisfies readonly {
  slug: string;
  name: string;
  playable: boolean;
  faction: FactionKey | undefined;
  banner: string | undefined;
  art: CharacterArt | undefined;
}[];

// 人物を特定する名前
export type CharacterSlug = (typeof characters)[number]["slug"];
