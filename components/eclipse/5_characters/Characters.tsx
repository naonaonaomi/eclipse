// 登場人物を紹介するCHARACTERSセクション。アイコンで選んだ人物の立ち絵と説明を出す

"use client";

import Image from "next/image";
import { useState } from "react";
import { MdOutlinePerson } from "react-icons/md";
import SectionTitle from "@/components/eclipse/common/SectionTitle";

// 人物ごとの全身の立ち絵と、アイコンで顔を切り出す位置と倍率。ない人物は仮の枠を出す
const characterArts: Partial<Record<string, { image: string; face: string }>> = {
  "01": { image: "/eclipse/characters/1/1.png", face: "origin-[63%_0%] scale-[2.45]" },
  "02": { image: "/eclipse/characters/2/1.png", face: "origin-[51%_0%] scale-[2.1]" },
  "03": { image: "/eclipse/characters/3/1.png", face: "origin-[52%_0%] scale-[2]" },
  "04": { image: "/eclipse/characters/4/1.png", face: "origin-[40%_0%] scale-[2.25]" },
};

// 組織のロゴ
const logos = {
  csb:   "/eclipse/characters/C.S.B..png",
  aegis: "/eclipse/characters/AEGIS.png",
  echo:  "/eclipse/characters/ECHO.png",
};

// 人物の紹介。ロゴと札は、ない人物は出さない。名前は英字とカタカナの読み
const characterProfiles = [
  {
    name: "Su Arslan",
    logo: logos.csb,
    kana: "スー・アルスラン",
    tag: "主人公",
    text: "全身義体の身体を持つ、C.S.B.特殊犯罪捜査部の捜査官。Ghostの存在が明らかになるにつれ、法ではまだ定義できない事件に直面する。",
  },
  {
    name: "Celia Hart",
    logo: logos.csb,
    kana: "セリア・ハート",
    tag: undefined,
    text: "C.S.B.所属の技師。義体の整備・修復に加え、制御系の異常解析を担うが、Ghostに関わる痕跡だけは、既知の技術では説明できない。",
  },
  {
    name: "Norman Keller",
    logo: logos.aegis,
    kana: "ノーマン・ケラー",
    tag: undefined,
    text: "Ghostを国家安全保障上の脅威と捉える、Aegis Directorateの作戦指揮官。義体化が進んだ時代に生身の身体を貫く、経験豊富な部隊長。",
  },
  {
    name: "Fiorella Sweet",
    logo: logos.aegis,
    kana: "フィオレッラ・スウィート",
    tag: undefined,
    text: "高度な機動力を持つ、Aegis Directorateの隊員。Ghostを巡る作戦でスーの前に現れる彼女は、敵か味方かを簡単には決めさせない。",
  },
  {
    name: "Ruth Cloud",
    logo: logos.echo,
    kana: "ルース・クラウド",
    tag: undefined,
    text: "アンドロイドを保護する非合法の救済組織ECHOの代表。廃棄義体のリサイクル施設を隠れみのに、行き場を失った者たちを受け入れる。",
  },
  {
    name: "Miguel Tanner",
    logo: undefined,
    kana: "ミゲル・タナー",
    tag: undefined,
    text: "街の片隅で、ごく普通の人間として暮らす男。その正体は、人類全体の無意識から生まれた最初のデジタル人格「ORIGIN」。自らが何者であるかを明かさずに生きている。",
  },
];

// 人物。番号と立ち絵を足し、名前を名と姓に分ける
const characters = characterProfiles.map((item, index) => {
  const number = String(index + 1).padStart(2, "0");
  const [firstName, lastName] = item.name.split(" ");

  return { ...item, number, firstName, lastName, art: characterArts[number] };
});

// 人物を切り替えたときの登場の動き
const enterMotion = "transition-[opacity,translate] duration-500 ease-[var(--speed)] motion-reduce:transition-none starting:opacity-0";

