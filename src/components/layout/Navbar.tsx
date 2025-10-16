import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Menu, User, Heart, Plus, Bell, Search, Moon, Sun, LogOut } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

export const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  // const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // useEffect(() => {
  //   console.log("haha")
  //   const userData = localStorage.getItem('user');
  //   if (userData) {
  //     try {
  //       const parsed = JSON.parse(userData);
  //       if (parsed.loggedIn) {
  //         setUser({ name: parsed.name, email: parsed.email });
  //       }
  //     } catch (error) {
  //       console.error('Error parsing user data:', error);
  //     }
  //   }
  // }, []);

  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

useEffect(() => {
  const loadUser = () => {
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        if (parsed.loggedIn) {
          setUser({ name: parsed.name, email: parsed.email });
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    } else {
      setUser(null);
    }
  };

  loadUser();

  window.addEventListener("storage", loadUser);
  window.addEventListener("userChanged", loadUser);

  return () => {
    window.removeEventListener("storage", loadUser);
    window.removeEventListener("userChanged", loadUser);
  };
}, []);



  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    toast.success("Đăng xuất thành công", {
      description: "Hẹn gặp lại bạn!"
    });
    navigate('/auth');
  };
  
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <Zap className="h-6 w-6 text-primary" />
          <span>EV Market</span>
        </Link>

        {/* Desktop Search */}
        <div className="hidden flex-1 max-w-md mx-8 lg:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Tìm xe điện, pin..."
              className="pl-9"
            />
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <Link to="/browse" className="text-sm font-medium hover:text-primary">
            Tìm kiếm
          </Link>
          <Link to="/create-listing" className="text-sm font-medium hover:text-primary">
            Đăng tin
          </Link>
          <Link to="/about" className="text-sm font-medium hover:text-primary">
            Về chúng tôi
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          
          <Button variant="ghost" size="icon" asChild>
            <Link to="/profile">
              <Heart className="h-5 w-5" />
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <div className="p-2">
                <p className="font-semibold mb-2">Thông báo</p>
                <div className="space-y-2">
                  <div className="rounded-lg bg-muted p-3 text-sm">
                    <p className="font-medium">Có người quan tâm xe của bạn</p>
                    <p className="text-xs text-muted-foreground">5 phút trước</p>
                  </div>
                  <div className="rounded-lg p-3 text-sm">
                    <p className="font-medium">Tin đăng của bạn đã được duyệt</p>
                    <p className="text-xs text-muted-foreground">2 giờ trước</p>
                  </div>
                  <div className="rounded-lg p-3 text-sm">
                    <p className="font-medium">Có xe mới phù hợp với bạn</p>
                    <p className="text-xs text-muted-foreground">1 ngày trước</p>
                  </div>
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {user && (
                <>
                  <div className="px-2 py-2 text-sm">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem asChild>
                <Link to="/profile">Tài khoản</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/profile">Tin đăng của tôi</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/transactions">Giao dịch</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/profile">Yêu thích</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {user ? (
                <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Đăng xuất
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem asChild>
                  <Link to="/auth">Đăng nhập</Link>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link to="/create-listing">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Đăng tin
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 md:hidden">
          <Link to="/create-listing">
            <Button size="icon">
              <Plus className="h-5 w-5" />
            </Button>
          </Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {user && (
                <>
                  <div className="px-2 py-2 text-sm">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem asChild>
                <Link to="/browse">Tìm kiếm</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/create-listing">Đăng tin</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/profile">Tài khoản</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/transactions">Giao dịch</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/profile">Yêu thích</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              {user ? (
                <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Đăng xuất
                </DropdownMenuItem>
              ) : (
                <DropdownMenuItem asChild>
                  <Link to="/auth">Đăng nhập</Link>
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};
