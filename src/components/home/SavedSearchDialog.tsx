import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";
import { toast } from "sonner";

interface SavedSearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  searchParams: any;
}

export const SavedSearchDialog = ({ open, onOpenChange, searchParams }: SavedSearchDialogProps) => {
  const [searchName, setSearchName] = useState("");
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);

  const handleSave = () => {
    if (!searchName.trim()) {
      toast.error("Vui lòng nhập tên cho tìm kiếm");
      return;
    }
    
    // Save to localStorage for demo
    const savedSearches = JSON.parse(localStorage.getItem("savedSearches") || "[]");
    savedSearches.push({
      name: searchName,
      params: searchParams,
      emailAlerts,
      pushNotifications,
      createdAt: new Date().toISOString()
    });
    localStorage.setItem("savedSearches", JSON.stringify(savedSearches));
    
    toast.success("Đã lưu tìm kiếm thành công!");
    onOpenChange(false);
    setSearchName("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Lưu tìm kiếm</DialogTitle>
          <DialogDescription>
            Nhận thông báo khi có xe mới phù hợp với tiêu chí của bạn
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="search-name">Tên tìm kiếm</Label>
            <Input 
              id="search-name"
              placeholder="VD: Tesla Model 3 dưới 800 triệu"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="email-alerts">Email thông báo</Label>
                <p className="text-sm text-muted-foreground">
                  Nhận email khi có xe mới
                </p>
              </div>
              <Switch 
                id="email-alerts"
                checked={emailAlerts}
                onCheckedChange={setEmailAlerts}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="push-notifications">Thông báo đẩy</Label>
                <p className="text-sm text-muted-foreground">
                  Nhận thông báo trên điện thoại
                </p>
              </div>
              <Switch 
                id="push-notifications"
                checked={pushNotifications}
                onCheckedChange={setPushNotifications}
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Hủy
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Lưu tìm kiếm
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
