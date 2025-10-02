import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Battery, MapPin, Calendar, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

const mockListings = [
  {
    id: 1,
    title: "VinFast VF8 Plus 2023",
    price: "850,000,000",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&auto=format&fit=crop",
    battery: 87,
    km: "12,000",
    year: 2023,
    location: "Hà Nội",
    condition: "Như mới",
    brand: "VinFast",
  },
  {
    id: 2,
    title: "Tesla Model 3 Long Range",
    price: "1,200,000,000",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop",
    battery: 92,
    km: "8,500",
    year: 2022,
    location: "TP.HCM",
    condition: "Xuất sắc",
    brand: "Tesla",
  },
  // Add more mock data...
];

const Browse = () => {
  const [priceRange, setPriceRange] = useState([0, 2000000000]);
  const [batteryRange, setBatteryRange] = useState([0, 100]);
  const [showFilters, setShowFilters] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-4 text-3xl font-bold">Tìm Kiếm & Mua Xe Điện, Pin</h1>
          
          {/* Search Bar */}
          <div className="flex gap-2">
            <Input
              placeholder="Tìm theo tên, hãng, đời xe..."
              className="flex-1"
            />
            <Button>
              <Search className="mr-2 h-4 w-4" />
              Tìm kiếm
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              Bộ lọc
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Filters Sidebar */}
          {showFilters && (
            <div className="lg:col-span-1">
              <Card>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="mb-3 font-semibold">Hãng xe</h3>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn hãng" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tất cả</SelectItem>
                        <SelectItem value="vinfast">VinFast</SelectItem>
                        <SelectItem value="tesla">Tesla</SelectItem>
                        <SelectItem value="byd">BYD</SelectItem>
                        <SelectItem value="hyundai">Hyundai</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold">Tình trạng</h3>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn tình trạng" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tất cả</SelectItem>
                        <SelectItem value="new">Mới</SelectItem>
                        <SelectItem value="like-new">Như mới</SelectItem>
                        <SelectItem value="good">Tốt</SelectItem>
                        <SelectItem value="fair">Khá</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold">
                      Giá: {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()} ₫
                    </h3>
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={2000000000}
                      step={50000000}
                      className="mb-2"
                    />
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold">
                      Dung lượng pin: {batteryRange[0]}% - {batteryRange[1]}%
                    </h3>
                    <Slider
                      value={batteryRange}
                      onValueChange={setBatteryRange}
                      max={100}
                      step={5}
                      className="mb-2"
                    />
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold">Năm sản xuất</h3>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn năm" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tất cả</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2022">2022</SelectItem>
                        <SelectItem value="2021">2021</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <h3 className="mb-3 font-semibold">Địa điểm</h3>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Chọn tỉnh/thành" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Tất cả</SelectItem>
                        <SelectItem value="hanoi">Hà Nội</SelectItem>
                        <SelectItem value="hcm">TP.HCM</SelectItem>
                        <SelectItem value="danang">Đà Nẵng</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full" variant="outline">
                    Xóa bộ lọc
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Listings Grid */}
          <div className={showFilters ? "lg:col-span-3" : "lg:col-span-4"}>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-muted-foreground">
                Tìm thấy <span className="font-semibold text-foreground">1,234</span> kết quả
              </p>
              <Select defaultValue="newest">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Mới nhất</SelectItem>
                  <SelectItem value="price-low">Giá thấp đến cao</SelectItem>
                  <SelectItem value="price-high">Giá cao đến thấp</SelectItem>
                  <SelectItem value="battery">Dung lượng pin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {mockListings.map((listing) => (
                <Link key={listing.id} to={`/listing/${listing.id}`}>
                  <Card className="group overflow-hidden transition-all hover:shadow-lg">
                    <div className="relative overflow-hidden">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <Badge className="absolute right-2 top-2 bg-secondary">
                        {listing.condition}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="mb-2 font-semibold line-clamp-1">
                        {listing.title}
                      </h3>
                      <p className="mb-3 text-2xl font-bold text-primary">
                        {listing.price} ₫
                      </p>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Battery className="h-4 w-4" />
                          <span>Pin: {listing.battery}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{listing.km} km</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{listing.year}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Browse;
