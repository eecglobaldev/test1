import { SearchInput } from "@/componenets/searchInput";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 font-sans dark:bg-zinc-900">
      <main className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          Contact Directory
          <SearchInput/>
        </h1>
      </main>
    </div>
  );
}
