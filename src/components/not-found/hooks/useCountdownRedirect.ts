
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const useCountdownRedirect = (initialSeconds: number = 5) => {
  const [countdown, setCountdown] = useState(initialSeconds);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Clear any existing timer first to prevent duplicates
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    console.log("Starting countdown timer for redirect", { initialSeconds });

    // Set up the new timer
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
          }
          
          try {
            console.log("Countdown completed, redirecting to home");
            navigate('/', { replace: true });
          } catch (err) {
            console.error("Navigation error, using fallback", err);
            // Fallback direct navigation
            window.location.href = "/";
          }
          
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [navigate, initialSeconds]);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return { countdown, clearTimer };
};
