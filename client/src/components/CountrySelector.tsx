import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function CountrySelector() {
  const { country, countries, setCountry } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center gap-1 h-8 px-2 text-gray-600 hover:text-bjj-red"
        >
          <span className="text-sm">{country.flag}</span>
          <Globe className="h-3 w-3" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 sm:w-64 p-2" align="end">
        <div className="space-y-2">
          <h4 className="font-medium text-xs sm:text-sm">Select Country</h4>
          <div className="grid gap-1 max-h-48 sm:max-h-64 overflow-y-auto">
            {countries.map((c) => (
              <button
                key={c.code}
                onClick={() => {
                  setCountry(c);
                  setOpen(false);
                }}
                className={`flex items-center space-x-2 w-full p-2 text-left rounded-md hover:bg-gray-100 text-xs sm:text-sm ${
                  country.code === c.code ? 'bg-bjj-red/10 border border-bjj-red' : ''
                }`}
              >
                <span className="text-sm">{c.flag}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{c.name}</div>
                  <div className="text-xs text-gray-500 capitalize">{c.currency} • {c.language}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}