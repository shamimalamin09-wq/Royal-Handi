import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Users, 
  Repeat, 
  Star, 
  MessageSquare, 
  Mail,
  Search,
  TrendingUp
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';

export default function Customers() {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: feedback, isLoading: feedbackLoading } = useQuery({
    queryKey: ['/api/feedback'],
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['/api/orders'],
  });

  const getCustomerStats = () => {
    if (!orders || !feedback) return { total: 0, repeat: 0, avgRating: 0, reviewsCount: 0 };

    const uniqueCustomers = new Set(orders.map((order: any) => order.customerPhone)).size;
    const customerOrderCounts = orders.reduce((acc: any, order: any) => {
      acc[order.customerPhone] = (acc[order.customerPhone] || 0) + 1;
      return acc;
    }, {});
    
    const repeatCustomers = Object.values(customerOrderCounts).filter((count: any) => count > 1).length;
    const avgRating = feedback.length > 0 
      ? (feedback.reduce((sum: number, fb: any) => sum + fb.rating, 0) / feedback.length).toFixed(1)
      : 0;

    return {
      total: uniqueCustomers,
      repeat: repeatCustomers,
      avgRating: parseFloat(avgRating as string),
      reviewsCount: feedback.length,
    };
  };

  const getRecentFeedback = () => {
    if (!feedback) return [];
    return feedback.slice(0, 10);
  };

  const filteredFeedback = feedback?.filter((fb: any) =>
    fb.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fb.comment?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const stats = getCustomerStats();
  const recentFeedback = getRecentFeedback();

  const isLoading = feedbackLoading || ordersLoading;

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-1/3" />
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded" />
            ))}
          </div>
          <div className="h-96 bg-muted rounded" />
        </div>
      </div>
    );
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating 
            ? 'text-yellow-500 fill-current' 
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Customer Management</h1>
          <p className="text-muted-foreground">Track customer feedback and engagement</p>
        </div>
        <Button data-testid="button-send-newsletter">
          <Mail className="h-4 w-4 mr-2" />
          Send Newsletter
        </Button>
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Customers</p>
                <p className="text-2xl font-bold" data-testid="stat-total-customers">
                  {stats.total}
                </p>
              </div>
              <Users className="h-5 w-5 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Repeat Customers</p>
                <p className="text-2xl font-bold text-green-600" data-testid="stat-repeat-customers">
                  {stats.repeat}
                </p>
              </div>
              <Repeat className="h-5 w-5 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Rating</p>
                <p className="text-2xl font-bold" data-testid="stat-avg-rating">
                  {stats.avgRating}/5
                </p>
              </div>
              <Star className="h-5 w-5 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Reviews This Month</p>
                <p className="text-2xl font-bold" data-testid="stat-reviews-count">
                  {stats.reviewsCount}
                </p>
              </div>
              <MessageSquare className="h-5 w-5 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Customer Satisfaction Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">5 Stars</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-muted rounded-full">
                    <div className="w-4/5 h-2 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">
                    {feedback?.filter((fb: any) => fb.rating === 5).length || 0}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">4 Stars</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-muted rounded-full">
                    <div className="w-3/5 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">
                    {feedback?.filter((fb: any) => fb.rating === 4).length || 0}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">3 Stars</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-muted rounded-full">
                    <div className="w-1/5 h-2 bg-yellow-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">
                    {feedback?.filter((fb: any) => fb.rating === 3).length || 0}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">1-2 Stars</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-muted rounded-full">
                    <div className="w-1/10 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">
                    {feedback?.filter((fb: any) => fb.rating <= 2).length || 0}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popular Order Times</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">Lunch (12-3 PM)</span>
                <Badge variant="secondary">35%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Dinner (7-10 PM)</span>
                <Badge variant="secondary">45%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Evening (4-6 PM)</span>
                <Badge variant="secondary">20%</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Loyalty</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div>
                <div className="text-3xl font-bold text-primary">
                  {Math.round((stats.repeat / stats.total) * 100)}%
                </div>
                <p className="text-sm text-muted-foreground">Return Rate</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>New Customers</span>
                  <span>{stats.total - stats.repeat}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Returning Customers</span>
                  <span>{stats.repeat}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search Feedback */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search customer feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-feedback"
          />
        </div>
      </div>

      {/* Customer Reviews */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Customer Feedback</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredFeedback.length === 0 ? (
            <div className="text-center py-12">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">
                {feedback?.length === 0 ? 'No customer feedback yet' : 'No feedback found'}
              </h3>
              <p className="text-muted-foreground">
                {feedback?.length === 0 
                  ? 'Customer reviews will appear here once they start providing feedback.'
                  : 'Try adjusting your search terms.'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredFeedback.map((fb: any) => (
                <div 
                  key={fb.id} 
                  className="border-b border-border pb-6 last:border-b-0"
                  data-testid={`feedback-${fb.id}`}
                >
                  <div className="flex items-start space-x-4">
                    <Avatar>
                      <AvatarFallback>
                        {fb.customerName.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-medium">{fb.customerName}</h3>
                        <div className="flex">
                          {renderStars(fb.rating)}
                        </div>
                        <span className="text-sm text-muted-foreground">{fb.rating}.0</span>
                      </div>
                      {fb.comment && (
                        <p className="text-sm text-muted-foreground mb-2">
                          "{fb.comment}"
                        </p>
                      )}
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>{format(new Date(fb.createdAt), 'MMM dd, yyyy • HH:mm')}</span>
                        {fb.orderId && (
                          <span>Order #{fb.orderId.slice(-4)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
