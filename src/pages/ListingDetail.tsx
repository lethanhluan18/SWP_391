import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Battery,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Heart,
  Share2,
  Flag,
  Shield,
  CheckCircle2,
} from "lucide-react";

const ListingDetail = () => {
  const { id } = useParams();
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const listing = {
    title: "VinFast VF8 Plus 2023",
    price: "850,000,000",
    images: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&auto=format&fit=crop",
    ],
    battery: 87,
    km: "12,000",
    year: 2023,
    location: "Hà Nội",
    condition: "Như mới",
    brand: "VinFast",
    description: `
      Xe VinFast VF8 Plus 2023 màu xanh ngọc, tình trạng như mới, đi được 12,000km.
      
      Thông tin chi tiết:
      - Bảo hành chính hãng còn 2 năm
      - Bảo dưỡng định kỳ đầy đủ
      - Không tai nạn, ngập nước
      - Pin có dung lượng 87%, hoạt động tốt
      - Sổ hồng chính chủ
      
      Xe được trang bị đầy đủ các tính năng cao cấp:
      - Hệ thống lái tự động cấp 2
      - Màn hình giải trí 15.6 inch
      - Hệ thống âm thanh 13 loa
      - Ghế da cao cấp, chỉnh điện
      - Cửa sổ trời toàn cảnh
    `,
    seller: {
      name: "Nguyễn Văn A",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
      verified: true,
      joinDate: "Tháng 3, 2023",
      totalListings: 5,
      rating: 4.8,
    },
    specs: {
      "Hãng xe": "VinFast",
      "Dòng xe": "VF8 Plus",
      "Năm sản xuất": "2023",
      "Số km đã đi": "12,000 km",
      "Dung lượng pin": "87%",
      "Màu sắc": "Xanh ngọc",
      "Số chỗ ngồi": "5 chỗ",
      "Hộp số": "Tự động",
      "Động cơ": "Điện 300kW",
      "Xuất xứ": "Việt Nam",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={listing.images[currentImage]}
                    alt={listing.title}
                    className="h-96 w-full object-cover rounded-t-lg"
                  />
                  <div className="absolute right-4 top-4 flex gap-2">
                    <Button
                      size="icon"
                      variant="secondary"
                      onClick={() => setIsFavorite(!isFavorite)}
                    >
                      <Heart
                        className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                      />
                    </Button>
                    <Button size="icon" variant="secondary">
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {listing.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${listing.title} ${idx + 1}`}
                      className={`h-20 w-32 cursor-pointer rounded object-cover ${
                        currentImage === idx ? "ring-2 ring-primary" : ""
                      }`}
                      onClick={() => setCurrentImage(idx)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold">Mô tả chi tiết</h2>
                <div className="whitespace-pre-line text-muted-foreground">
                  {listing.description}
                </div>
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold">Thông số kỹ thuật</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(listing.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between border-b pb-2">
                      <span className="text-muted-foreground">{key}:</span>
                      <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Price and Seller Info */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card>
              <CardContent className="p-6">
                <Badge className="mb-2">{listing.condition}</Badge>
                <h1 className="mb-2 text-2xl font-bold">{listing.title}</h1>
                <p className="mb-4 text-3xl font-bold text-primary">
                  {listing.price} ₫
                </p>
                
                <Separator className="my-4" />
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Battery className="h-4 w-4 text-muted-foreground" />
                    <span>Dung lượng pin: {listing.battery}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Đã đi: {listing.km} km</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Năm: {listing.year}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Địa điểm: {listing.location}</span>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-2">
                  <Button className="w-full" size="lg">
                    <Phone className="mr-2 h-4 w-4" />
                    Liên hệ người bán
                  </Button>
                  <Button className="w-full" size="lg" variant="outline">
                    <Mail className="mr-2 h-4 w-4" />
                    Gửi tin nhắn
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4 text-lg font-semibold">Thông tin người bán</h3>
                <div className="flex items-start gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={listing.seller.avatar} />
                    <AvatarFallback>NA</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{listing.seller.name}</p>
                      {listing.seller.verified && (
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Tham gia từ {listing.seller.joinDate}
                    </p>
                    <div className="mt-2 flex items-center gap-4 text-sm">
                      <span>{listing.seller.totalListings} tin đăng</span>
                      <span>⭐ {listing.seller.rating}/5.0</span>
                    </div>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <Button variant="outline" className="w-full">
                  Xem trang người bán
                </Button>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Mẹo an toàn</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Gặp mặt trực tiếp để kiểm tra xe</li>
                  <li>• Không thanh toán trước khi nhận xe</li>
                  <li>• Kiểm tra giấy tờ xe kỹ càng</li>
                  <li>• Kiểm tra tình trạng pin và xe</li>
                </ul>
                <Button variant="ghost" className="mt-3 w-full" size="sm">
                  <Flag className="mr-2 h-4 w-4" />
                  Báo cáo tin đăng
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
