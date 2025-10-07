import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import StripeCheckout from "@/components/payment/StripeCheckout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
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
  Star,
  MessageSquare,
  Eye,
  Clock,
  CreditCard,
} from "lucide-react";

const ListingDetail = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [currentImage, setCurrentImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);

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
    views: 1234,
    posted: "2 ngày trước",
  };

  const reviews = [
    {
      id: 1,
      author: "Trần Văn B",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
      rating: 5,
      date: "1 tuần trước",
      comment: "Xe rất đẹp, người bán nhiệt tình. Giao dịch nhanh chóng!",
    },
    {
      id: 2,
      author: "Lê Thị C",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chloe",
      rating: 5,
      date: "2 tuần trước",
      comment: "Pin còn tốt, xe chạy êm. Đáng đồng tiền!",
    },
  ];

  const similarListings = [
    {
      id: 2,
      title: "VinFast VF8 Eco 2023",
      price: "750,000,000",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400",
      battery: 85,
    },
    {
      id: 3,
      title: "VinFast VF9 2023",
      price: "1,100,000,000",
      image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=400",
      battery: 90,
    },
  ];

  const handleContact = () => {
    toast({
      title: "Tin nhắn đã gửi!",
      description: "Người bán sẽ liên hệ với bạn sớm.",
    });
    setContactDialogOpen(false);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: listing.title,
        text: `Xem xe ${listing.title} - ${listing.price} ₫`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Đã sao chép liên kết!",
        description: "Liên kết đã được sao chép vào clipboard.",
      });
    }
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
                      onClick={() => {
                        setIsFavorite(!isFavorite);
                        toast({
                          title: isFavorite ? "Đã xóa khỏi yêu thích" : "Đã thêm vào yêu thích",
                        });
                      }}
                    >
                      <Heart
                        className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`}
                      />
                    </Button>
                    <Button size="icon" variant="secondary" onClick={handleShare}>
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur">
                      <Eye className="mr-1 h-3 w-3" />
                      {listing.views} lượt xem
                    </Badge>
                    <Badge variant="secondary" className="bg-black/50 text-white backdrop-blur">
                      <Clock className="mr-1 h-3 w-3" />
                      {listing.posted}
                    </Badge>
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

            {/* Reviews Section */}
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Đánh giá từ người mua</h2>
                  <Dialog open={reviewDialogOpen} onOpenChange={setReviewDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline">Viết đánh giá</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Viết đánh giá</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Đánh giá</Label>
                          <div className="flex gap-1 mt-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className="h-6 w-6 cursor-pointer fill-primary text-primary"
                              />
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label>Nhận xét</Label>
                          <Textarea placeholder="Chia sẻ trải nghiệm của bạn..." rows={4} />
                        </div>
                        <Button className="w-full" onClick={() => {
                          toast({ title: "Đã gửi đánh giá!" });
                          setReviewDialogOpen(false);
                        }}>
                          Gửi đánh giá
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="mb-6 flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold">{listing.seller.rating}</div>
                    <div className="flex gap-0.5 justify-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {reviews.length} đánh giá
                    </p>
                  </div>
                  <Separator orientation="vertical" className="h-20" />
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <span className="w-3 text-sm">{star}</span>
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <Progress value={star === 5 ? 100 : 0} className="flex-1" />
                        <span className="w-8 text-sm text-muted-foreground">
                          {star === 5 ? reviews.length : 0}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-0">
                      <div className="flex items-start gap-3">
                        <Avatar>
                          <AvatarImage src={review.avatar} />
                          <AvatarFallback>{review.author[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-semibold">{review.author}</p>
                            <p className="text-sm text-muted-foreground">{review.date}</p>
                          </div>
                          <div className="flex gap-0.5 mb-2">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Q&A Section */}
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold">Hỏi đáp</h2>
                <div className="space-y-4 mb-4">
                  <div className="border-b pb-4">
                    <div className="flex items-start gap-2 mb-2">
                      <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
                      <div className="flex-1">
                        <p className="font-semibold mb-1">Xe có bảo hành không?</p>
                        <p className="text-sm text-muted-foreground mb-2">
                          Có, xe còn bảo hành chính hãng 2 năm.
                        </p>
                        <p className="text-xs text-muted-foreground">3 ngày trước</p>
                      </div>
                    </div>
                  </div>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Đặt câu hỏi
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Đặt câu hỏi cho người bán</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <Textarea placeholder="Câu hỏi của bạn..." rows={4} />
                      <Button className="w-full" onClick={() => {
                        toast({ title: "Đã gửi câu hỏi!" });
                      }}>
                        Gửi câu hỏi
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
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
                  <Button className="w-full" size="lg" asChild>
                    <a href="tel:0912345678">
                      <Phone className="mr-2 h-4 w-4" />
                      Gọi ngay: 0912345678
                    </a>
                  </Button>
                  <Dialog open={contactDialogOpen} onOpenChange={setContactDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full" size="lg" variant="outline">
                        <Mail className="mr-2 h-4 w-4" />
                        Gửi tin nhắn
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Gửi tin nhắn cho người bán</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label>Họ tên</Label>
                          <Input placeholder="Nguyễn Văn A" />
                        </div>
                        <div>
                          <Label>Số điện thoại</Label>
                          <Input type="tel" placeholder="0912345678" />
                        </div>
                        <div>
                          <Label>Tin nhắn</Label>
                          <Textarea 
                            placeholder="Tôi quan tâm đến xe của bạn..."
                            rows={4}
                          />
                        </div>
                        <Button className="w-full" onClick={handleContact}>
                          Gửi tin nhắn
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button 
                    className="w-full" 
                    size="lg" 
                    variant="default"
                    onClick={() => setPaymentDialogOpen(true)}
                  >
                    <CreditCard className="mr-2 h-4 w-4" />
                    Thanh toán ngay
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
                <Button variant="ghost" className="mt-3 w-full" size="sm" onClick={() => {
                  toast({ title: "Cảm ơn bạn đã báo cáo", description: "Chúng tôi sẽ xem xét báo cáo của bạn." });
                }}>
                  <Flag className="mr-2 h-4 w-4" />
                  Báo cáo tin đăng
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Similar Listings */}
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Xe tương tự</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {similarListings.map((item) => (
              <Link key={item.id} to={`/listing/${item.id}`}>
                <Card className="group overflow-hidden transition-all hover:shadow-lg">
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="mb-2 font-semibold line-clamp-1">{item.title}</h3>
                    <p className="mb-2 text-xl font-bold text-primary">
                      {item.price} ₫
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Battery className="h-4 w-4" />
                      <span>Pin: {item.battery}%</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Stripe Checkout Modal */}
      <StripeCheckout
        open={paymentDialogOpen}
        onOpenChange={setPaymentDialogOpen}
        amount={listing.price}
        itemTitle={listing.title}
        itemImage={listing.images[0]}
        sellerName={listing.seller.name}
        onSuccess={() => {
          toast({
            title: "Thanh toán thành công!",
            description: "Giao dịch của bạn đã được xử lý thành công.",
          });
        }}
      />
    </div>
  );
};

export default ListingDetail;
