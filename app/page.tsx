export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Welcome to FrontAITest</h1>
        <p className="mb-8 text-lg text-gray-600">
          Built with Next.js 16, TypeScript, and TailwindCSS
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="#"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white font-medium hover:bg-blue-700 transition"
          >
            Get Started
          </a>
          <a
            href="#"
            className="rounded-lg border border-gray-300 px-6 py-3 font-medium hover:bg-gray-50 transition"
          >
            Learn More
          </a>
        </div>
      </div>
    </main>
  );
}
