import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Settings,
  Heart,
  ShoppingBag,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

const mockVehicleListings = [
  {
    id: 1,
    title: "VinFast VF8 Plus 2023",
    price: "850,000,000",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400&auto=format&fit=crop",
    status: "active",
    views: 234,
  },
  {
    id: 2,
    title: "Tesla Model Y 2023",
    price: "1,500,000,000",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&auto=format&fit=crop",
    status: "active",
    views: 189,
  },
];

const mockBatteryListings = [
  {
    id: 3,
    title: "Pin Lithium 60kWh",
    price: "120,000,000",
    image: "https://images.unsplash.com/photo-1609557927087-f9cf8e88de18?w=400&auto=format&fit=crop",
    status: "pending",
    views: 45,
  },
  {
    id: 4,
    title: "Ắc quy 48V 100Ah",
    price: "85,000,000",
    image: "https://images.unsplash.com/photo-1609557927087-f9cf8e88de18?w=400&auto=format&fit=crop",
    status: "active",
    views: 67,
  },
];

const mockFavorites = [
  {
    id: 5,
    title: "Tesla Model 3 Long Range",
    price: "1,200,000,000",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&auto=format&fit=crop",
  },
];

const mockTransactions = [
  {
    id: 1,
    date: "15/03/2024",
    title: "VinFast VF5 Plus",
    type: "sell",
    amount: "450,000,000",
    status: "completed",
    buyer: "Trần Văn B",
  },
  {
    id: 2,
    date: "28/02/2024",
    title: "Pin Lithium 40kWh",
    type: "buy",
    amount: "95,000,000",
    status: "completed",
    seller: "Lê Thị C",
  },
  {
    id: 3,
    date: "10/02/2024",
    title: "Ắc quy 36V 80Ah",
    type: "sell",
    amount: "65,000,000",
    status: "pending",
    buyer: "Nguyễn Văn D",
  },
];

const Profile = () => {
  const [activeTab, setActiveTab] = useState("listings");
  const [listingType, setListingType] = useState("vehicles");

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col items-center gap-6 md:flex-row">
              <Avatar className="h-32 w-32">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" />
                <AvatarFallback>NV</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center md:text-left">
                <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
                  <h1 className="text-2xl font-bold">Nguyễn Văn A</h1>
                  <Badge>Đã xác minh</Badge>
                </div>
                <p className="mb-4 text-muted-foreground">
                  Thành viên từ tháng 3, 2023
                </p>
                
                <div className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>nguyenvana@email.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>0912345678</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>Hà Nội, Việt Nam</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Tham gia 3/2023</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Settings className="h-4 w-4" />
                </Button>
                <Link to="/create-listing">
                  <Button>Đăng tin mới</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Tin đăng</p>
                  <p className="text-2xl font-bold">5</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Yêu thích</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <Heart className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Đã bán</p>
                  <p className="text-2xl font-bold">3</p>
                </div>
                <ShoppingBag className="h-8 w-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Đánh giá</p>
                  <p className="text-2xl font-bold">4.8 ⭐</p>
                </div>
                <User className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="listings">Tin đăng của tôi</TabsTrigger>
            <TabsTrigger value="favorites">Yêu thích</TabsTrigger>
            <TabsTrigger value="transactions">Giao dịch</TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            <Tabs value={listingType} onValueChange={setListingType}>
              <TabsList className="mb-6">
                <TabsTrigger value="vehicles">Xe Điện</TabsTrigger>
                <TabsTrigger value="batteries">Pin & Ắc Quy</TabsTrigger>
              </TabsList>

              <TabsContent value="vehicles">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {mockVehicleListings.map((listing) => (
                    <Card key={listing.id} className="overflow-hidden">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="h-48 w-full object-cover"
                      />
                      <CardContent className="p-4">
                        <div className="mb-2 flex items-start justify-between">
                          <h3 className="font-semibold line-clamp-1">{listing.title}</h3>
                          <Badge variant={listing.status === "active" ? "default" : "secondary"}>
                            {listing.status === "active" ? "Đang bán" : "Chờ duyệt"}
                          </Badge>
                        </div>
                        <p className="mb-2 text-xl font-bold text-primary">
                          {listing.price} ₫
                        </p>
                        <p className="mb-4 text-sm text-muted-foreground">
                          {listing.views} lượt xem
                        </p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            Chỉnh sửa
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            Xóa
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="batteries">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {mockBatteryListings.map((listing) => (
                    <Card key={listing.id} className="overflow-hidden">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="h-48 w-full object-cover"
                      />
                      <CardContent className="p-4">
                        <div className="mb-2 flex items-start justify-between">
                          <h3 className="font-semibold line-clamp-1">{listing.title}</h3>
                          <Badge variant={listing.status === "active" ? "default" : "secondary"}>
                            {listing.status === "active" ? "Đang bán" : "Chờ duyệt"}
                          </Badge>
                        </div>
                        <p className="mb-2 text-xl font-bold text-primary">
                          {listing.price} ₫
                        </p>
                        <p className="mb-4 text-sm text-muted-foreground">
                          {listing.views} lượt xem
                        </p>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            Chỉnh sửa
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            Xóa
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </TabsContent>

          <TabsContent value="favorites">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {mockFavorites.map((listing) => (
                <Link key={listing.id} to={`/listing/${listing.id}`}>
                  <Card className="overflow-hidden transition-all hover:shadow-lg">
                    <img
                      src={listing.image}
                      alt={listing.title}
                      className="h-48 w-full object-cover"
                    />
                    <CardContent className="p-4">
                      <h3 className="mb-2 font-semibold line-clamp-1">
                        {listing.title}
                      </h3>
                      <p className="text-xl font-bold text-primary">
                        {listing.price} ₫
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Lịch sử giao dịch</CardTitle>
                  <Link to="/transactions">
                    <Button variant="outline" size="sm">Xem tất cả</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTransactions.map((transaction) => (
                    <div 
                      key={transaction.id}
                      className="flex items-center justify-between border-b pb-4 last:border-0"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant={transaction.type === "sell" ? "default" : "secondary"}>
                            {transaction.type === "sell" ? "Bán" : "Mua"}
                          </Badge>
                          <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                            {transaction.status === "completed" ? "Hoàn thành" : "Đang xử lý"}
                          </Badge>
                        </div>
                        <h4 className="font-semibold">{transaction.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {transaction.type === "sell" 
                            ? `Người mua: ${transaction.buyer}` 
                            : `Người bán: ${transaction.seller}`}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{transaction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">
                          {transaction.amount} ₫
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;
