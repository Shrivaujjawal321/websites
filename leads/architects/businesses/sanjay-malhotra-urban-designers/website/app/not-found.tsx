import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-palatinate-50 to-white px-4">
      <div className="text-center">
        <h1 className="text-9xl font-philosopher font-bold text-palatinate mb-4">404</h1>
        <h2 className="text-3xl md:text-4xl font-philosopher font-bold text-palatinate-dark mb-6">
          Page Not Found
        </h2>
        <p className="text-gray-600 font-exo text-lg mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-palatinate hover:bg-palatinate-dark text-white rounded-lg font-exo font-semibold transition-colors duration-200"
          >
            <Home size={20} />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-palatinate text-palatinate hover:bg-palatinate hover:text-white rounded-lg font-exo font-semibold transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
