import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Zap, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";
// 🔥 Firebase import
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
// === Cấu hình Firebase ===
const firebaseConfig = {
  apiKey: "AIzaSyDV_n5AKY6wh-It3E7MhqkCF3WKydKVDjU",
  authDomain: "secondhandevandbatterytrading.firebaseapp.com",
  projectId: "secondhandevandbatterytrading",
  storageBucket: "secondhandevandbatterytrading.firebasestorage.app",
  messagingSenderId: "87318652983",
  appId: "1:87318652983:web:3ed58ede1b7246ef83b7b2",
  measurementId: "G-Z3TJBFLH07",
};

// === Khởi tạo Firebase ===
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
// Validation schemas
const loginSchema = z.object({
  email: z.string().email("Email không hợp lệ").trim(),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

const registerSchema = z.object({
  // name: z.string().trim().min(2, "Tên phải có ít nhất 2 ký tự").max(100, "Tên quá dài"),
  email: z.string().email("Email không hợp lệ").trim(),
  // phone: z.string().regex(/^[0-9]{10}$/, "Số điện thoại phải có 10 chữ số"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Mật khẩu không khớp",
  path: ["confirmPassword"],
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

// Mock database
// const MOCK_USERS = [
//   { email: "test@example.com", password: "123456", name: "Nguyễn Văn A", phone: "0912345678" },
//   { email: "demo@ev.com", password: "demo123", name: "Demo User", phone: "0987654321" },
// ];

const Auth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string>("");
  const [registerError, setRegisterError] = useState<string>("");
  const navigate = useNavigate();

  // Check if user is already logged in
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        const userData = JSON.parse(user);
        if (userData.loggedIn) {
          // User already logged in, redirect to home
          navigate('/', { replace: true });
        }
      } catch (error) {
        // Invalid user data, clear it
        localStorage.removeItem('user');
      }
    }
  }, [navigate]);

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const handleLogin = async (data: LoginFormData) => {
  setIsLoading(true);
  setLoginError("");

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    const user = userCredential.user;
    const token = await user.getIdToken();

    console.log("Đăng nhập Firebase thành công!");
    const response = await fetch(`${API_BASE_URL}/api/v1/auth/firebase`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: token,
    });

    if (!response.ok) {
      throw new Error("Backend từ chối token hoặc lỗi xác thực");
    }

    const authResponse = await response.json();

    localStorage.setItem("user", JSON.stringify({
      email: user.email,
      name: user.displayName|| authResponse.name || "Người dùng mới",
      photoURL: user.photoURL,
      backendToken: authResponse.access_token,
      loggedIn: true,
      loginMethod: "email",
      loginTime: new Date().toISOString(),
      role: authResponse.role,
      refreshToken: authResponse.refresh_token
    }));

    toast({
      title: "Đăng nhập thành công!",
      description: `Chào mừng ${user.displayName || user.email}`,
    });

    navigate("/", { replace: true });
  } catch (error: any) {
    console.error("Lỗi đăng nhập:", error.code || error.message);
    setLoginError("Đăng nhập thất bại, vui lòng kiểm tra lại thông tin.");

    toast({
      title: "Đăng nhập thất bại",
      description: error.message || "Có lỗi xảy ra, vui lòng thử lại.",
      variant: "destructive",
    });
  } finally {
    setIsLoading(false);
  }
};


