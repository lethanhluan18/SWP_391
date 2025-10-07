import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Car, Battery } from "lucide-react";
import { Link } from "react-router-dom";

const CreateListingChoice = () => {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">Đăng Tin Bán</h1>
          <p className="text-lg text-muted-foreground">
            Chọn loại sản phẩm bạn muốn đăng bán
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary">
            <Link to="/create-vehicle-listing">
              <CardHeader className="pb-4">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-primary/10 p-6 group-hover:bg-primary/20 transition-colors">
                    <Car className="h-16 w-16 text-primary" />
                  </div>
                </div>
                <CardTitle className="text-center text-2xl">Xe Điện</CardTitle>
                <CardDescription className="text-center">
                  Ô tô điện, xe tải điện, xe máy điện
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" size="lg">
                  Đăng bán xe điện
                </Button>
              </CardContent>
            </Link>
          </Card>

          <Card className="group cursor-pointer transition-all hover:shadow-lg hover:border-primary">
            <Link to="/create-battery-listing">
              <CardHeader className="pb-4">
                <div className="mb-4 flex justify-center">
                  <div className="rounded-full bg-secondary/10 p-6 group-hover:bg-secondary/20 transition-colors">
                    <Battery className="h-16 w-16 text-secondary" />
                  </div>
                </div>
                <CardTitle className="text-center text-2xl">Pin & Ắc Quy</CardTitle>
                <CardDescription className="text-center">
                  Pin lithium, ắc quy, bộ sạc, phụ kiện
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" size="lg" variant="secondary">
                  Đăng bán pin/ắc quy
                </Button>
              </CardContent>
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateListingChoice;
