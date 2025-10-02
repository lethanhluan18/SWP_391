import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Car, Battery, Truck, Bike } from "lucide-react";

const categories = [
  {
    name: "Xe Ô Tô Điện",
    icon: Car,
    count: "1,234",
    color: "bg-blue-500",
  },
  {
    name: "Pin & Ắc Quy",
    icon: Battery,
    count: "567",
    color: "bg-green-500",
  },
  {
    name: "Xe Tải Điện",
    icon: Truck,
    count: "89",
    color: "bg-orange-500",
  },
  {
    name: "Xe Máy Điện",
    icon: Bike,
    count: "2,345",
    color: "bg-purple-500",
  },
];

export const CategoryCards = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-center text-3xl font-bold">Danh Mục Sản Phẩm</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link key={category.name} to={`/browse?category=${category.name}`}>
                <Card className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg">
                  <div className="p-6 text-center">
                    <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${category.color} transition-transform group-hover:scale-110`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {category.count} tin đăng
                    </p>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
