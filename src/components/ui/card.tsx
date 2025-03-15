
import * as React from "react"
import { cn } from "@/lib/utils"
import { Image } from "lucide-react"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

const CardImage = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { 
    src?: string; 
    alt?: string;
    fallback?: React.ReactNode;
    aspectRatio?: "auto" | "square" | "video" | "portrait";
    overlay?: boolean;
    className?: string;
  }
>(({ className, src, alt = "", fallback, aspectRatio = "auto", overlay = false, ...props }, ref) => {
  const [imageError, setImageError] = React.useState(false);
  
  const aspectRatioClasses = {
    auto: "aspect-auto",
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]",
  };
  
  return (
    <div 
      ref={ref}
      className={cn(
        "relative overflow-hidden", 
        aspectRatioClasses[aspectRatio],
        className
      )} 
      {...props}
    >
      {src && !imageError ? (
        <>
          <img 
            src={src} 
            alt={alt}
            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
            onError={() => setImageError(true)}
          />
          {overlay && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent opacity-70"></div>
          )}
        </>
      ) : fallback ? (
        fallback
      ) : (
        <div className="flex items-center justify-center w-full h-full bg-muted">
          <Image className="w-12 h-12 text-muted-foreground/50" />
        </div>
      )}
    </div>
  );
})
CardImage.displayName = "CardImage"

export { 
  Card, 
  CardHeader, 
  CardFooter, 
  CardTitle, 
  CardDescription, 
  CardContent,
  CardImage
}
