import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/context/LanguageContext";

interface LocationFieldProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function LocationField({ value, onChange, placeholder, className }: LocationFieldProps) {
  const { country } = useLanguage();

  return (
    <div className={className}>
      <Label htmlFor="location" className="text-sm font-medium text-gray-700">
        {country.locationLabel}
      </Label>
      <Input
        id="location"
        type="text"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder || `Enter your ${country.locationLabel.toLowerCase()}`}
        className="mt-1"
      />
    </div>
  );
}