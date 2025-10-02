import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Battery, MapPin, Calendar } from "lucide-react";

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
  },
  {
    id: 3,
    title: "BYD Atto 3",
    price: "650,000,000",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&auto=format&fit=crop",
    battery: 95,
    km: "5,200",
    year: 2023,
    location: "Đà Nẵng",
    condition: "Mới",
  },
  {
    id: 4,
    title: "Pin Lithium 60kWh",
    price: "120,000,000",
    image: "https://images.unsplash.com/photo-1609557927087-f9cf8e88de18?w=800&auto=format&fit=crop",
    battery: 88,
    km: "N/A",
    year: 2023,
    location: "Hà Nội",
    condition: "Tốt",
  },
];

export const FeaturedListings = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold mb-2">Tin Đăng Nổi Bật</h2>
          <p className="text-muted-foreground">
            Những xe điện và pin chất lượng cao được nhiều người quan tâm
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                  <h3 className="mb-2 font-semibold line-clamp-1">{listing.title}</h3>
                  <p className="mb-3 text-2xl font-bold text-primary">
                    {listing.price} ₫
                  </p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Battery className="h-4 w-4" />
                      <span>Pin: {listing.battery}%</span>
                    </div>
                    {listing.km !== "N/A" && (
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{listing.km} km</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{listing.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link to="/browse">
            <button className="text-primary hover:underline font-semibold">
              Xem tất cả →
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};
