import { useCallback, useEffect, useRef } from "react";

/**
 * Custom hook to control skipping behavior (e.g., pagination reset).
 * 
 * Returns a tuple:
 *  - shouldSkip: boolean (whether to skip)
 *  - skip: function to temporarily disable skip
 */
export function useSkipper() {
  const shouldSkipRef = useRef(true);
  const shouldSkip = shouldSkipRef.current;

  const skip = useCallback(() => {
    shouldSkipRef.current = false;
  }, []);

  useEffect(() => {
    shouldSkipRef.current = true;
  });

  return [shouldSkip, skip];
}