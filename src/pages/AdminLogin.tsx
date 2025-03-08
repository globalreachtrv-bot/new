
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LanguageContext } from "../App";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

const AdminLogin = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Call the edge function for authentication
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({
          action: 'login',
          email,
          password
        })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }
      
      // Set the session in Supabase client
      await supabase.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token
      });
      
      toast({
        title: isEnglish ? "Login Successful" : "تم تسجيل الدخول بنجاح",
        description: isEnglish ? "Welcome back" : "مرحبًا بعودتك",
      });
      
      navigate("/service-control");
    } catch (error: any) {
      console.error("Login error:", error);
      toast({
        variant: "destructive",
        title: isEnglish ? "Login Failed" : "فشل تسجيل الدخول",
        description: error.message || (isEnglish ? "Please check your credentials and try again" : "يرجى التحقق من بيانات الاعتماد الخاصة بك والمحاولة مرة أخرى"),
      });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#010C11] to-[#0b1f2c] p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold font-tajawal text-center">
            {isEnglish ? "Admin Login" : "تسجيل دخول المسؤول"}
          </CardTitle>
          <CardDescription className="text-center">
            {isEnglish 
              ? "Please enter your credentials to access the admin area" 
              : "يرجى إدخال بيانات الاعتماد الخاصة بك للوصول إلى منطقة الإدارة"}
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">
                {isEnglish ? "Email" : "البريد الإلكتروني"}
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEnglish ? "admin@example.com" : "admin@example.com"}
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium">
                {isEnglish ? "Password" : "كلمة المرور"}
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isEnglish ? "••••••" : "••••••"}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              type="submit" 
              className="w-full" 
              disabled={loading}
            >
              {loading 
                ? (isEnglish ? "Logging in..." : "جاري تسجيل الدخول...") 
                : (isEnglish ? "Login" : "تسجيل الدخول")}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default AdminLogin;
