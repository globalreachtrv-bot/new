
import { PackageItem } from "./types";
import { createPackage } from "./utils";

// Reset ID counter for packages
export const turkishPackages: PackageItem[] = [
  createPackage(
    "باكج تركيا (إسطنبول - بورصة)",
    [
      "7 أيام",
      "استقبال وتوديع",
      "جولات سياحية",
      "فندق اسطنبول",
      "فندق بورصه",
      "شامل الافطار لشخصين",
      "شامل الضريبه",
      "مرشد سياحي"
    ],
    "8800 ريال",
    "/lovable-uploads/3ec77be5-21a0-446f-838d-48ad2b2ba0ba.png",
    ["إسطنبول", "بورصة"],
    "7 أيام",
    ["آيا صوفيا", "السوق المسقوف", "جبل أولوداغ"]
  ),
  createPackage(
    "باكج شمال تركيا",
    [
      "10 أيام",
      "سيارة",
      "فندق طرابزون",
      "فندق ازنقول",
      "افطار لشخصين",
      "شامل الضريبة"
    ],
    "7300 ريال",
    "/lovable-uploads/8aeaca38-c638-431e-8a66-3852edc2ccf9.png",
    ["طرابزون", "ازنقول"],
    "10 أيام",
    ["دير سوميلا", "بحيرة أوزنجول", "مرتفعات حيدر نبي"]
  )
  // Note: "باكج تركيا (اسطنبول)" has been removed
];
