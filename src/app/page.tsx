export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl space-y-4">
        <p className="text-sm font-medium tracking-[0.2em] text-sky-400 uppercase">Initial setup</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">AI Cloud Workspace</h1>
        <p className="max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
          特定のAIモデルに依存しない、クラウド実行型のAIワークスペースを構築しています。
        </p>
      </div>
    </main>
  );
}
