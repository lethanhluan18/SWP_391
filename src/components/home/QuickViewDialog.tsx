import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Calendar, Gauge, Battery, Phone, MessageCircle } from "lucide-react";

interface QuickViewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  listing: {
    id: number;
    title: string;
    price: string;
    image: string;
    location: string;
    year: string;
    mileage: string;
    batteryHealth: string;
    condition: string;
  };
}

export const QuickViewDialog = ({ open, onOpenChange, listing }: QuickViewDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{listing.title}</DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <img 
              src={listing.image} 
              alt={listing.title}
              className="w-full h-64 object-cover rounded-lg"
            />
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-3xl font-bold text-primary">{listing.price}</p>
              <Badge className="mt-2">{listing.condition}</Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>{listing.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Năm sản xuất: {listing.year}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Gauge className="h-4 w-4 text-muted-foreground" />
                <span>Đã đi: {listing.mileage}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Battery className="h-4 w-4 text-muted-foreground" />
                <span>Pin: {listing.batteryHealth}</span>
              </div>
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button className="flex-1">
                <Phone className="mr-2 h-4 w-4" />
                Gọi ngay
              </Button>
              <Button variant="outline" className="flex-1">
                <MessageCircle className="mr-2 h-4 w-4" />
                Nhắn tin
              </Button>
              <Button variant="outline" size="icon">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            
            <Button 
              variant="link" 
              className="w-full"
              onClick={() => {
                onOpenChange(false);
                window.location.href = `/listing/${listing.id}`;
              }}
            >
              Xem chi tiết đầy đủ →
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
