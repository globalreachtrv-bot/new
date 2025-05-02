
import { useContext, useRef, useMemo } from "react";
import { PackageItem } from "@/data/packages2";
import { LanguageContext } from "@/App";
import { PackageGridItem } from "./grid/PackageGridItem";
import { PackagesGridLayout } from "./grid/PackagesGridLayout";

interface PackagesGridProps {
  packages: PackageItem[];
  onPackageSelect: (pkg: PackageItem) => void;
  selectedPackage?: PackageItem | null;
  highlightedPackageTitle?: string;
}

export const PackagesGrid = ({
  packages,
  onPackageSelect,
  selectedPackage = null,
  highlightedPackageTitle
}: PackagesGridProps) => {
  const { isEnglish } = useContext(LanguageContext);
  const highlightedRef = useRef<HTMLDivElement>(null);

  // Log for debugging
  console.log(`Rendering PackagesGrid with ${packages.length} packages`);
  console.log(`Highlighted package title: ${highlightedPackageTitle || "none"}`);
  
  // فنادق البوسنة المميزة (البوسنة والهرسك 1, 2, 3)
  const bosniaPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج البوسنة والهرسك 1" || 
      pkg.title === "باكج البوسنة والهرسك 2" ||
      pkg.title === "باكج البوسنة والهرسك 3" ||
      pkg.title === "باكج البوسنة 3"
    );
  }, [packages]);
  
  // باقات تركيا
  const turkeyPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج تركيا (إسطنبول - بورصة)" || 
      pkg.title === "باكج طرابزون ( تركيا )" || 
      pkg.title === "باكج شمال تركيا" ||
      pkg.title === "باكج تركيا (اسطنبول)"
    );
  }, [packages]);
  
  // باقات جورجيا
  const georgiaPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج جورجيا 1" || 
      pkg.title === "باكج جورجيا 2" || 
      pkg.title === "باكج جورجيا 3"
    );
  }, [packages]);
  
  // باقات أذربيجان
  const azerbaijanPackages = useMemo(() => {
    const mainPackages = packages.filter(pkg => 
      pkg.title === "باكج اذربيجان 1" || 
      pkg.title === "باكج اذربيجان 2" || 
      pkg.title === "باكج اذربيجان 3"
    );
    
    const additionalPackages = packages.filter(pkg => 
      pkg.title === "باكج اذربيجان 4" || 
      pkg.title === "باكج اذربيجان 5" || 
      pkg.title === "باكج اذربيجان 6"
    );
    
    return {
      mainPackages,
      additionalPackages
    };
  }, [packages]);
  
  // باقات ماليزيا
  const malaysiaPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج ماليزيا 1" || 
      pkg.title === "باكج ماليزيا 2" || 
      pkg.title === "باكج ماليزيا 3"
    );
  }, [packages]);
  
  // باقات تايلاند
  const thailandPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج تايلاند 1" || 
      pkg.title === "باكج تايلاند 2" || 
      pkg.title === "باكج تايلاند 3"
    );
  }, [packages]);
  
  // أوروبا (روسيا ، بولندا ، اليونان)
  const europePackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج روسيا" || 
      pkg.title === "باكج بولندا" || 
      pkg.title === "باكج اليونان"
    );
  }, [packages]);
  
  // امريكا والصين
  const americaAndChinaPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج امريكا" || 
      pkg.title === "باكج نيويورك امريكا" || 
      pkg.title === "باكج الصين"
    );
  }, [packages]);
  
  // باقات إيطاليا وإسبانيا
  const italySpainPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج ايطاليا (ميلانو)" || 
      pkg.title === "باكج ايطاليا روما" || 
      pkg.title === "باكج اسبانيا"
    );
  }, [packages]);
  
  // باقات شمال أفريقيا (المغرب ، تونس ، الجزائر)
  const northAfricaPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج المغرب" || 
      pkg.title === "باكج تونس" || 
      pkg.title === "باكج الجزائر"
    );
  }, [packages]);
  
  // باقات السفاري (جنوب أفريقيا ، تنزانيا ، كينيا)
  const safariPackages = useMemo(() => {
    return packages.filter(pkg => 
      pkg.title === "باكج جنوب افريقيا" || 
      pkg.title === "باكج تنزانيا سفاري" || 
      pkg.title === "باكج كينيا سفاري"
    );
  }, [packages]);
  
  // جميع الباقات الأخرى التي لم يتم تصنيفها
  const otherPackages = useMemo(() => {
    const allFilteredPackages = [
      ...bosniaPackages,
      ...turkeyPackages,
      ...georgiaPackages,
      ...azerbaijanPackages.mainPackages,
      ...azerbaijanPackages.additionalPackages,
      ...malaysiaPackages,
      ...thailandPackages,
      ...europePackages,
      ...americaAndChinaPackages,
      ...italySpainPackages,
      ...northAfricaPackages,
      ...safariPackages
    ];
    
    const allFilteredIds = new Set(allFilteredPackages.map(pkg => pkg.id));
    return packages.filter(pkg => !allFilteredIds.has(pkg.id));
  }, [packages, bosniaPackages, turkeyPackages, georgiaPackages, azerbaijanPackages, malaysiaPackages, thailandPackages, europePackages, americaAndChinaPackages, italySpainPackages, northAfricaPackages, safariPackages]);
  
  console.log("Bosnia packages found:", bosniaPackages.length);
  console.log("Turkey packages found:", turkeyPackages.length);
  console.log("Georgia packages found:", georgiaPackages.length);
  console.log("Azerbaijan packages found:", azerbaijanPackages.mainPackages.length + azerbaijanPackages.additionalPackages.length);
  console.log("Malaysia packages found:", malaysiaPackages.length);
  console.log("Thailand packages found:", thailandPackages.length);
  console.log("Europe packages found:", europePackages.length);
  console.log("America & China packages found:", americaAndChinaPackages.length);
  console.log("Italy & Spain packages found:", italySpainPackages.length);
  console.log("North Africa packages found:", northAfricaPackages.length);
  console.log("Safari packages found:", safariPackages.length);
  console.log("Other packages found:", otherPackages.length);
  
  if (!packages || packages.length === 0) {
    return (
      <div className="text-center p-8 text-gray-300">
        {isEnglish 
          ? "No packages available at the moment. Please check back later."
          : "لا توجد باقات متاحة حالياً. الرجاء التحقق لاحقاً."
        }
      </div>
    );
  }
  
  // عرض البطاقات حسب المجموعات
  const renderPackageGroup = (groupPackages: PackageItem[], title: string) => {
    if (groupPackages.length === 0) return null;
    
    return (
      <PackagesGridLayout groupTitle={title} packagesCount={groupPackages.length}>
        {groupPackages.map((pkg) => {
          const isSelected = selectedPackage?.id === pkg.id;
          // ابرز باكج اليونان إذا لم يتم تحديد عنوان معين للإبراز
          const isHighlighted = highlightedPackageTitle
            ? pkg.title.includes(highlightedPackageTitle)
            : pkg.title.includes("باكج اليونان");

          return (
            <PackageGridItem
              key={pkg.id}
              package={pkg}
              onClick={onPackageSelect}
              isSelected={isSelected}
              isHighlighted={isHighlighted}
              highlightedRef={isHighlighted ? highlightedRef : null}
            />
          );
        })}
      </PackagesGridLayout>
    );
  };

  return (
    <>
      {/* مجموعة باقات البوسنة المميزة */}
      {renderPackageGroup(bosniaPackages, "باقات البوسنة المميزة")}
      
      {/* مجموعة باقات تركيا */}
      {renderPackageGroup(turkeyPackages, "باقات تركيا المميزة")}
      
      {/* مجموعة باقات جورجيا */}
      {renderPackageGroup(georgiaPackages, "باقات جورجيا")}
      
      {/* مجموعة باقات أذربيجان الرئيسية */}
      {renderPackageGroup(azerbaijanPackages.mainPackages, "باقات أذربيجان الرئيسية")}
      
      {/* مجموعة باقات أذربيجان الإضافية */}
      {renderPackageGroup(azerbaijanPackages.additionalPackages, "باقات أذربيجان الإضافية")}
      
      {/* مجموعة باقات ماليزيا */}
      {renderPackageGroup(malaysiaPackages, "باقات ماليزيا المميزة")}
      
      {/* مجموعة باقات تايلاند */}
      {renderPackageGroup(thailandPackages, "باقات تايلاند المميزة")}
      
      {/* مجموعة باقات أوروبا */}
      {renderPackageGroup(europePackages, "وجهات أوروبية مميزة")}
      
      {/* مجموعة باقات أمريكا والصين */}
      {renderPackageGroup(americaAndChinaPackages, "باقات أمريكا والصين")}
      
      {/* مجموعة باقات إيطاليا وإسبانيا */}
      {renderPackageGroup(italySpainPackages, "باقات إيطاليا وإسبانيا")}
      
      {/* مجموعة باقات شمال أفريقيا */}
      {renderPackageGroup(northAfricaPackages, "باقات شمال أفريقيا")}
      
      {/* مجموعة باقات السفاري */}
      {renderPackageGroup(safariPackages, "باقات السفاري الأفريقية")}
      
      {/* باقي الباقات */}
      {otherPackages.length > 0 && (
        <PackagesGridLayout groupTitle="وجهات أخرى متنوعة" packagesCount={otherPackages.length}>
          {otherPackages.map((pkg) => {
            const isSelected = selectedPackage?.id === pkg.id;
            const isHighlighted = false;

            return (
              <PackageGridItem
                key={pkg.id}
                package={pkg}
                onClick={onPackageSelect}
                isSelected={isSelected}
                isHighlighted={isHighlighted}
                highlightedRef={null}
              />
            );
          })}
        </PackagesGridLayout>
      )}
    </>
  );
};
