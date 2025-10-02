import { Search, FileText, MessageSquare, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    icon: Search,
    title: "Tìm kiếm xe",
    description: "Sử dụng bộ lọc thông minh để tìm xe phù hợp với nhu cầu và ngân sách của bạn",
    step: "01",
  },
  {
    icon: FileText,
    title: "Xem chi tiết",
    description: "Kiểm tra thông tin chi tiết, hình ảnh, đánh giá và lịch sử bảo dưỡng của xe",
    step: "02",
  },
  {
    icon: MessageSquare,
    title: "Liên hệ người bán",
    description: "Nhắn tin hoặc gọi điện trực tiếp với người bán để hẹn xem xe",
    step: "03",
  },
  {
    icon: CheckCircle,
    title: "Giao dịch an toàn",
    description: "Kiểm tra xe trực tiếp, thương lượng giá và hoàn tất thủ tục mua bán",
    step: "04",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-2">Cách thức hoạt động</h2>
          <p className="text-muted-foreground">
            Quy trình đơn giản, nhanh chóng và an toàn
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="relative overflow-hidden">
                <CardContent className="p-6">
                  <div className="absolute -right-4 -top-4 text-8xl font-bold text-primary/5">
                    {step.step}
                  </div>
                  <div className="relative">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
