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
import { Upload, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CreateListing = () => {
  const { toast } = useToast();
  const [images, setImages] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Đăng tin thành công!",
      description: "Tin đăng của bạn đang được xem xét.",
    });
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
          <h1 className="text-3xl font-bold">Đăng Tin Bán Xe/Pin</h1>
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
                <Label htmlFor="category">Loại sản phẩm *</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn loại sản phẩm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="car">Xe ô tô điện</SelectItem>
                    <SelectItem value="battery">Pin/Ắc quy</SelectItem>
                    <SelectItem value="truck">Xe tải điện</SelectItem>
                    <SelectItem value="bike">Xe máy điện</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="title">Tiêu đề *</Label>
                <Input
                  id="title"
                  placeholder="VD: VinFast VF8 Plus 2023"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="brand">Hãng *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn hãng" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vinfast">VinFast</SelectItem>
                      <SelectItem value="tesla">Tesla</SelectItem>
                      <SelectItem value="byd">BYD</SelectItem>
                      <SelectItem value="hyundai">Hyundai</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="year">Năm sản xuất *</Label>
                  <Input id="year" type="number" placeholder="2023" required />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="price">Giá (VNĐ) *</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="850000000"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="condition">Tình trạng *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn tình trạng" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">Mới</SelectItem>
                      <SelectItem value="like-new">Như mới</SelectItem>
                      <SelectItem value="good">Tốt</SelectItem>
                      <SelectItem value="fair">Khá</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Details */}
          <Card>
            <CardHeader>
              <CardTitle>Chi tiết xe/pin</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="km">Số km đã đi</Label>
                  <Input id="km" type="number" placeholder="12000" />
                </div>

                <div>
                  <Label htmlFor="battery">Dung lượng pin (%) *</Label>
                  <Input
                    id="battery"
                    type="number"
                    min="0"
                    max="100"
                    placeholder="87"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="color">Màu sắc</Label>
                  <Input id="color" placeholder="Xanh ngọc" />
                </div>

                <div>
                  <Label htmlFor="seats">Số chỗ ngồi</Label>
                  <Input id="seats" type="number" placeholder="5" />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Mô tả chi tiết *</Label>
                <Textarea
                  id="description"
                  rows={6}
                  placeholder="Mô tả chi tiết về tình trạng xe, lịch sử bảo dưỡng, các tính năng nổi bật..."
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Images */}
          <Card>
            <CardHeader>
              <CardTitle>Hình ảnh *</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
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

          {/* Location */}
          <Card>
            <CardHeader>
              <CardTitle>Địa điểm</CardTitle>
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
                      <SelectItem value="hcm">TP.HCM</SelectItem>
                      <SelectItem value="danang">Đà Nẵng</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="district">Quận/Huyện</Label>
                  <Input id="district" placeholder="VD: Cầu Giấy" />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Địa chỉ chi tiết</Label>
                <Input id="address" placeholder="Số nhà, tên đường..." />
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex gap-4">
            <Button type="submit" size="lg" className="flex-1">
              Đăng tin
            </Button>
            <Button type="button" size="lg" variant="outline">
              Xem trước
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateListing;
