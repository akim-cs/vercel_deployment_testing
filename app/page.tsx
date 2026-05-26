"use client";

import { useState } from "react";

export default function Home() {
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function callApi() {
    setLoading(true);
    try {
      const res = await fetch("/api/hello");
      const data = await res.json();
      setResponse(data.message);
    } catch {
      setResponse("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Hello, Next.js</h1>
        <p className="text-gray-500 text-lg">
          A minimal Next.js 14 app with TypeScript and Tailwind CSS.
        </p>
        <button
          onClick={callApi}
          disabled={loading}
          className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors"
        >
          {loading ? "Loading..." : "Call API"}
        </button>
        {response && (
          <div className="mt-4 p-4 bg-gray-100 rounded-lg text-gray-800 text-sm font-mono">
            {response}
          </div>
        )}
      </div>
    </main>
  );
}
