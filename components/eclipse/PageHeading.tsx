// 下層ページ共通の見出し
type Props = {
  title: string;
  caption: string;
};

export default function PageHeading({ title, caption }: Props) {
  return (
    <div className="border-b border-lime/25 pb-6">
      <h1 className="text-4xl font-bold tracking-[0.2em] text-black">
        {title}
      </h1>
      <p className="mt-3 text-sm text-purple">{caption}</p>
    </div>
  );
}
