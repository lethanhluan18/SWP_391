import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react";

const mockTransactions = [
  {
    id: "TX001",
    date: "2024-03-15",
    time: "14:30",
    title: "VinFast VF8 Plus 2023",
    type: "sell",
    amount: "850,000,000",
    status: "completed",
    buyer: "Trần Văn B",
    buyerPhone: "0912345678",
    paymentMethod: "Stripe",
    transactionFee: "17,000,000",
  },
  {
    id: "TX002",
    date: "2024-03-10",
    time: "10:15",
    title: "Pin Lithium 60kWh",
    type: "buy",
    amount: "120,000,000",
    status: "completed",
    seller: "Nguyễn Thị C",
    sellerPhone: "0987654321",
    paymentMethod: "Stripe",
    transactionFee: "2,400,000",
  },
  {
    id: "TX003",
    date: "2024-03-08",
    time: "16:45",
    title: "Tesla Model Y 2023",
    type: "sell",
    amount: "1,500,000,000",
    status: "pending",
    buyer: "Lê Văn D",
    buyerPhone: "0909123456",
    paymentMethod: "Stripe",
    transactionFee: "30,000,000",
  },
  {
    id: "TX004",
    date: "2024-03-05",
    time: "09:20",
    title: "Ắc quy 48V 100Ah",
    type: "buy",
    amount: "85,000,000",
    status: "completed",
    seller: "Phạm Thị E",
    sellerPhone: "0938765432",
    paymentMethod: "Stripe",
    transactionFee: "1,700,000",
  },
  {
    id: "TX005",
    date: "2024-03-01",
    time: "13:00",
    title: "VinFast VF5 Plus",
    type: "sell",
    amount: "450,000,000",
    status: "failed",
    buyer: "Hoàng Văn F",
    buyerPhone: "0945678912",
    paymentMethod: "Stripe",
    transactionFee: "0",
  },
  {
    id: "TX006",
    date: "2024-02-28",
    time: "11:30",
    title: "Pin Lithium 40kWh",
    type: "buy",
    amount: "95,000,000",
    status: "completed",
    seller: "Vũ Thị G",
    sellerPhone: "0976543210",
    paymentMethod: "Stripe",
    transactionFee: "1,900,000",
  },
];

const Transactions = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case "pending":
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case "failed":
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      completed: "default",
      pending: "secondary",
      failed: "destructive",
    };
    
    const labels: Record<string, string> = {
      completed: "Hoàn thành",
      pending: "Đang xử lý",
      failed: "Thất bại",
    };
    
    return (
      <Badge variant={variants[status] || "secondary"}>
        {labels[status] || status}
      </Badge>
    );
  };

  const filteredTransactions = mockTransactions.filter((transaction) => {
    const matchesSearch = transaction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         transaction.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
    const matchesType = typeFilter === "all" || transaction.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const totalEarnings = mockTransactions
    .filter((t) => t.type === "sell" && t.status === "completed")
    .reduce((sum, t) => sum + parseInt(t.amount.replace(/,/g, "")), 0);

  const totalSpending = mockTransactions
    .filter((t) => t.type === "buy" && t.status === "completed")
    .reduce((sum, t) => sum + parseInt(t.amount.replace(/,/g, "")), 0);

  const totalFees = mockTransactions
    .filter((t) => t.status === "completed")
    .reduce((sum, t) => sum + parseInt(t.transactionFee.replace(/,/g, "")), 0);

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Lịch sử giao dịch</h1>
          <p className="text-muted-foreground">
            Quản lý và theo dõi tất cả các giao dịch của bạn
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Tổng thu</p>
                  <p className="text-xl font-bold text-primary">
                    {totalEarnings.toLocaleString()} ₫
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <ArrowUpRight className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Tổng chi</p>
                  <p className="text-xl font-bold text-secondary">
                    {totalSpending.toLocaleString()} ₫
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <ArrowDownLeft className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phí giao dịch</p>
                  <p className="text-xl font-bold">
                    {totalFees.toLocaleString()} ₫
                  </p>
                </div>
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <Filter className="h-6 w-6 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Tổng giao dịch</p>
                  <p className="text-xl font-bold">{mockTransactions.length}</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm theo tên hoặc mã giao dịch..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[140px]">
                    <SelectValue placeholder="Loại" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="buy">Mua</SelectItem>
                    <SelectItem value="sell">Bán</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Trạng thái" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    <SelectItem value="completed">Hoàn thành</SelectItem>
                    <SelectItem value="pending">Đang xử lý</SelectItem>
                    <SelectItem value="failed">Thất bại</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions List */}
        <Tabs defaultValue="list" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="list">Danh sách</TabsTrigger>
            <TabsTrigger value="details">Chi tiết</TabsTrigger>
          </TabsList>

          <TabsContent value="list">
            <Card>
              <CardContent className="p-0">
                <div className="divide-y">
                  {filteredTransactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="p-6 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                          {getStatusIcon(transaction.status)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant={transaction.type === "sell" ? "default" : "secondary"}>
                                  {transaction.type === "sell" ? "Bán" : "Mua"}
                                </Badge>
                                {getStatusBadge(transaction.status)}
                              </div>
                              <h3 className="font-semibold text-lg">{transaction.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                Mã: {transaction.id} • {transaction.date} lúc {transaction.time}
                              </p>
                            </div>
                            
                            <div className="text-right flex-shrink-0">
                              <p className="text-2xl font-bold text-primary mb-1">
                                {transaction.amount} ₫
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Phí: {transaction.transactionFee} ₫
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>
                              {transaction.type === "sell" 
                                ? `Người mua: ${transaction.buyer}` 
                                : `Người bán: ${transaction.seller}`}
                            </span>
                            <span>•</span>
                            <span>Thanh toán: {transaction.paymentMethod}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details">
            <div className="grid gap-6">
              {filteredTransactions.map((transaction) => (
                <Card key={transaction.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{transaction.title}</CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge variant={transaction.type === "sell" ? "default" : "secondary"}>
                            {transaction.type === "sell" ? "Bán" : "Mua"}
                          </Badge>
                          {getStatusBadge(transaction.status)}
                        </div>
                      </div>
                      {getStatusIcon(transaction.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Mã giao dịch</p>
                        <p className="font-medium">{transaction.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Ngày & Giờ</p>
                        <p className="font-medium">{transaction.date} lúc {transaction.time}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Số tiền</p>
                        <p className="text-xl font-bold text-primary">{transaction.amount} ₫</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Phí giao dịch</p>
                        <p className="font-medium">{transaction.transactionFee} ₫</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {transaction.type === "sell" ? "Người mua" : "Người bán"}
                        </p>
                        <p className="font-medium">
                          {transaction.type === "sell" ? transaction.buyer : transaction.seller}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.type === "sell" ? transaction.buyerPhone : transaction.sellerPhone}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Phương thức thanh toán</p>
                        <p className="font-medium">{transaction.paymentMethod}</p>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t flex justify-end gap-2">
                      <Button variant="outline">Xem chi tiết</Button>
                      <Button variant="outline">Tải hóa đơn</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Transactions;
