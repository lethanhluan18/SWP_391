import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Shield, Zap, TrendingUp, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { FeaturedListings } from "@/components/home/FeaturedListings";
import { CategoryCards } from "@/components/home/CategoryCards";
import { Testimonials } from "@/components/home/Testimonials";
import { Statistics } from "@/components/home/Statistics";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TrustedBrands } from "@/components/home/TrustedBrands";
import { ChatWidget } from "@/components/home/ChatWidget";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] dark:bg-grid-slate-100/[0.04] [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border bg-card px-4 py-2 text-sm shadow-sm">
              <Zap className="mr-2 h-4 w-4 text-primary" />
              <span className="font-medium">Nền tảng xe điện hàng đầu Việt Nam</span>
            </div>
            
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl md:text-7xl">
              Mua Bán{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Xe Điện
                </span>
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-primary/30"
                  viewBox="0 0 200 12"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 6C50 3 150 9 200 6"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                  />
                </svg>
              </span>
              {" "}Dễ Dàng
            </h1>
            
            <p className="mb-10 text-xl text-muted-foreground sm:text-2xl">
              Kết nối người mua và người bán xe điện, pin ắc quy cũ một cách nhanh chóng, an toàn và minh bạch
            </p>
            
            <div className="mx-auto flex max-w-2xl gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Tìm xe điện, pin, phụ kiện..."
                  className="h-14 pl-12 text-base shadow-lg"
                />
              </div>
              <Button size="lg" className="h-14 px-8 shadow-lg shadow-primary/25">
                Tìm kiếm
              </Button>
            </div>
            
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span>10,000+ xe đã bán</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Bảo mật 100%</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Giá tốt nhất</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">Tại sao chọn chúng tôi?</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Nền tảng hiện đại với công nghệ tiên tiến, mang đến trải nghiệm tốt nhất
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-card to-card/50 shadow-xl transition-all hover:shadow-2xl hover:shadow-primary/10">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-primary/20" />
              <div className="relative p-8">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/25">
                  <Zap className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">Định Giá AI</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Công nghệ AI giúp định giá chính xác dựa trên dữ liệu thị trường thời gian thực
                </p>
              </div>
            </Card>
            
            <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-card to-card/50 shadow-xl transition-all hover:shadow-2xl hover:shadow-secondary/10">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-secondary/10 blur-3xl transition-all group-hover:bg-secondary/20" />
              <div className="relative p-8">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary to-secondary/80 shadow-lg shadow-secondary/25">
                  <Shield className="h-8 w-8 text-secondary-foreground" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">An Toàn & Bảo Mật</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Mọi giao dịch được bảo vệ và xác thực kỹ lưỡng với công nghệ mã hóa hiện đại
                </p>
              </div>
            </Card>
            
            <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-card to-card/50 shadow-xl transition-all hover:shadow-2xl hover:shadow-primary/10">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10 blur-3xl transition-all group-hover:bg-primary/20" />
              <div className="relative p-8">
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg shadow-primary/25">
                  <TrendingUp className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="mb-3 text-2xl font-bold">Thị Trường Sôi Động</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Hàng ngàn người dùng đang mua bán mỗi ngày, kết nối nhanh chóng
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Categories */}
      <CategoryCards />

      {/* Statistics */}
      <Statistics />

      {/* How It Works */}
      <HowItWorks />

      {/* Featured Listings */}
      <FeaturedListings />

      {/* Trusted Brands */}
      <TrustedBrands />

      {/* Testimonials */}
      <Testimonials />

      <ChatWidget />

      {/* CTA Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary" />
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,transparent,black)]" />
        
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center text-white">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
              </span>
              <span className="text-sm font-medium">Đăng tin miễn phí</span>
            </div>
            
            <h2 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Bán xe điện nhanh chóng
            </h2>
            <p className="mb-10 text-xl text-white/90 md:text-2xl">
              Đăng tin ngay hôm nay và tiếp cận hàng ngàn khách hàng tiềm năng trên toàn quốc
            </p>
            
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/create-listing">
                <Button size="lg" variant="secondary" className="h-14 px-10 text-base shadow-2xl shadow-black/20">
                  <span className="mr-2">Đăng Tin Ngay</span>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 border-white/30 bg-white/10 px-10 text-base text-white backdrop-blur-sm hover:bg-white/20 hover:text-white">
                Tìm hiểu thêm
              </Button>
            </div>
            
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Miễn phí đăng tin</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Hỗ trợ 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Bán nhanh trong 24h</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