const handleRegister = async (data: RegisterFormData) => {
  setIsLoading(true);
  setRegisterError("");

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      data.email,
      data.password
    );

    const user = userCredential.user;
    const idToken = await user.getIdToken();

    console.log("Đăng ký Firebase thành công!");

    const response = await fetch(`${API_BASE_URL}/api/v1/auth/firebase`, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: idToken,
    });

    if (!response.ok) {
      throw new Error("Backend từ chối token hoặc lỗi xác thực");
    }

    const authResponse = await response.json(); 

    const userData = {
      email: user.email,
      name: user.displayName || authResponse.name || "Người dùng mới",
      loggedIn: true,
      registeredAt: new Date().toISOString(),
      role: authResponse.role,
      refreshToken: authResponse.refresh_token,
      backendToken: authResponse.access_token,
      loginMethod: "email",
    };

    localStorage.setItem("user", JSON.stringify(userData));

    toast({
      title: "Đăng ký thành công!",
      description: `Chào mừng ${userData.name}`,
    });

    navigate("/", { replace: true });
  } catch (error: any) {
    console.error("Lỗi đăng ký:", error.code || error.message);
    setRegisterError("Đăng ký thất bại, vui lòng thử lại.");

    toast({
      title: "Đăng ký thất bại",
      description: error.message || "Có lỗi xảy ra, vui lòng thử lại.",
      variant: "destructive",
    });
  } finally {
    setIsLoading(false);
  }
};


  const handleGoogleLogin = async () => {
  try {
    setIsLoading(true);

    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    const idToken = await user.getIdToken();

    const response = await fetch(`${API_BASE_URL}/api/v1/auth/firebase`, {
  method: "POST",
  headers: {
    "Content-Type": "text/plain",
  },
  body: idToken, 
});


    if (!response.ok) {
      throw new Error(`Lỗi server: ${response.status}`);
    }

    const data = await response.json();

    localStorage.setItem("user", JSON.stringify({
      email: user.email,
      name: user.displayName || data.name || "Người dùng mới",
      photoURL: user.photoURL,
      backendToken: data.access_token,
      loggedIn: true,
      loginMethod: "google",
      loginTime: new Date().toISOString(),
      role: data.role,
      refreshToken: data.refresh_token
    }));

    toast({
      title: "Đăng nhập Google thành công!",
      description: `Chào mừng ${user.displayName || "bạn"}`,
    });

    navigate("/", { replace: true });
  } catch (error: any) {
    console.error("Google login error:", error);
    toast({
      title: "Đăng nhập thất bại",
      description: error.message || "Có lỗi xảy ra khi đăng nhập Google",
      variant: "destructive",
    });
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold text-primary">
            <Zap className="h-8 w-8" />
            EV Market
          </Link>
        </div>

        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Đăng nhập</TabsTrigger>
            <TabsTrigger value="register">Đăng ký</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Đăng nhập</CardTitle>
                <CardDescription>
                  Đăng nhập để truy cập tài khoản của bạn
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loginError && (
                  <Alert variant="destructive" className="mb-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{loginError}</AlertDescription>
                  </Alert>
                )}
                
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="test@example.com"
                      {...loginForm.register("email")}
                    />
                    {loginForm.formState.errors.email && (
                      <p className="text-sm text-destructive mt-1">
                        {loginForm.formState.errors.email.message}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">
                      Demo: test@example.com / 123456
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="password">Mật khẩu</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      {...loginForm.register("password")}
                    />
                    {loginForm.formState.errors.password && (
                      <p className="text-sm text-destructive mt-1">
                        {loginForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? "Đang đăng nhập..." : "Đăng nhập"}
                  </Button>
                  <div className="text-center text-sm">
                    <a href="#" className="text-primary hover:underline">
                      Quên mật khẩu?
                    </a>
                  </div>

                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <Separator />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">
                        Hoặc
                      </span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleGoogleLogin}
                    disabled={isLoading}
                  >
                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Đăng nhập với Google
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card>
              <CardHeader>
                <CardTitle>Đăng ký</CardTitle>
                <CardDescription>
                  Tạo tài khoản mới để bắt đầu mua bán
                </CardDescription>
              </CardHeader>
              <CardContent>
                {registerError && (
                  <Alert variant="destructive" className="mb-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{registerError}</AlertDescription>
                  </Alert>
                )}
                
                <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
                  {/* <div>
                    <Label htmlFor="name">Họ và tên</Label>
                    <Input
                      id="name"
                      placeholder="Nguyễn Văn A"
                      {...registerForm.register("name")}
                    />
                    {registerForm.formState.errors.name && (
                      <p className="text-sm text-destructive mt-1">
                        {registerForm.formState.errors.name.message}
                      </p>
                    )}
                  </div> */}
                  <div>
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="email@example.com"
                      {...registerForm.register("email")}
                    />
                    {registerForm.formState.errors.email && (
                      <p className="text-sm text-destructive mt-1">
                        {registerForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  {/* <div>
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="0912345678"
                      {...registerForm.register("phone")}
                    />
                    {registerForm.formState.errors.phone && (
                      <p className="text-sm text-destructive mt-1">
                        {registerForm.formState.errors.phone.message}
                      </p>
                    )}
                  </div> */}
                  <div>
                    <Label htmlFor="register-password">Mật khẩu</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="••••••••"
                      {...registerForm.register("password")}
                    />
                    {registerForm.formState.errors.password && (
                      <p className="text-sm text-destructive mt-1">
                        {registerForm.formState.errors.password.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="confirm-password">Xác nhận mật khẩu</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="••••••••"
                      {...registerForm.register("confirmPassword")}
                    />
                    {registerForm.formState.errors.confirmPassword && (
                      <p className="text-sm text-destructive mt-1">
                        {registerForm.formState.errors.confirmPassword.message}
                      </p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? "Đang đăng ký..." : "Đăng ký"}
                  </Button>

                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <Separator />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">
                        Hoặc
                      </span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleGoogleLogin}
                    disabled={isLoading}
                  >
                    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Đăng ký với Google
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Auth;
