import { useQuery } from '@tanstack/react-query';
import { useRole } from '@/hooks/use-role';
import type { DashboardAnalytics, Order, InventoryItem, Feedback } from '@shared/schema';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Calendar,
  TrendingUp,
  Receipt,
  Armchair,
  Users,
  IndianRupee,
  ShoppingBag,
  Star,
  AlertTriangle,
  XCircle,
  CheckCircle
} from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
  const { currentUser } = useRole();

  const { data: analytics, isLoading } = useQuery<DashboardAnalytics>({
    queryKey: ['/api/analytics/dashboard'],
  });

  const { data: orders } = useQuery<Order[]>({
    queryKey: ['/api/orders'],
  });

  const { data: inventory } = useQuery<InventoryItem[]>({
    queryKey: ['/api/inventory'],
  });

  const { data: feedback } = useQuery<Feedback[]>({
    queryKey: ['/api/feedback'],
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-1/3" />
          <div className="grid grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const recentOrders = orders?.slice(0, 3) || [];
  const lowStockItems = inventory?.filter((item: any) => 
    parseFloat(item.currentStock) <= parseFloat(item.minStock)
  ) || [];
  const outOfStockItems = inventory?.filter((item: any) => 
    parseFloat(item.currentStock) === 0
  ) || [];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, <span data-testid="text-username">{currentUser.name}</span>!
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {format(new Date(), 'EEEE, MMM dd, yyyy')}
            </span>
          </div>
          <Button data-testid="button-export-report">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Revenue</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-revenue">
                  ₹{analytics?.todayRevenue || '0'}
                </p>
                <p className="text-xs text-green-500">+12% from yesterday</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <IndianRupee className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Orders Today</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-orders">
                  {analytics?.todayOrders || '0'}
                </p>
                <p className="text-xs text-blue-500">+5% from yesterday</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <Receipt className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Tables</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-tables">
                  {analytics?.activeTables || '0/0'}
                </p>
                <p className="text-xs text-yellow-500">2 waiting</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                <Armchair className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Staff On Duty</p>
                <p className="text-2xl font-bold text-foreground" data-testid="stat-staff">
                  {analytics?.activeStaff || '0/0'}
                </p>
                <p className="text-xs text-green-500">All shifts covered</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentOrders.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Receipt className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No recent orders</p>
                  </div>
                ) : (
                  recentOrders.map((order) => (
                    <div 
                      key={order.id} 
                      className="flex items-center justify-between p-4 bg-accent/50 rounded-lg"
                      data-testid={`order-${order.id}`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <Receipt className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{order.orderNumber}</p>
                          <p className="text-sm text-muted-foreground">
                            Table {order.tableId?.split('-')[1] || 'N/A'} • {order.customerName}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">₹{order.total}</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(order.createdAt), 'HH:mm')}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alerts & Notifications */}
        <Card>
          <CardHeader>
            <CardTitle>Alerts & Notifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockItems.map((item) => (
                <div 
                  key={`low-${item.id}`}
                  className="flex items-start space-x-3 p-3 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg"
                  data-testid={`alert-low-stock-${item.id}`}
                >
                  <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Low Stock Alert</p>
                    <p className="text-xs text-muted-foreground">
                      {item.name}: Only {item.currentStock}{item.unit} left
                    </p>
                  </div>
                </div>
              ))}

              {outOfStockItems.map((item) => (
                <div 
                  key={`out-${item.id}`}
                  className="flex items-start space-x-3 p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg"
                  data-testid={`alert-out-stock-${item.id}`}
                >
                  <XCircle className="h-4 w-4 text-red-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Item Unavailable</p>
                    <p className="text-xs text-muted-foreground">
                      {item.name} - Out of stock
                    </p>
                  </div>
                </div>
              ))}

              {analytics?.todayRevenue && parseFloat(analytics.todayRevenue) > 10000 && (
                <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Daily Target Achieved</p>
                    <p className="text-xs text-muted-foreground">
                      Sales exceeded ₹10,000
                    </p>
                  </div>
                </div>
              )}

              {lowStockItems.length === 0 && outOfStockItems.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50 text-green-500" />
                  <p>All systems running smoothly</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
