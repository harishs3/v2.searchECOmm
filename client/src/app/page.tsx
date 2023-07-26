import Image from 'next/image';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-between p-24 min-h-screen">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-700 mb-4">
          Connecting you to  <i> life-saving </i> <br></br> organic, eco-friendly, and natural products from all across the web
        </h1>
          
      </div>

      <div className="w-full max-w-md">
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Start your search today!"
            className="w-full p-4 pr-16 text-lg border border-gray-300 rounded-md"
          />
          <button className="absolute right-4 top-2/4 transform -translate-y-2/4 px-4 py-2 bg-blue-500 text-white rounded-md">
            Q
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">Login. Type Whatever Product You Need. Search.</p>
      </div>

    </main>
  );
}


