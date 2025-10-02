import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Nguyễn Minh Tuấn",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    role: "Chủ xe VinFast VF8",
    rating: 5,
    comment: "Nền tảng rất tốt, tôi đã bán được xe chỉ sau 3 ngày đăng tin. Giao diện dễ sử dụng và hỗ trợ nhiệt tình!",
  },
  {
    id: 2,
    name: "Trần Thị Hương",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    role: "Người mua Tesla Model 3",
    rating: 5,
    comment: "Mua được chiếc xe ưng ý với giá hợp lý. Hệ thống lọc tìm kiếm rất chi tiết, giúp tôi tìm đúng xe cần.",
  },
  {
    id: 3,
    name: "Lê Văn Phong",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
    role: "Chủ xe BYD Atto 3",
    rating: 5,
    comment: "Đăng tin dễ dàng, có nhiều người xem và liên hệ. Bán xe nhanh hơn mong đợi. Chắc chắn sẽ dùng lại!",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold mb-2">Khách hàng nói gì về chúng tôi</h2>
          <p className="text-muted-foreground">
            Hàng nghìn người dùng hài lòng đã giao dịch thành công
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="relative">
              <CardContent className="p-6">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/20" />
                <div className="mb-4 flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <div className="mb-3 flex gap-0.5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  "{testimonial.comment}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
