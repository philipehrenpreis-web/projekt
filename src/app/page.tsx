export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 px-6 dark:bg-black">
      <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
        projekt
      </h1>
      <form className="w-full max-w-md">
        <input
          type="search"
          name="q"
          placeholder="Search..."
          autoFocus
          className="w-full rounded-full border border-black/10 bg-white px-5 py-3 text-base text-black shadow-sm outline-none placeholder:text-zinc-400 focus:border-black/30 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white/30"
        />
      </form>
    </div>
  );
}
