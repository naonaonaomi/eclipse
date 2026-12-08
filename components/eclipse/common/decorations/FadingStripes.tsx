// 色付きのボタンの右側に重ねる、左へ消えていく白い斜めの縞

export default function FadingStripes() {
  return (
    <span
      className="pointer-events-none absolute inset-y-0 right-0 w-[45%]
        bg-[repeating-linear-gradient(-45deg,color-mix(in_srgb,var(--color-white)_16%,transparent)_0_1.03vw,transparent_0_2.05vw)]
        [mask-image:linear-gradient(to_left,black,transparent)]
        desktop:bg-[repeating-linear-gradient(-45deg,color-mix(in_srgb,var(--color-white)_16%,transparent)_0_.42vw,transparent_0_.83vw)]"
      aria-hidden="true"
    />
  );
}