export default function Characters() {
  const [current, setCurrent] = useState(0); // 選択中の人物の番号（0始まり）
  const character = characters[current];

  return (
    <section
      className="relative pt-[15.38vw] pb-[12.82vw] leading-[normal] text-white desktop:pt-[6.25vw] desktop:pb-[5.21vw]"
      id="characters"
      aria-labelledby="characters-heading"
    >
      {/* 見出し */}
      <SectionTitle
        id="characters-heading"
        title="CHARACTERS"
        width={{ mobile: "89.24vw", desktop: "36.26vw" }}
        compact
        onDark
      />

      <div className="mt-[6.15vw] grid grid-cols-[minmax(0,1fr)_auto] items-start gap-[4.1vw] px-[var(--gutter-wide)] desktop:mt-[3.13vw] desktop:grid-cols-[minmax(0,1fr)_29.17vw_auto] desktop:gap-[3.13vw]">
        {/* 選択中の人物 */}
        <div
          className="contents"
          id="character-detail"
          aria-live="polite"
        >
          {/* 立ち絵の舞台 */}
          <div className="relative col-start-1 row-start-1 h-[98.96vw] desktop:col-start-2 desktop:h-[36.46vw]">
            {/* 組織のロゴ */}
            {character.logo && (
              <div className="absolute top-1/2 left-0 aspect-square w-[41.03vw] -translate-y-1/2 opacity-15 desktop:right-0 desktop:left-auto desktop:w-[18.75vw]">
                <Image
                  key={character.logo}
                  src={character.logo}
                  alt=""
                  fill
                  sizes="(min-width: 761px) 19vw, 42vw"
                  className="object-contain"
                />
              </div>
            )}

            {/* 立ち絵。全身を見せる */}
            <div
              key={character.number}
              className={`absolute bottom-0 left-[calc(30.21vw_-_var(--gutter-wide))] flex aspect-[2/5] h-full items-center justify-center text-center text-[3.59vw] font-bold tracking-[.08em] ${character.art ? "" : "border border-purple bg-white/10"} ${enterMotion} starting:translate-x-[4.1vw] desktop:left-0 desktop:text-[1.04vw] desktop:starting:translate-x-[1.56vw]`}
            >
              {character.art ? (
                <Image
                  src={character.art.image}
                  alt={character.name}
                  fill
                  sizes="(min-width: 761px) 17vw, 42vw"
                  className="object-contain object-bottom [filter:drop-shadow(1.03vw_1.03vw_0_var(--color-purple))] desktop:[filter:drop-shadow(.31vw_.31vw_0_var(--color-purple))]"
                />
              ) : character.name}
            </div>
          </div>

          {/* 名前と説明 */}
          <div
            key={character.number}
            className={`col-span-full row-start-2 mt-[4.1vw] ${enterMotion} starting:translate-y-[4.1vw] desktop:col-[1] desktop:row-start-1 desktop:mt-[7.5vw] desktop:self-start desktop:starting:translate-y-[1.56vw]`}
          >
            {/* 名前と札 */}
            <div className="flex items-center gap-[4.1vw] desktop:gap-[1.56vw]">
              <h3 className="font-eclipse-display text-[7.18vw] leading-[1] font-extrabold uppercase desktop:text-[3.33vw]">
                <span className="block">{character.firstName}</span>
                <span className="block text-lime">{character.lastName}</span>
              </h3>

              {character.tag && (
                <p className="ml-auto flex-none -skew-x-[20deg] bg-lime px-[3.08vw] py-[.77vw] text-[3.08vw] font-bold tracking-[.12em] text-black desktop:px-[1.04vw] desktop:py-[.26vw] desktop:text-[.83vw]">
                  <span className="block skew-x-[20deg]">{character.tag}</span>
                </p>
              )}
            </div>

            {/* カタカナの読み */}
            <p className="mt-[3.08vw] flex items-center gap-[2.56vw] text-[3.33vw] font-bold tracking-[.12em] text-white/70 before:h-px before:w-[8.21vw] before:flex-none before:bg-lime desktop:mt-[1.04vw] desktop:gap-[.83vw] desktop:text-[.94vw] desktop:before:w-[3.13vw]">{character.kana}</p>

            <p className="body-text mt-[5.13vw] desktop:mt-[1.56vw]">{character.text}</p>
          </div>
        </div>

        {/* 人物を選ぶアイコン */}
        <ul className="col-start-2 row-start-1 flex flex-col gap-[2.56vw] desktop:col-start-3 desktop:gap-[1.04vw]">
          {characters.map((item, index) => (
            <li key={item.number}>
              <button
                className="group/icon relative flex h-[14.36vw] min-h-[44px] w-[14.36vw] min-w-[44px] cursor-pointer items-center justify-center overflow-hidden border border-white/30 bg-white/10 text-white/40
                  transition-colors duration-200 hover:border-lime hover:text-white focus-visible:outline-lime! motion-reduce:transition-none aria-pressed:border-lime aria-pressed:text-lime desktop:h-[5.21vw] desktop:w-[5.21vw]"
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={item.name}
                aria-pressed={index === current}
                aria-controls="character-detail"
              >
                {/* 顔。立ち絵の顔のあたりを拡大して切り出す。選択中とホバー以外は色を落とす */}
                {item.art ? (
                  <Image
                    src={item.art.image}
                    alt=""
                    fill
                    sizes="(min-width: 761px) 15vw, 36vw"
                    className={`${item.art.face} object-cover object-top opacity-60 grayscale
                      transition-[filter,opacity] duration-200 group-hover/icon:opacity-100 group-hover/icon:grayscale-0 motion-reduce:transition-none group-aria-pressed/icon:opacity-100 group-aria-pressed/icon:grayscale-0`}
                  />
                ) : (
                  <MdOutlinePerson
                    className="h-[8.21vw] w-[8.21vw] flex-none desktop:h-[2.92vw] desktop:w-[2.92vw]"
                    aria-hidden="true"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
