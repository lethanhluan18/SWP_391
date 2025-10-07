import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import {
  CreditCard,
  Lock,
  Shield,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface StripeCheckoutProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: string;
  itemTitle: string;
  itemImage?: string;
  sellerName: string;
  onSuccess?: () => void;
}

const StripeCheckout = ({
  open,
  onOpenChange,
  amount,
  itemTitle,
  itemImage,
  sellerName,
  onSuccess,
}: StripeCheckoutProps) => {
  const [step, setStep] = useState<"payment" | "processing" | "success">("payment");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, "");
    const formatted = cleaned.match(/.{1,4}/g)?.join(" ") || cleaned;
    return formatted.substring(0, 19);
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length >= 2) {
      return `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
    }
    return cleaned;
  };

  const handlePayment = async () => {
    if (!cardNumber || !expiryDate || !cvv || !cardName) {
      toast({
        title: "Thiếu thông tin",
        description: "Vui lòng điền đầy đủ thông tin thẻ",
        variant: "destructive",
      });
      return;
    }

    setStep("processing");

    // Simulate payment processing
    setTimeout(() => {
      setStep("success");
      setTimeout(() => {
        toast({
          title: "Thanh toán thành công!",
          description: `Bạn đã thanh toán ${amount} ₫ cho ${itemTitle}`,
        });
        onSuccess?.();
        onOpenChange(false);
        // Reset form after closing
        setTimeout(() => {
          setStep("payment");
          setCardNumber("");
          setExpiryDate("");
          setCvv("");
          setCardName("");
        }, 300);
      }, 2000);
    }, 2500);
  };

  const transactionFee = (parseInt(amount.replace(/,/g, "")) * 0.02).toLocaleString();
  const totalAmount = (
    parseInt(amount.replace(/,/g, "")) * 1.02
  ).toLocaleString();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        {step === "payment" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                Thanh toán với Stripe
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-6">
              {/* Order Summary */}
              <div className="rounded-lg border bg-muted/50 p-4">
                <div className="flex gap-4">
                  {itemImage && (
                    <img
                      src={itemImage}
                      alt={itemTitle}
                      className="h-20 w-20 rounded-lg object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold line-clamp-2 mb-1">{itemTitle}</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      Người bán: {sellerName}
                    </p>
                    <p className="text-lg font-bold text-primary">{amount} ₫</p>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardName">Tên chủ thẻ</Label>
                  <Input
                    id="cardName"
                    placeholder="NGUYEN VAN A"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Số thẻ</Label>
                  <div className="relative">
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      maxLength={19}
                    />
                    <CreditCard className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Ngày hết hạn</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                      maxLength={5}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      type="password"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                      maxLength={4}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Price Breakdown */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Giá sản phẩm</span>
                  <span>{amount} ₫</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Phí giao dịch (2%)</span>
                  <span>{transactionFee} ₫</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Tổng cộng</span>
                  <span className="text-primary">{totalAmount} ₫</span>
                </div>
              </div>

              {/* Security Info */}
              <div className="flex items-center gap-2 rounded-lg bg-primary/5 p-3 text-sm">
                <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                <p className="text-muted-foreground">
                  Thanh toán được mã hóa và bảo mật bởi Stripe
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => onOpenChange(false)}
                >
                  Hủy
                </Button>
                <Button className="flex-1 gap-2" onClick={handlePayment}>
                  <Lock className="h-4 w-4" />
                  Thanh toán {totalAmount} ₫
                </Button>
              </div>
            </div>
          </>
        )}

        {step === "processing" && (
          <div className="py-12 text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-primary/10 p-6">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Đang xử lý thanh toán</h3>
            <p className="text-muted-foreground">
              Vui lòng không đóng cửa sổ này...
            </p>
          </div>
        )}

        {step === "success" && (
          <div className="py-12 text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-primary/10 p-6">
                <CheckCircle2 className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-2">Thanh toán thành công!</h3>
            <p className="text-muted-foreground mb-6">
              Giao dịch của bạn đã được xử lý thành công
            </p>
            <Badge className="mb-4">Mã giao dịch: TX{Date.now().toString().slice(-6)}</Badge>
            <p className="text-sm text-muted-foreground">
              Bạn sẽ nhận được email xác nhận trong ít phút
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default StripeCheckout;
