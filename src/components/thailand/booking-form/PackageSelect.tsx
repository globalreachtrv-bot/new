
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import { FormValues } from "./types";
import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface PackageSelectProps {
  form: UseFormReturn<FormValues>;
  isEnglish: boolean;
  selectedHotel?: any;
}

export const PackageSelect = ({ form, isEnglish, selectedHotel }: PackageSelectProps) => {
  const [open, setOpen] = useState(false);
  const [packageOptions, setPackageOptions] = useState<{value: string, label: string, price: string}[]>([]);
  
  // Get package options from the parent component
  useEffect(() => {
    // Extract package options from the parent component
    if (selectedHotel) {
      // If we have a specific hotel, make sure it's included in options
      const currentOptions = packageOptions.map(option => option.value);
      if (!currentOptions.includes(selectedHotel.title)) {
        setPackageOptions(prev => [
          ...prev,
          { 
            value: selectedHotel.title, 
            label: selectedHotel.title,
            price: selectedHotel.price
          }
        ]);
      }
    } else {
      // Get package options from the parent component
      const options = [
        { value: "برنامج 1", label: "برنامج 1", price: "12600 ريال" },
        { value: "برنامج 2", label: "برنامج 2", price: "14200 ريال" },
        { value: "برنامج 3", label: "برنامج 3", price: "16800 ريال" },
        { value: "باكج 4", label: "باكج 4", price: "22522 ريال" },
      ];
      setPackageOptions(options);
    }
  }, [selectedHotel]);

  // Update form values when selectedHotel changes
  useEffect(() => {
    if (selectedHotel) {
      form.setValue("packageType", selectedHotel.title);
      form.setValue("price", selectedHotel.price);
    }
  }, [selectedHotel, form]);

  const handlePackageSelect = (value: string) => {
    form.setValue("packageType", value);
    
    // Set the corresponding price
    const selectedOption = packageOptions.find(option => option.value === value);
    if (selectedOption) {
      form.setValue("price", selectedOption.price);
    }
    
    setOpen(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormField
        control={form.control}
        name="packageType"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="block text-white mb-2 font-medium">
              {isEnglish ? "Select Package" : "اختر الباكج"}
            </FormLabel>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <button
                    className="flex h-10 items-center justify-between rounded-md border border-white/30 bg-white/10 px-4 py-2 text-sm text-white shadow-sm hover:bg-white/20 w-full"
                    aria-expanded={open}
                    type="button"
                  >
                    {field.value
                      ? packageOptions.find((option) => option.value === field.value)?.label
                      : isEnglish ? "Select package..." : "اختر الباكج..."}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command className="w-full">
                  <CommandInput placeholder={isEnglish ? "Search packages..." : "ابحث عن الباكج..."} />
                  <CommandEmpty>{isEnglish ? "No packages found." : "لم يتم العثور على باكج."}</CommandEmpty>
                  <CommandGroup className="max-h-64 overflow-auto">
                    {packageOptions.map((option) => (
                      <CommandItem
                        key={option.value}
                        value={option.value}
                        onSelect={() => handlePackageSelect(option.value)}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            field.value === option.value ? "opacity-100" : "opacity-0"
                          )}
                        />
                        {option.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
            <FormMessage className="text-red-400 text-sm mt-1" />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="price"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="block text-white mb-2 font-medium">
              {isEnglish ? "Price" : "السعر"}
            </FormLabel>
            <FormControl>
              <Input
                {...field}
                readOnly
                className="bg-white/10 border-white/30 text-white"
              />
            </FormControl>
          </FormItem>
        )}
      />
    </div>
  );
};
