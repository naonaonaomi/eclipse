// 下層ページ共通の見出し
type Props = {
  title: string;
  japanese: string;
};

export default function PageHeading({ title, japanese }: Props) {
  return (
    <div className="border-b border-zinc-800 pb-6">
      <h1 className="text-4xl font-bold tracking-[0.2em] text-zinc-100">
        {title}
      </h1>
      <p className="mt-3 text-sm text-zinc-500">{japanese}</p>
    </div>
  );
}
