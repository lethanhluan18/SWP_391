export const TrustedBrands = () => {
  const brands = [
    { name: "VinFast", logo: "🚗" },
    { name: "Tesla", logo: "⚡" },
    { name: "BYD", logo: "🔋" },
    { name: "Hyundai", logo: "🚙" },
    { name: "Kia", logo: "🚘" },
    { name: "BMW", logo: "🏎️" },
  ];

  return (
    <section className="py-12 border-t border-b bg-muted/10">
      <div className="container mx-auto px-4">
        <p className="mb-8 text-center text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Các hãng xe điện được tin dùng
        </p>
        <div className="grid grid-cols-3 gap-8 md:grid-cols-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-2 opacity-60 transition-opacity hover:opacity-100"
            >
              <div className="text-4xl">{brand.logo}</div>
              <span className="text-sm font-medium">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
