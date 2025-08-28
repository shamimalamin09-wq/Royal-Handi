import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Table as TableType, Reservation } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { BookTableModal } from '@/components/modals/book-table-modal';
import { Plus, Users } from 'lucide-react';
import { format } from 'date-fns';

export default function Tables() {
  const [showBookTableModal, setShowBookTableModal] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: tables, isLoading: tablesLoading } = useQuery<TableType[]>({
    queryKey: ['/api/tables'],
  });

  const { data: reservations, isLoading: reservationsLoading } = useQuery<Reservation[]>({
    queryKey: ['/api/reservations'],
  });

  const updateTableMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest('PATCH', `/api/tables/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tables'] });
      toast({
        title: "Success",
        description: "Table status updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update table status.",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    const config = {
      Available: { variant: "default" as const, className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
      Occupied: { variant: "destructive" as const, className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200" },
      Reserved: { variant: "secondary" as const, className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200" },
    };

    const statusConfig = config[status as keyof typeof config] || config.Available;

    return (
      <Badge variant={statusConfig.variant} className={statusConfig.className}>
        {status}
      </Badge>
    );
  };

  const getTodaysReservations = () => {
    if (!reservations) return [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return reservations.filter((reservation) => {
      const resDate = new Date(reservation.reservationTime);
      return resDate >= today && resDate < tomorrow;
    });
  };

  if (tablesLoading || reservationsLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-1/3" />
          <div className="grid grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded" />
            ))}
          </div>
          <div className="h-96 bg-muted rounded" />
        </div>
      </div>
    );
  }

  const todaysReservations = getTodaysReservations();

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Table Management</h1>
          <p className="text-muted-foreground">Monitor table status and reservations</p>
        </div>
        <Button 
          onClick={() => setShowBookTableModal(true)}
          data-testid="button-book-table"
        >
          <Plus className="h-4 w-4 mr-2" />
          Book Table
        </Button>
      </div>

      {/* Table Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
        {tables?.map((table) => (
          <Card 
            key={table.id} 
            className="hover:shadow-md transition-shadow cursor-pointer"
            data-testid={`card-table-${table.id}`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Table {table.number}</h3>
                {getStatusBadge(table.status)}
              </div>
              
              <div className="text-sm text-muted-foreground mb-3 space-y-1">
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2" />
                  <span>Capacity: {table.capacity} guests</span>
                </div>
                <p>Location: {table.location}</p>
                {table.status === 'Occupied' && (
                  <p className="text-red-600">Customer: Active Order</p>
                )}
              </div>

              <div className="space-y-2">
                {table.status === 'Available' && (
                  <Button 
                    className="w-full" 
                    size="sm"
                    onClick={() => updateTableMutation.mutate({ id: table.id, status: 'Occupied' })}
                    data-testid={`button-occupy-${table.id}`}
                  >
                    Mark as Occupied
                  </Button>
                )}
                {table.status === 'Occupied' && (
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    size="sm"
                    onClick={() => updateTableMutation.mutate({ id: table.id, status: 'Available' })}
                    data-testid={`button-free-${table.id}`}
                  >
                    Free Table
                  </Button>
                )}
                {table.status === 'Reserved' && (
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    size="sm"
                    data-testid={`button-checkin-${table.id}`}
                  >
                    Check-in Guest
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Reservations Table */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Reservations</CardTitle>
        </CardHeader>
        <CardContent>
          {todaysReservations.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No reservations today</h3>
              <p className="text-muted-foreground mb-4">All tables are available for walk-in customers.</p>
              <Button 
                onClick={() => setShowBookTableModal(true)}
                data-testid="button-first-reservation"
              >
                Make Reservation
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reservation ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Table</TableHead>
                  <TableHead>Guests</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todaysReservations.map((reservation: any) => (
                  <TableRow key={reservation.id} data-testid={`row-reservation-${reservation.id}`}>
                    <TableCell className="font-medium">{reservation.reservationId}</TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{reservation.customerName}</p>
                        <p className="text-sm text-muted-foreground">{reservation.customerPhone}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {reservation.tableId ? `Table ${reservation.tableId.split('-')[1]}` : 'Any Available'}
                    </TableCell>
                    <TableCell>{reservation.guestCount}</TableCell>
                    <TableCell>
                      {format(new Date(reservation.reservationTime), 'HH:mm')}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={reservation.status === 'Confirmed' ? 'default' : 'secondary'}
                        data-testid={`status-${reservation.id}`}
                      >
                        {reservation.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        {reservation.status === 'Confirmed' && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            data-testid={`button-checkin-${reservation.id}`}
                          >
                            Check-in
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="outline"
                          data-testid={`button-cancel-${reservation.id}`}
                        >
                          Cancel
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <BookTableModal 
        open={showBookTableModal} 
        onOpenChange={setShowBookTableModal} 
      />
    </div>
  );
}
