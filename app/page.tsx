export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-950 px-6 text-white">
      <div className="w-full max-w-3xl text-center">
        <p className="mb-5 text-sm font-semibold tracking-[0.35em] text-violet-400">
          MIXSELECT ALPHA
        </p>

        <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
          実績ではなく、
          <br />
          音で選ばれる世界へ。
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
          ボカロP、歌い手、Mixクリエイターが、
          <br className="hidden sm:block" />
          肩書きや数字ではなく、音を通して出会う場所。
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <button className="rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:bg-neutral-200">
            楽曲を聴く
          </button>

          <button className="rounded-full border border-neutral-700 px-8 py-3 font-semibold transition hover:border-neutral-400 hover:bg-neutral-900">
            クリエイター登録
          </button>
        </div>

        <p className="mt-14 text-sm text-neutral-600">
          音で選び、信頼でつながる。
        </p>
      </div>
    </main>
  );
}