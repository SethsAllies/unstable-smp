import { BadgeCheck } from "lucide-react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

export type VerificationType = "blue" | "gray" | "gold" | "affiliate";

interface VerificationBadgeProps {
  type: VerificationType;
  orgName?: string;
  orgLogo?: string;
  verifiedSince?: string;
  className?: string;
}

const badgeColors: Record<VerificationType, string> = {
  blue: "text-blue-500",
  gray: "text-gray-500",
  gold: "text-yellow-500",
  affiliate: "text-blue-500",
};

const badgeLabels: Record<VerificationType, string> = {
  blue: "Verified Individual",
  gray: "Government / Public Service",
  gold: "Verified Organization",
  affiliate: "Affiliated Account",
};

const badgeDescriptions: Record<VerificationType, string> = {
  blue: "This account is verified because it's notable in government, news, entertainment, or another designated category.",
  gray: "This account is verified because it's a government or public service account.",
  gold: "This account is verified because it's an official organization or brand.",
  affiliate: "This account is verified because it is an affiliate of an organization.",
};

export function VerificationBadge({ type, orgName, orgLogo, verifiedSince, className }: VerificationBadgeProps) {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <span className={`inline-flex items-center gap-0.5 cursor-pointer ${className}`}>
          <BadgeCheck className={`w-5 h-5 ${badgeColors[type]}`} />
          {type === "affiliate" && orgLogo && (
            <img src={orgLogo} alt={orgName} className="w-4 h-4 rounded-full border border-gray-200" />
          )}
        </span>
      </HoverCardTrigger>
      <HoverCardContent className="w-80 bg-white border border-gray-200 shadow-lg rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <BadgeCheck className={`w-6 h-6 ${badgeColors[type]}`} />
          <span className="font-bold text-gray-900">{badgeLabels[type]}</span>
        </div>
        <p className="text-sm text-gray-600 mb-3">
          {type === "affiliate" && orgName
            ? `This account is verified because it is an affiliate of @${orgName}.`
            : badgeDescriptions[type]}
        </p>
        {type === "affiliate" && orgName && (
          <div className="flex items-center gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
            {orgLogo && <img src={orgLogo} alt={orgName} className="w-6 h-6 rounded-full" />}
            <span className="text-sm font-medium text-blue-500 hover:underline cursor-pointer">@{orgName}</span>
          </div>
        )}
        {verifiedSince && (
          <p className="text-xs text-gray-400 mb-2">Verified since {verifiedSince}</p>
        )}
        <p className="text-xs text-blue-500 cursor-pointer hover:underline">Learn more about verification</p>
      </HoverCardContent>
    </HoverCard>
  );
}
