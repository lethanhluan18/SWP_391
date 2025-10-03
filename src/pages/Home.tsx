import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Shield, Zap, TrendingUp } from "lucide-react";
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
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-glow to-secondary py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold text-white md:text-6xl">
              Mua & Bán Xe Điện, Pin Đã Qua Sử Dụng
            </h1>
            <p className="mb-8 text-lg text-white/90 md:text-xl">
              Nền tảng giao dịch xe điện và pin uy tín, an toàn với công nghệ AI định giá
            </p>
            
            {/* Search Bar */}
            <div className="mx-auto max-w-2xl">
              <div className="flex gap-2 rounded-full bg-white p-2 shadow-2xl">
                <Input
                  placeholder="Tìm kiếm xe điện, pin..."
                  className="border-0 focus-visible:ring-0"
                />
                <Button size="lg" className="rounded-full px-8">
                  <Search className="mr-2 h-5 w-5" />
                  Tìm kiếm
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"></div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">AI Định Giá</h3>
              <p className="text-muted-foreground">
                Công nghệ AI giúp định giá chính xác dựa trên thị trường
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                <Shield className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Bảo Mật & An Toàn</h3>
              <p className="text-muted-foreground">
                Thanh toán trực tuyến an toàn, hợp đồng số minh bạch
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Thị Trường Sôi Động</h3>
              <p className="text-muted-foreground">
                Hàng nghìn giao dịch thành công mỗi tháng
              </p>
            </div>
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
      <section className="bg-gradient-to-r from-primary to-secondary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Sẵn sàng bán xe hoặc pin của bạn?
          </h2>
          <p className="mb-8 text-lg text-white/90">
            Đăng tin miễn phí và tiếp cận hàng nghìn người mua tiềm năng
          </p>
          <Link to="/create-listing">
            <Button size="lg" variant="secondary" className="text-lg">
              Đăng Tin Ngay
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
