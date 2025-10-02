import { TrendingUp, Users, Car, CheckCircle } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50,000+",
    label: "Người dùng",
    color: "text-primary",
  },
  {
    icon: Car,
    value: "10,000+",
    label: "Xe đã bán",
    color: "text-secondary",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Hài lòng",
    color: "text-primary",
  },
  {
    icon: CheckCircle,
    value: "5,000+",
    label: "Giao dịch/tháng",
    color: "text-secondary",
  },
];

export const Statistics = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-primary to-secondary">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center text-white">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="mb-1 text-4xl font-bold">{stat.value}</div>
                <div className="text-lg text-white/90">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
