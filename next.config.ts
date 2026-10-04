import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90], // <Image> の quality に指定できる値。HEROは90を使う
  },
};

export default nextConfig;
