
import { useRef, useEffect } from 'react';

/**
 * Custom hook to determine if this is the first render of a component
 * @returns boolean indicating if this is the first render
 */
export const useIsFirstRender = (): boolean => {
  const isFirstRender = useRef(true);

  useEffect(() => {
    isFirstRender.current = false;
  }, []);

  return isFirstRender.current;
};
