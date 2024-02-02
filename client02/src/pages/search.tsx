import SearchForm from "@/components/form/SearchForm";
import Link from "next/link";

export default function Home() {
    return (
        <main className="flex flex-col items-center justify-between p-24 min-h-screen">
            <h1 className="text-4xl font-bold text-gray-700 mb-4">
              Search.
            </h1>
    
          <SearchForm></SearchForm>
          <p className="text-center text-sm text-gray-600 p-2">
          <i>Don't know what to shop? Click <b><Link target="_blank" href="/catalog">here</Link> </b> to see our catalog!</i>
          </p>
        </main>

    );
}