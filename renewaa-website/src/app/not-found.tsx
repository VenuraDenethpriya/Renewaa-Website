import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-blue-500 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-6">Page Not Found</h2>
      <p className="text-blue-200/70 max-w-md mb-8">
        The link might be broken or the page was moved. Explore our core services to get back on track.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link href="/" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-500 transition-colors">
          Go to Homepage
        </Link>
        <Link href="/services" className="px-6 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-colors">
          View Services
        </Link>
      </div>
    </main>
  );
}