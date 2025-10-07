import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Upload, X, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";

const CreateVehicleListing = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Đăng tin thành công!",
      description: "Tin đăng xe điện của bạn đang được xem xét.",
    });
    setTimeout(() => navigate("/profile"), 1500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-8">
          <Link to="/create-listing" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" />
            Quay lại
          </Link>
          <h1 className="text-3xl font-bold">Đăng Tin Bán Xe Điện</h1>
          <p className="text-muted-foreground">
            Điền đầy đủ thông tin để thu hút người mua tiềm năng
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Thông tin cơ bản</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="vehicle-type">Loại xe *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn loại xe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="car">Ô tô điện</SelectItem>
                    <SelectItem value="suv">SUV điện</SelectItem>
                    <SelectItem value="truck">Xe tải điện</SelectItem>
                    <SelectItem value="van">Xe Van điện</SelectItem>
                    <SelectItem value="motorcycle">Xe máy điện</SelectItem>
                    <SelectItem value="scooter">Xe scooter điện</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="title">Tiêu đề tin đăng *</Label>
                <Input
                  id="title"
                  placeholder="VD: VinFast VF8 Plus 2023 - Còn mới, giá tốt"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="brand">Hãng xe *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn hãng" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vinfast">VinFast</SelectItem>
                      <SelectItem value="tesla">Tesla</SelectItem>
                      <SelectItem value="byd">BYD</SelectItem>
                      <SelectItem value="hyundai">Hyundai</SelectItem>
                      <SelectItem value="kia">Kia</SelectItem>
                      <SelectItem value="bmw">BMW</SelectItem>
                      <SelectItem value="mercedes">Mercedes-Benz</SelectItem>
                      <SelectItem value="audi">Audi</SelectItem>
                      <SelectItem value="nissan">Nissan</SelectItem>
                      <SelectItem value="polestar">Polestar</SelectItem>
                      <SelectItem value="other">Khác</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="model">Mẫu xe *</Label>
                  <Input id="model" placeholder="VD: VF8 Plus" required />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="year">Năm sản xuất *</Label>
                  <Input id="year" type="number" min="2010" max="2025" placeholder="2023" required />
                </div>

                <div>
                  <Label htmlFor="price">Giá bán (VNĐ) *</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="850000000"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="condition">Tình trạng xe *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn tình trạng" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Mới (chưa sử dụng)</SelectItem>
                    <SelectItem value="like-new">Như mới (dưới 1 năm)</SelectItem>
                    <SelectItem value="good">Tốt (1-3 năm)</SelectItem>
                    <SelectItem value="fair">Khá (3-5 năm)</SelectItem>
                    <SelectItem value="old">Cũ (trên 5 năm)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Specifications */}
          <Card>
            <CardHeader>
              <CardTitle>Thông số kỹ thuật</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="mileage">Số km đã đi *</Label>
                  <Input id="mileage" type="number" placeholder="12000" required />
                </div>

                <div>
                  <Label htmlFor="battery-capacity">Dung lượng pin (kWh) *</Label>
                  <Input
                    id="battery-capacity"
                    type="number"
                    step="0.1"
                    placeholder="87.7"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="battery-health">Sức khỏe pin (%) *</Label>
                  <Input
                    id="battery-health"
                    type="number"
                    min="0"
                    max="100"
                    placeholder="95"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="range">Quãng đường di chuyển (km) *</Label>
                  <Input
                    id="range"
                    type="number"
                    placeholder="450"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="motor-power">Công suất động cơ (kW)</Label>
                  <Input id="motor-power" type="number" placeholder="150" />
                </div>

                <div>
                  <Label htmlFor="charging-time">Thời gian sạc đầy (giờ)</Label>
                  <Input id="charging-time" type="number" step="0.5" placeholder="8" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <Label htmlFor="color">Màu sắc *</Label>
                  <Input id="color" placeholder="Xanh ngọc" required />
                </div>

                <div>
                  <Label htmlFor="seats">Số chỗ ngồi *</Label>
                  <Input id="seats" type="number" min="2" max="9" placeholder="5" required />
                </div>

                <div>
                  <Label htmlFor="doors">Số cửa</Label>
                  <Input id="doors" type="number" min="2" max="5" placeholder="4" />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="transmission">Hộp số</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn loại hộp số" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="automatic">Tự động</SelectItem>
                      <SelectItem value="manual">Số sàn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="drivetrain">Hệ dẫn động</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn hệ dẫn động" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fwd">Cầu trước (FWD)</SelectItem>
                      <SelectItem value="rwd">Cầu sau (RWD)</SelectItem>
                      <SelectItem value="awd">Cả hai cầu (AWD)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Features & Condition */}
          <Card>
            <CardHeader>
              <CardTitle>Tính năng & Trang bị</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label>Tính năng nổi bật</Label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="autopilot" />
                    <label htmlFor="autopilot" className="text-sm cursor-pointer">
                      Lái tự động (Autopilot)
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="camera360" />
                    <label htmlFor="camera360" className="text-sm cursor-pointer">
                      Camera 360°
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="sunroof" />
                    <label htmlFor="sunroof" className="text-sm cursor-pointer">
                      Cửa sổ trời
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="leather-seats" />
                    <label htmlFor="leather-seats" className="text-sm cursor-pointer">
                      Ghế da cao cấp
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="heated-seats" />
                    <label htmlFor="heated-seats" className="text-sm cursor-pointer">
                      Ghế sưởi ấm
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="parking-sensors" />
                    <label htmlFor="parking-sensors" className="text-sm cursor-pointer">
                      Cảm biến đỗ xe
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="cruise-control" />
                    <label htmlFor="cruise-control" className="text-sm cursor-pointer">
                      Cruise Control
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="wireless-charging" />
                    <label htmlFor="wireless-charging" className="text-sm cursor-pointer">
                      Sạc không dây
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="warranty">Bảo hành</Label>
                <Input id="warranty" placeholder="VD: Còn bảo hành 2 năm, đến tháng 12/2025" />
              </div>

              <div>
                <Label htmlFor="service-history">Lịch sử bảo dưỡng</Label>
                <Textarea
                  id="service-history"
                  rows={3}
                  placeholder="Mô tả lịch sử bảo dưỡng định kỳ của xe..."
                />
              </div>

              <div>
                <Label htmlFor="description">Mô tả chi tiết *</Label>
                <Textarea
                  id="description"
                  rows={8}
                  placeholder="Mô tả chi tiết về: &#10;- Tình trạng tổng thể của xe&#10;- Lịch sử sử dụng&#10;- Các tính năng nổi bật&#10;- Lý do bán&#10;- Các phụ kiện đi kèm&#10;- Giấy tờ xe..."
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Images */}
          <Card>
            <CardHeader>
              <CardTitle>Hình ảnh xe *</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Tải lên ít nhất 5 ảnh rõ nét về: ngoại thất, nội thất, động cơ, bánh xe, biển số (có thể che)
                </p>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {images.map((img, idx) => (
                    <div key={idx} className="relative">
                      <img
                        src={img}
                        alt={`Upload ${idx + 1}`}
                        className="h-32 w-full rounded object-cover"
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        className="absolute -right-2 -top-2 h-6 w-6"
                        onClick={() => removeImage(idx)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <Label
                  htmlFor="images"
                  className="flex h-32 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed hover:bg-muted/50"
                >
                  <div className="text-center">
                    <Upload className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Nhấn để tải ảnh lên (tối đa 15 ảnh)
                    </p>
                  </div>
                  <Input
                    id="images"
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </Label>
              </div>
            </CardContent>
          </Card>

          {/* Location & Contact */}
          <Card>
            <CardHeader>
              <CardTitle>Địa điểm & Liên hệ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="city">Tỉnh/Thành phố *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn tỉnh/thành" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hanoi">Hà Nội</SelectItem>
                      <SelectItem value="hcm">TP. Hồ Chí Minh</SelectItem>
                      <SelectItem value="danang">Đà Nẵng</SelectItem>
                      <SelectItem value="haiphong">Hải Phòng</SelectItem>
                      <SelectItem value="cantho">Cần Thơ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="district">Quận/Huyện *</Label>
                  <Input id="district" placeholder="VD: Cầu Giấy" required />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Địa chỉ chi tiết</Label>
                <Input id="address" placeholder="Số nhà, tên đường..." />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-name">Tên người liên hệ *</Label>
                  <Input id="contact-name" placeholder="Nguyễn Văn A" required />
                </div>

                <div>
                  <Label htmlFor="phone">Số điện thoại *</Label>
                  <Input id="phone" type="tel" placeholder="0912345678" required />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex gap-4">
            <Button type="submit" size="lg" className="flex-1">
              Đăng tin ngay
            </Button>
            <Button type="button" size="lg" variant="outline" onClick={() => navigate("/profile")}>
              Lưu nháp
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateVehicleListing;
