
import { Suspense, lazy, LazyExoticComponent, ComponentType } from 'react';
import { Skeleton } from "@/components/ui/skeleton";

interface LazyComponentProps {
  component: LazyExoticComponent<ComponentType<any>>;
  props?: Record<string, any>;
}

export const LazyComponent = ({ component: Component, props = {} }: LazyComponentProps) => {
  return (
    <Suspense fallback={
      <div className="container mx-auto p-8 flex items-center justify-center min-h-[50vh]">
        <div className="space-y-4 w-full max-w-4xl">
          <Skeleton className="h-12 w-3/4 bg-gray-200/50" />
          <Skeleton className="h-64 w-full bg-gray-200/50" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-32 w-full bg-gray-200/50" />
            <Skeleton className="h-32 w-full bg-gray-200/50" />
            <Skeleton className="h-32 w-full bg-gray-200/50" />
          </div>
        </div>
      </div>
    }>
      <Component {...props} />
    </Suspense>
  );
};

export const createLazyComponent = (importFn: () => Promise<{ default: ComponentType<any> }>) => {
  return lazy(importFn);
};
