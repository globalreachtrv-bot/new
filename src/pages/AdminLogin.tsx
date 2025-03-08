
import { useContext, useState } from "react";
import { LanguageContext } from "../App";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";

interface LoginFormData {
  email: string;
  password: string;
}

const AdminLogin = () => {
  const { isEnglish } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    try {
      // Try direct login first
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        // If direct login fails, try with the auth edge function
        const response = await supabase.functions.invoke('auth', {
          body: {
            action: 'login',
            email: data.email,
            password: data.password,
          },
        });

        if (response.error) {
          throw new Error(response.error);
        }

        // Login successful via edge function
        toast({
          title: isEnglish ? "Login Successful" : "تم تسجيل الدخول بنجاح",
          description: isEnglish 
            ? "Welcome to the admin panel." 
            : "مرحبًا بك في لوحة التحكم.",
        });
        
        navigate("/service-control");
        return;
      }

      // Direct login successful
      toast({
        title: isEnglish ? "Login Successful" : "تم تسجيل الدخول بنجاح",
        description: isEnglish 
          ? "Welcome to the admin panel." 
          : "مرحبًا بك في لوحة التحكم.",
      });
      
      navigate("/service-control");

    } catch (error) {
      console.error("Login error:", error);
      toast({
        variant: "destructive",
        title: isEnglish ? "Login Failed" : "فشل تسجيل الدخول",
        description: isEnglish 
          ? "Invalid email or password. Please try again." 
          : "البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center font-tajawal">
            {isEnglish ? "Admin Login" : "تسجيل دخول المسؤول"}
          </CardTitle>
          <CardDescription className="text-center font-tajawal">
            {isEnglish 
              ? "Enter your credentials to access the admin panel." 
              : "أدخل بيانات الاعتماد الخاصة بك للوصول إلى لوحة التحكم."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">
                {isEnglish ? "Email" : "البريد الإلكتروني"}
              </label>
              <Input
                type="email"
                placeholder={isEnglish ? "Enter your email" : "أدخل بريدك الإلكتروني"}
                {...register("email", { 
                  required: true,
                  pattern: /^\S+@\S+$/i
                })}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 font-tajawal">
                  {isEnglish
                    ? "Please enter a valid email address"
                    : "يرجى إدخال عنوان بريد إلكتروني صالح"}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">
                {isEnglish ? "Password" : "كلمة المرور"}
              </label>
              <Input
                type="password"
                placeholder={isEnglish ? "Enter your password" : "أدخل كلمة المرور"}
                {...register("password", { required: true })}
                className={errors.password ? "border-red-500" : ""}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 font-tajawal">
                  {isEnglish
                    ? "Password is required"
                    : "كلمة المرور مطلوبة"}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {isEnglish ? "Logging in..." : "جاري تسجيل الدخول..."}
                </>
              ) : (
                isEnglish ? "Login" : "تسجيل الدخول"
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter>
          <Button 
            variant="outline" 
            className="w-full" 
            onClick={() => navigate("/")}
          >
            {isEnglish ? "Back to Home" : "العودة للرئيسية"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default AdminLogin;
