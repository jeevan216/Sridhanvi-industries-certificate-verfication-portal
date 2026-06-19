import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CheckCircle2, XCircle, Shield, Lock, Award } from "lucide-react";
import { searchCertificate, type Certificate } from "@/lib/certificates";
import VerificationResult from "@/components/VerificationResult";
import TrustSection from "@/components/TrustSection";

/**
 * Design Philosophy: Modern Corporate Glassmorphism
 * - Glassmorphic cards with backdrop blur effects
 * - Blue-green color identity (#4F88A2 primary, #10B981 success)
 * - Smooth animations (180-300ms) for premium feel
 * - Geometric decorative elements in corners
 * - Professional typography: Poppins (display) + Inter (body)
 */

export default function Home() {
  const [certificateId, setCertificateId] = useState("");
  const [searchResult, setSearchResult] = useState<Certificate | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!certificateId.trim()) return;

    setIsLoading(true);
    // Simulate API delay for premium feel
    await new Promise((resolve) => setTimeout(resolve, 500));

    const result = searchCertificate(certificateId);
    if (result) {
      setSearchResult(result);
      setNotFound(false);
    } else {
      setSearchResult(null);
      setNotFound(true);
    }
    setHasSearched(true);
    setIsLoading(false);
  };

  const handleReset = () => {
    setCertificateId("");
    setSearchResult(null);
    setNotFound(false);
    setHasSearched(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <polygon points="100,0 200,100 100,200 0,100" fill="#7ED957" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-96 h-96 opacity-5 pointer-events-none">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <polygon points="100,0 200,100 100,200 0,100" fill="#7ED957" />
        </svg>
      </div>

      {/* Watermark S background */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <div className="text-9xl font-display text-gray-400">S</div>
      </div>

      {/* Main content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663776332097/WXmAkxpEksBtQTe47Zy2EN/sridhanvi-logo-ejbkEGskv7tVy7ECJciNz6.webp"
                alt="Sridhanvi Industries"
                className="h-16 w-16"
              />
            </div>

            {/* Company name and heading */}
            <h1 className="text-sm font-semibold text-blue-600 tracking-widest uppercase mb-4">
              Sridhanvi Industries
            </h1>
            <h2 className="text-4xl sm:text-5xl font-display text-gray-900 mb-4 leading-tight">
              Certificate Verification Portal
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Verify internship and training certificates issued by Sridhanvi Industries with complete authenticity and transparency.
            </p>
          </div>
        </section>

        {/* Main Verification Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            {/* Verification Card */}
            {!hasSearched ? (
              <Card className="glass p-8 sm:p-10 animate-fade-in">
                <h3 className="text-2xl font-display text-gray-900 mb-2">
                  Verify Certificate
                </h3>
                <p className="text-gray-600 mb-8">
                  Enter a Certificate ID to verify the certificate details and authenticity.
                </p>

                {/* Input field */}
                <div className="space-y-4">
                  <div>
                    <label htmlFor="certificateId" className="block text-sm font-semibold text-gray-700 mb-2">
                      Certificate ID
                    </label>
                    <Input
                      id="certificateId"
                      type="text"
                      placeholder="CID-000"
                      value={certificateId}
                      onChange={(e) => setCertificateId(e.target.value.toUpperCase())}
                      onKeyPress={handleKeyPress}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      disabled={isLoading}
                    />
                  </div>

                  {/* Verify button */}
                  <Button
                    onClick={handleSearch}
                    disabled={isLoading || !certificateId.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:shadow-lg active:scale-95"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      "Verify Certificate"
                    )}
                  </Button>
                </div>
              </Card>
            ) : (
              <>
                {/* Verification Result */}
                {searchResult && (
                  <VerificationResult
                    certificate={searchResult}
                    onReset={handleReset}
                  />
                )}

                {/* Not Found Result */}
                {notFound && (
                  <Card className="glass p-8 sm:p-10 animate-fade-in">
                    <div className="flex flex-col items-center text-center">
                      <div className="mb-6">
                        <XCircle className="w-20 h-20 text-red-500 mx-auto" />
                      </div>
                      <h3 className="text-2xl font-display text-gray-900 mb-2">
                        Certificate Not Found
                      </h3>
                      <p className="text-gray-600 mb-8 max-w-md">
                        The entered Certificate ID does not exist in our records. Please check the Certificate ID and try again.
                      </p>
                      <Button
                        onClick={handleReset}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200"
                      >
                        Try Another Certificate
                      </Button>
                    </div>
                  </Card>
                )}
              </>
            )}
          </div>
        </section>

        {/* Trust Section */}
        <TrustSection />

        {/* Footer */}
        <footer className="bg-gray-50 border-t border-gray-200 py-12 px-4 sm:px-6 lg:px-8 mt-16">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-lg font-display text-gray-900 mb-2">
              Sridhanvi Industries
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Certificate Verification System
            </p>
            <p className="text-xs text-gray-500">
              © 2026 Sridhanvi Industries. All Rights Reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
