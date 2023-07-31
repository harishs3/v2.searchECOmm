import SearchForm from "@/components/form/SearchForm";

export default function Home() {
    return (
      <main className="flex flex-col items-center justify-between p-24 min-h-screen">
          <h1 className="text-4xl font-bold text-gray-700 mb-4">
            Search.
          </h1>
  
        <SearchForm />
      </main>
    );
  }
  