import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Calendar, User, BookOpen, Building2, GraduationCap } from "lucide-react";
import { type Certificate } from "@/lib/certificates";

interface VerificationResultProps {
  certificate: Certificate;
  onReset: () => void;
}

/**
 * Design Philosophy: Modern Corporate Glassmorphism
 * - Displays verified certificate with glassmorphic card
 * - Green success state with checkmark icon
 * - Organized detail grid with icons
 * - Smooth entrance animation
 */

export default function VerificationResult({
  certificate,
  onReset,
}: VerificationResultProps) {
  const verificationDate = new Date().toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <Card className="glass p-8 sm:p-10 animate-fade-in">
      {/* Success Header */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="mb-4">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663776332097/WXmAkxpEksBtQTe47Zy2EN/verification-success-icon-TsbHtGRAwze5LHWKWoL2V9.webp"
            alt="Verified"
            className="w-24 h-24 mx-auto"
          />
        </div>
        <h3 className="text-2xl font-display text-gray-900 mb-1">
          Certificate Verified
        </h3>
        <p className="text-sm text-green-600 font-semibold">✓ AUTHENTIC</p>
      </div>

      {/* Certificate Details Grid */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Certificate ID */}
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                <span className="text-blue-600 font-semibold text-sm">ID</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Certificate ID
              </p>
              <p className="text-base font-semibold text-gray-900 mt-1">
                {certificate.certificateId}
              </p>
            </div>
          </div>

          {/* Student Name */}
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                <User className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Student Name
              </p>
              <p className="text-base font-semibold text-gray-900 mt-1">
                {certificate.studentName}
              </p>
            </div>
          </div>

          {/* Roll Number */}
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                <span className="text-blue-600 font-semibold text-sm">RN</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Roll Number
              </p>
              <p className="text-base font-semibold text-gray-900 mt-1">
                {certificate.rollNumber}
              </p>
            </div>
          </div>

          {/* Department */}
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                <GraduationCap className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Department
              </p>
              <p className="text-base font-semibold text-gray-900 mt-1">
                {certificate.department}
              </p>
            </div>
          </div>

          {/* College */}
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                <Building2 className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                College
              </p>
              <p className="text-base font-semibold text-gray-900 mt-1">
                {certificate.college}
              </p>
            </div>
          </div>

          {/* Internship Program */}
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-100">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Program
              </p>
              <p className="text-base font-semibold text-gray-900 mt-1">
                {certificate.internshipProgram}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dates and Status */}
      <div className="bg-green-50 rounded-lg p-6 mb-8 border border-green-200">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          {/* Start Date */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Start Date
            </p>
            <p className="text-base font-semibold text-gray-900">
              {certificate.startDate}
            </p>
          </div>

          {/* End Date */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              End Date
            </p>
            <p className="text-base font-semibold text-gray-900">
              {certificate.endDate}
            </p>
          </div>

          {/* Issue Date */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Issue Date
            </p>
            <p className="text-base font-semibold text-gray-900">
              {certificate.issueDate}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Status
          </p>
          <Badge className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-1">
            {certificate.status}
          </Badge>
        </div>
      </div>

      {/* Verification Timestamp */}
      <div className="bg-gray-100 rounded-lg p-4 mb-8 text-center">
        <p className="text-xs text-gray-600 mb-1">Verified On</p>
        <p className="text-sm font-semibold text-gray-900">{verificationDate}</p>
      </div>

      {/* Action Button */}
      <Button
        onClick={onReset}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all duration-200 hover:shadow-lg active:scale-95"
      >
        Verify Another Certificate
      </Button>
    </Card>
  );
}
