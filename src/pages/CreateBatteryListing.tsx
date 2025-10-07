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

const CreateBatteryListing = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Đăng tin thành công!",
      description: "Tin đăng pin/ắc quy của bạn đang được xem xét.",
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
          <h1 className="text-3xl font-bold">Đăng Tin Bán Pin & Ắc Quy</h1>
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
                <Label htmlFor="battery-type">Loại sản phẩm *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn loại sản phẩm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lithium">Pin Lithium-ion</SelectItem>
                    <SelectItem value="lifepo4">Pin LiFePO4</SelectItem>
                    <SelectItem value="lead-acid">Ắc quy axit-chì</SelectItem>
                    <SelectItem value="battery-pack">Bộ pin (Battery Pack)</SelectItem>
                    <SelectItem value="charger">Bộ sạc pin</SelectItem>
                    <SelectItem value="inverter">Bộ nghịch lưu (Inverter)</SelectItem>
                    <SelectItem value="bms">BMS (Battery Management System)</SelectItem>
                    <SelectItem value="accessories">Phụ kiện khác</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="title">Tiêu đề tin đăng *</Label>
                <Input
                  id="title"
                  placeholder="VD: Pin Lithium 60kWh - Còn mới, bảo hành 2 năm"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="brand">Thương hiệu *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn thương hiệu" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="catl">CATL</SelectItem>
                      <SelectItem value="lg">LG Energy Solution</SelectItem>
                      <SelectItem value="samsung">Samsung SDI</SelectItem>
                      <SelectItem value="panasonic">Panasonic</SelectItem>
                      <SelectItem value="byd">BYD</SelectItem>
                      <SelectItem value="tesla">Tesla</SelectItem>
                      <SelectItem value="vinfast">VinFast</SelectItem>
                      <SelectItem value="gs-yuasa">GS Yuasa</SelectItem>
                      <SelectItem value="varta">Varta</SelectItem>
                      <SelectItem value="other">Khác</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="model">Mẫu/Model</Label>
                  <Input id="model" placeholder="VD: NCM 523" />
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
                    placeholder="120000000"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="condition">Tình trạng *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn tình trạng" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">Mới (chưa sử dụng)</SelectItem>
                    <SelectItem value="like-new">Như mới (dưới 6 tháng)</SelectItem>
                    <SelectItem value="good">Tốt (6 tháng - 2 năm)</SelectItem>
                    <SelectItem value="fair">Khá (2-4 năm)</SelectItem>
                    <SelectItem value="used">Đã qua sử dụng (trên 4 năm)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Technical Specifications */}
          <Card>
            <CardHeader>
              <CardTitle>Thông số kỹ thuật</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="capacity">Dung lượng (kWh hoặc Ah) *</Label>
                  <Input
                    id="capacity"
                    placeholder="VD: 60 kWh hoặc 100 Ah"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="voltage">Điện áp (V) *</Label>
                  <Input
                    id="voltage"
                    type="number"
                    placeholder="48"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="soh">Sức khỏe pin - SOH (%) *</Label>
                  <Input
                    id="soh"
                    type="number"
                    min="0"
                    max="100"
                    placeholder="95"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="cycles">Số chu kỳ sạc đã qua</Label>
                  <Input
                    id="cycles"
                    type="number"
                    placeholder="150"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="max-charge">Dòng sạc tối đa (A)</Label>
                  <Input
                    id="max-charge"
                    type="number"
                    placeholder="100"
                  />
                </div>

                <div>
                  <Label htmlFor="max-discharge">Dòng xả tối đa (A)</Label>
                  <Input
                    id="max-discharge"
                    type="number"
                    placeholder="150"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="weight">Trọng lượng (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    placeholder="45.5"
                  />
                </div>

                <div>
                  <Label htmlFor="dimensions">Kích thước (DxRxC cm)</Label>
                  <Input
                    id="dimensions"
                    placeholder="VD: 60 x 40 x 20"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="chemistry">Công nghệ pin</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn công nghệ" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nmc">NMC (Nickel Manganese Cobalt)</SelectItem>
                    <SelectItem value="nca">NCA (Nickel Cobalt Aluminum)</SelectItem>
                    <SelectItem value="lfp">LFP (Lithium Iron Phosphate)</SelectItem>
                    <SelectItem value="lto">LTO (Lithium Titanate)</SelectItem>
                    <SelectItem value="agm">AGM (Absorbent Glass Mat)</SelectItem>
                    <SelectItem value="gel">Gel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Compatibility & Features */}
          <Card>
            <CardHeader>
              <CardTitle>Tương thích & Tính năng</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="compatible-vehicles">Tương thích với xe</Label>
                <Input
                  id="compatible-vehicles"
                  placeholder="VD: VinFast VF8, VF9, Tesla Model 3..."
                />
              </div>

              <div className="space-y-3">
                <Label>Tính năng bảo vệ</Label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="bms-protection" />
                    <label htmlFor="bms-protection" className="text-sm cursor-pointer">
                      Bảo vệ BMS
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="overcharge" />
                    <label htmlFor="overcharge" className="text-sm cursor-pointer">
                      Chống quá sạc
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="over-discharge" />
                    <label htmlFor="over-discharge" className="text-sm cursor-pointer">
                      Chống quá xả
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="temperature" />
                    <label htmlFor="temperature" className="text-sm cursor-pointer">
                      Bảo vệ nhiệt độ
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="short-circuit" />
                    <label htmlFor="short-circuit" className="text-sm cursor-pointer">
                      Chống ngắn mạch
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="balancing" />
                    <label htmlFor="balancing" className="text-sm cursor-pointer">
                      Cân bằng tế bào
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="warranty">Bảo hành *</Label>
                <Input
                  id="warranty"
                  placeholder="VD: Còn bảo hành 2 năm từ nhà sản xuất"
                  required
                />
              </div>

              <div>
                <Label htmlFor="certifications">Chứng nhận</Label>
                <Input
                  id="certifications"
                  placeholder="VD: CE, UL, UN38.3..."
                />
              </div>

              <div>
                <Label htmlFor="accessories">Phụ kiện đi kèm</Label>
                <Textarea
                  id="accessories"
                  rows={3}
                  placeholder="Liệt kê các phụ kiện đi kèm: bộ sạc, dây cáp, hướng dẫn sử dụng..."
                />
              </div>

              <div>
                <Label htmlFor="description">Mô tả chi tiết *</Label>
                <Textarea
                  id="description"
                  rows={8}
                  placeholder="Mô tả chi tiết về: &#10;- Tình trạng hiện tại của pin&#10;- Lịch sử sử dụng&#10;- Lý do bán&#10;- Điều kiện bảo quản&#10;- Các báo cáo kiểm tra (nếu có)&#10;- Hướng dẫn vận chuyển và lắp đặt..."
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Images */}
          <Card>
            <CardHeader>
              <CardTitle>Hình ảnh sản phẩm *</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Tải lên ít nhất 3 ảnh rõ nét về sản phẩm, nhãn thông số, tem bảo hành, báo cáo kiểm tra (nếu có)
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
                      Nhấn để tải ảnh lên (tối đa 10 ảnh)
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
                  <Input id="district" placeholder="VD: Hoàng Mai" required />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Địa chỉ chi tiết</Label>
                <Input id="address" placeholder="Số nhà, tên đường..." />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-name">Tên người liên hệ *</Label>
                  <Input id="contact-name" placeholder="Nguyễn Văn B" required />
                </div>

                <div>
                  <Label htmlFor="phone">Số điện thoại *</Label>
                  <Input id="phone" type="tel" placeholder="0987654321" required />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="shipping" />
                <label htmlFor="shipping" className="text-sm cursor-pointer">
                  Hỗ trợ giao hàng toàn quốc
                </label>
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

export default CreateBatteryListing;
