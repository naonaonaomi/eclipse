// 立入禁止テープのように、KEEP OUT の文字を並べたライムの帯を2本、斜めに交差させて張る

// 帯の幅を埋めきるための文字の繰り返し回数
const repeatCount = 20;

// 帯ごとの傾き。逆向きに傾けて交差させる
const tilts = [
  "rotate-[6deg] desktop:rotate-[3.5deg]",
  "-rotate-[6deg] desktop:-rotate-[3.5deg]",
];

export default function KeepOutTape() {
  return (
    <div className="relative my-[10.26vw] h-[28vw] overflow-x-clip desktop:my-[4.17vw] desktop:h-[12vw]" aria-hidden="true">
      {tilts.map((tilt) => (
        // 帯。傾けても両端にすき間が出ないよう、画面より左右に長くしておく
        // 回転の中心を画面の左から72vwの位置に置き、そこで2本を交差させる
        <div
          key={tilt}
          className={`absolute top-1/2 -left-[15vw] flex h-[5.13vw] w-[130vw] origin-[87vw_50%] -translate-y-1/2 items-center gap-[4.1vw] overflow-hidden bg-lime font-eclipse-title text-[3.08vw] leading-[normal] tracking-[.13vw] whitespace-nowrap text-black ${tilt}
            desktop:h-[2.08vw] desktop:gap-[2.08vw] desktop:text-[.94vw] desktop:tracking-[.04vw]`}
        >
          {Array.from({ length: repeatCount }, (_, index) => (
            <span key={index} className="flex-none">
              KEEP OUT
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
