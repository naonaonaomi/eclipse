import { getImageProps } from "next/image";
import { preload } from "react-dom";

// <Image> で出す画像を、表示する前に読み込んでおく。sizes は表示するときと同じ値を渡す
export function preloadImage(src: string, sizes: string) {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes });

  preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes });
}
