import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Battery, MapPin, Calendar, Search, SlidersHorizontal, Heart, GitCompare, Eye, Bookmark, Grid3x3, List, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { QuickViewDialog } from "@/components/home/QuickViewDialog";
import { SavedSearchDialog } from "@/components/home/SavedSearchDialog";
import { toast as sonnerToast } from "sonner";

const mockListings = [
  {
    id: 1,
    title: "VinFast VF8 Plus 2023",
    price: "850 triệu",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&auto=format&fit=crop",
    battery: 87,
    mileage: "12,000 km",
    batteryHealth: "87%",
    year: "2023",
    location: "Hà Nội",
    condition: "Như mới",
    brand: "VinFast",
  },
  {
    id: 2,
    title: "Tesla Model 3 Long Range",
    price: "1,2 tỷ",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&auto=format&fit=crop",
    battery: 92,
    mileage: "8,500 km",
    batteryHealth: "92%",
    year: "2022",
    location: "TP.HCM",
    condition: "Xuất sắc",
    brand: "Tesla",
  },
  {
    id: 3,
    title: "BYD Atto 3 2024",
    price: "700 triệu",
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=800&auto=format&fit=crop",
    battery: 95,
    mileage: "3,000 km",
    batteryHealth: "95%",
    year: "2024",
    location: "Đà Nẵng",
    condition: "Mới",
    brand: "BYD",
  },
];

const Browse = () => {
  const { toast } = useToast();
  const [priceRange, setPriceRange] = useState([0, 2000000000]);
  const [batteryRange, setBatteryRange] = useState([0, 100]);
  const [showFilters, setShowFilters] = useState(true);
  const [compareList, setCompareList] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [quickViewListing, setQuickViewListing] = useState<any>(null);
  const [showSaveSearch, setShowSaveSearch] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("newest");

  const toggleCompare = (id: number) => {
    if (compareList.includes(id)) {
      setCompareList(compareList.filter(item => item !== id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, id]);
      sonnerToast.success("Đã thêm vào so sánh");
    } else {
      sonnerToast.error("Chỉ có thể so sánh tối đa 3 xe");
    }
  };

  const handleQuickView = (listing: any) => {
    setQuickViewListing(listing);
    
    // Track recently viewed
    const recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed") || "[]");
    const updated = [listing, ...recentlyViewed.filter((l: any) => l.id !== listing.id)].slice(0, 10);
    localStorage.setItem("recentlyViewed", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Quick View Dialog */}
      {quickViewListing && (
        <QuickViewDialog
          open={!!quickViewListing}
          onOpenChange={(open) => !open && setQuickViewListing(null)}
          listing={quickViewListing}
        />
      )}
      
      {/* Save Search Dialog */}
      <SavedSearchDialog
        open={showSaveSearch}
        onOpenChange={setShowSaveSearch}
        searchParams={{ priceRange, sortBy }}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold">Tìm Kiếm & Mua Xe Điện, Pin</h1>
            <p className="text-muted-foreground">Khám phá hàng nghìn xe điện chất lượng</p>
          </div>
          <Button variant="outline" onClick={() => setShowSaveSearch(true)}>
            <Bookmark className="mr-2 h-4 w-4" />
            Lưu tìm kiếm
          </Button>
        </div>
        
        <div className="mb-6">
          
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
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">1,234</span> kết quả
                </p>
                <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as any)}>
                  <TabsList>
                    <TabsTrigger value="grid">
                      <Grid3x3 className="h-4 w-4" />
                    </TabsTrigger>
                    <TabsTrigger value="list">
                      <List className="h-4 w-4" />
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Mới nhất</SelectItem>
                  <SelectItem value="price-low">Giá thấp đến cao</SelectItem>
                  <SelectItem value="price-high">Giá cao đến thấp</SelectItem>
                  <SelectItem value="battery">Dung lượng pin</SelectItem>
                  <SelectItem value="popular">Phổ biến nhất</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {compareList.length > 0 && (
              <div className="mb-4 flex items-center justify-between rounded-lg bg-primary/10 p-4">
                <p className="text-sm font-medium">
                  Đã chọn {compareList.length}/3 xe để so sánh
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => setCompareList([])}>
                    Xóa tất cả
                  </Button>
                  <Button size="sm">
                    <GitCompare className="mr-2 h-4 w-4" />
                    So sánh
                  </Button>
                </div>
              </div>
            )}

            <div className={viewMode === "grid" ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3" : "space-y-4"}>
              {mockListings.map((listing) => (
                <Card key={listing.id} className={`group overflow-hidden transition-all hover:shadow-lg ${viewMode === "list" ? "flex flex-row" : ""}`}>
                  <div className={`relative overflow-hidden ${viewMode === "list" ? "w-64 shrink-0" : ""}`}>
                    <Link to={`/listing/${listing.id}`}>
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className={`object-cover transition-transform duration-300 group-hover:scale-110 ${viewMode === "list" ? "h-full w-full" : "h-48 w-full"}`}
                      />
                    </Link>
                    <Badge className="absolute right-2 top-2 bg-secondary">
                      {listing.condition}
                    </Badge>
                    {listing.id === 1 && (
                      <Badge className="absolute left-2 top-2 bg-destructive">
                        <TrendingUp className="mr-1 h-3 w-3" />
                        HOT
                      </Badge>
                    )}
                    <div className="absolute bottom-2 left-2 flex gap-1">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8"
                        onClick={(e) => {
                          e.preventDefault();
                          sonnerToast.success("Đã thêm vào yêu thích");
                        }}
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardContent className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <Link to={`/listing/${listing.id}`} className="flex-1">
                        <h3 className="font-semibold line-clamp-1 hover:text-primary">
                          {listing.title}
                        </h3>
                      </Link>
                      <Checkbox
                        checked={compareList.includes(listing.id)}
                        onCheckedChange={() => toggleCompare(listing.id)}
                      />
                    </div>
                    <p className="mb-3 text-2xl font-bold text-primary">
                      {listing.price}
                    </p>
                    <div className={`space-y-2 text-sm text-muted-foreground mb-3 ${viewMode === "list" ? "grid grid-cols-2 gap-2" : ""}`}>
                      <div className="flex items-center gap-2">
                        <Battery className="h-4 w-4" />
                        <span>Pin: {listing.battery}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{listing.mileage}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{listing.year}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{listing.location}</span>
                      </div>
                    </div>
                    <div className={`flex gap-2 ${viewMode === "list" ? "flex-row" : "flex-col"}`}>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleQuickView(listing)}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        Xem nhanh
                      </Button>
                      <Link to={`/listing/${listing.id}`} className="flex-1">
                        <Button className="w-full" size="sm">
                          Chi tiết
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious 
                      href="#" 
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage > 1) setCurrentPage(currentPage - 1);
                      }}
                    />
                  </PaginationItem>
                  {[1, 2, 3, 4, 5].map((page) => (
                    <PaginationItem key={page}>
                      <PaginationLink
                        href="#"
                        isActive={currentPage === page}
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage(page);
                        }}
                      >
                        {page}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        if (currentPage < 5) setCurrentPage(currentPage + 1);
                      }}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Browse;
