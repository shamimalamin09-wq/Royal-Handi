import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { InventoryItem } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AddInventoryModal } from '@/components/modals/add-inventory-modal';
import { Plus, Package, AlertTriangle, XCircle, IndianRupee, Search } from 'lucide-react';
import { format } from 'date-fns';

export default function Inventory() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: inventory, isLoading } = useQuery<InventoryItem[]>({
    queryKey: ['/api/inventory'],
  });

  const updateInventoryMutation = useMutation({
    mutationFn: async ({ id, currentStock }: { id: string; currentStock: string }) => {
      const response = await apiRequest('PATCH', `/api/inventory/${id}`, { currentStock });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/inventory'] });
      toast({
        title: "Success",
        description: "Inventory updated successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update inventory.",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (currentStock: string, minStock: string) => {
    const current = parseFloat(currentStock);
    const minimum = parseFloat(minStock);

    if (current === 0) {
      return (
        <Badge variant="destructive" className="flex items-center gap-1">
          <XCircle className="h-3 w-3" />
          Out of Stock
        </Badge>
      );
    } else if (current <= minimum) {
      return (
        <Badge variant="secondary" className="flex items-center gap-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
          <AlertTriangle className="h-3 w-3" />
          Low Stock
        </Badge>
      );
    } else {
      return (
        <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
          In Stock
        </Badge>
      );
    }
  };

  const getInventoryStats = () => {
    if (!inventory) return { total: 0, lowStock: 0, outOfStock: 0, totalValue: 0 };

    return inventory.reduce((acc: { total: number; lowStock: number; outOfStock: number; totalValue: number }, item) => {
      acc.total++;
      
      const current = parseFloat(item.currentStock);
      const minimum = parseFloat(item.minStock);
      
      if (current === 0) {
        acc.outOfStock++;
      } else if (current <= minimum) {
        acc.lowStock++;
      }
      
      // Estimate value (in a real app, you'd have purchase prices)
      acc.totalValue += current * 10; // Mock price calculation
      
      return acc;
    }, { total: 0, lowStock: 0, outOfStock: 0, totalValue: 0 });
  };

  const filteredInventory = inventory?.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const stats = getInventoryStats();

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

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Inventory Management</h1>
          <p className="text-muted-foreground">Track stock levels and manage ingredients</p>
        </div>
        <Button 
          onClick={() => setShowAddModal(true)}
          data-testid="button-add-inventory"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Inventory Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Items</p>
                <p className="text-2xl font-bold" data-testid="stat-total-items">
                  {stats.total}
                </p>
              </div>
              <Package className="h-5 w-5 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <p className="text-2xl font-bold text-yellow-600" data-testid="stat-low-stock">
                  {stats.lowStock}
                </p>
              </div>
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600" data-testid="stat-out-stock">
                  {stats.outOfStock}
                </p>
              </div>
              <XCircle className="h-5 w-5 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Estimated Value</p>
                <p className="text-2xl font-bold" data-testid="stat-total-value">
                  ₹{stats.totalValue.toLocaleString()}
                </p>
              </div>
              <IndianRupee className="h-5 w-5 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search inventory items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-inventory"
          />
        </div>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Items</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredInventory.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">
                {inventory?.length === 0 ? 'No inventory items' : 'No items found'}
              </h3>
              <p className="text-muted-foreground mb-4">
                {inventory?.length === 0 
                  ? 'Get started by adding your first inventory item.'
                  : 'Try adjusting your search terms.'
                }
              </p>
              {inventory?.length === 0 && (
                <Button 
                  onClick={() => setShowAddModal(true)}
                  data-testid="button-add-first-item"
                >
                  Add First Item
                </Button>
              )}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Min. Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInventory.map((item: any) => (
                  <TableRow key={item.id} data-testid={`row-inventory-${item.id}`}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell>
                      <span className="font-medium">{item.currentStock}</span>
                    </TableCell>
                    <TableCell>{item.unit}</TableCell>
                    <TableCell>{item.minStock}</TableCell>
                    <TableCell>
                      {getStatusBadge(item.currentStock, item.minStock)}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(new Date(item.lastUpdated), 'MMM dd, HH:mm')}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const newStock = prompt('Enter new stock amount:', item.currentStock);
                            if (newStock !== null && !isNaN(parseFloat(newStock))) {
                              updateInventoryMutation.mutate({ 
                                id: item.id, 
                                currentStock: newStock 
                              });
                            }
                          }}
                          data-testid={`button-update-${item.id}`}
                        >
                          Update
                        </Button>
                        {parseFloat(item.currentStock) <= parseFloat(item.minStock) && (
                          <Button
                            size="sm"
                            onClick={() => {
                              updateInventoryMutation.mutate({ 
                                id: item.id, 
                                currentStock: (parseFloat(item.minStock) * 2).toString()
                              });
                            }}
                            data-testid={`button-restock-${item.id}`}
                          >
                            Restock
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <AddInventoryModal 
        open={showAddModal} 
        onOpenChange={setShowAddModal} 
      />
    </div>
  );
}
