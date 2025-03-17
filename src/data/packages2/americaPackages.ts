
import { PackageItem } from "./types";
import { createPackage, resetIdCounter } from "./utils";

// Reset ID counter for packages
resetIdCounter();

export const americaPackages: PackageItem[] = [
  createPackage(
    "باكج امريكا",
    [
      "15 يوم",
      "شامل استقبال وتوديع",
      "فندق نيويورك 4 ليالي",
      "فندق أورلاندو 4 ليالي",
      "فندق ميامي 4 ليالي",
      "فندق نيويورك 2 ليالي",
      "افطار لشخصين",
      "طيران داخلي من نيويورك إلى أورلاندو",
      "طيران داخلي من ميامي إلى نيويورك",
      "قطار داخلي من أولاندو إلى ميامي"
    ],
    "13800 ريال",
    "/lovable-uploads/23c06fc9-77ef-4079-be54-273b956a5d5a.png",
    ["نيويورك", "أورلاندو", "ميامي"],
    "15 يوم",
    ["تمثال الحرية", "سنترال بارك", "عالم ديزني", "يونيفرسال ستوديوز", "شواطئ ميامي", "برج إمباير ستيت"]
  )
];
