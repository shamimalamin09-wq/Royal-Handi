import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema, insertStaffSchema, insertInventorySchema, insertReservationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Menu routes
  app.get("/api/menu", async (req, res) => {
    try {
      const menuItems = await storage.getAllMenuItems();
      res.json(menuItems);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch menu items" });
    }
  });

  // Table routes
  app.get("/api/tables", async (req, res) => {
    try {
      const tables = await storage.getAllTables();
      res.json(tables);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tables" });
    }
  });

  app.patch("/api/tables/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedTable = await storage.updateTable(id, req.body);
      res.json(updatedTable);
    } catch (error) {
      res.status(500).json({ message: "Failed to update table" });
    }
  });

  // Order routes
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(orderData);
      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ message: "Invalid order data" });
    }
  });

  app.patch("/api/orders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedOrder = await storage.updateOrder(id, req.body);
      res.json(updatedOrder);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order" });
    }
  });

  // Inventory routes
  app.get("/api/inventory", async (req, res) => {
    try {
      const inventory = await storage.getAllInventory();
      res.json(inventory);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch inventory" });
    }
  });

  app.post("/api/inventory", async (req, res) => {
    try {
      const itemData = insertInventorySchema.parse(req.body);
      const item = await storage.createInventoryItem(itemData);
      res.status(201).json(item);
    } catch (error) {
      res.status(400).json({ message: "Invalid inventory data" });
    }
  });

  app.patch("/api/inventory/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedItem = await storage.updateInventoryItem(id, req.body);
      res.json(updatedItem);
    } catch (error) {
      res.status(500).json({ message: "Failed to update inventory item" });
    }
  });

  // Staff routes
  app.get("/api/staff", async (req, res) => {
    try {
      const staff = await storage.getAllStaff();
      res.json(staff);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch staff" });
    }
  });

  app.post("/api/staff", async (req, res) => {
    try {
      const staffData = insertStaffSchema.parse(req.body);
      const member = await storage.createStaff(staffData);
      res.status(201).json(member);
    } catch (error) {
      res.status(400).json({ message: "Invalid staff data" });
    }
  });

  app.patch("/api/staff/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updatedStaff = await storage.updateStaff(id, req.body);
      res.json(updatedStaff);
    } catch (error) {
      res.status(500).json({ message: "Failed to update staff member" });
    }
  });

  app.delete("/api/staff/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await storage.deleteStaff(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete staff member" });
    }
  });

  // Reservation routes
  app.get("/api/reservations", async (req, res) => {
    try {
      const reservations = await storage.getAllReservations();
      res.json(reservations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reservations" });
    }
  });

  app.post("/api/reservations", async (req, res) => {
    try {
      const reservationData = insertReservationSchema.parse(req.body);
      const reservation = await storage.createReservation(reservationData);
      res.status(201).json(reservation);
    } catch (error) {
      res.status(400).json({ message: "Invalid reservation data" });
    }
  });

  // Feedback routes
  app.get("/api/feedback", async (req, res) => {
    try {
      const feedback = await storage.getAllFeedback();
      res.json(feedback);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch feedback" });
    }
  });

  // Analytics endpoints
  app.get("/api/analytics/dashboard", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      const tables = await storage.getAllTables();
      const staff = await storage.getAllStaff();
      const inventory = await storage.getAllInventory();

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const todayOrders = orders.filter(order => 
        order.createdAt && new Date(order.createdAt) >= today
      );

      const todayRevenue = todayOrders.reduce((sum, order) => 
        sum + parseFloat(order.total), 0
      );

      const activeTables = tables.filter(table => table.status === "Occupied").length;
      const activeStaff = staff.filter(member => member.status === "Active").length;
      const lowStockItems = inventory.filter(item => 
        parseFloat(item.currentStock) <= parseFloat(item.minStock)
      ).length;

      res.json({
        todayRevenue: todayRevenue.toFixed(2),
        todayOrders: todayOrders.length,
        activeTables: `${activeTables}/${tables.length}`,
        activeStaff: `${activeStaff}/${staff.length}`,
        lowStockItems,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard analytics" });
    }
  });

  app.get("/api/analytics/reports", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      const feedback = await storage.getAllFeedback();

      // Monthly revenue simulation
      const monthlyRevenue = [28000, 32000, 29000, 35000, 38000, 42000, 45000, 48000, 44000, 50000, 47000, 52000];
      
      // Top items simulation  
      const topItems = [
        { name: "Chicken Biryani", orders: 245, revenue: 61250, rating: 4.8, margin: 65 },
        { name: "Mutton Curry", orders: 189, revenue: 56700, rating: 4.6, margin: 58 },
        { name: "Butter Naan", orders: 234, revenue: 10530, rating: 4.7, margin: 72 },
        { name: "Dal Tadka", orders: 156, revenue: 18720, rating: 4.5, margin: 68 },
      ];

      const avgRating = feedback.length > 0 
        ? (feedback.reduce((sum, fb) => sum + fb.rating, 0) / feedback.length).toFixed(1)
        : "0.0";

      res.json({
        monthlyRevenue: 345600,
        totalOrders: 1284,
        avgOrderValue: 269,
        customerSatisfaction: avgRating,
        monthlyRevenueChart: monthlyRevenue,
        topItems,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reports" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
