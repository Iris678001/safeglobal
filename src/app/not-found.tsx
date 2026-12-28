import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[#0a0c10] text-neutral-100">
      <div className="max-w-lg w-full border border-[#222730] bg-[#0e1117] p-8 sm:p-12 text-center">
        <p className="text-xs font-mono text-safeglobal uppercase tracking-widest mb-4">
          ERROR 404 // ROUTE NOT FOUND
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-neutral-400 leading-relaxed mb-8">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Button
          asChild
          className="bg-safeglobal hover:bg-safeglobal-dark text-white rounded-none border border-safeglobal px-6 py-3 text-xs font-mono font-semibold uppercase tracking-wider"
        >
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
