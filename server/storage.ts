import {
  users,
  menuItems,
  tables,
  orders,
  orderItems,
  inventory,
  staff,
  reservations,
  feedback,
  type User,
  type MenuItem,
  type Table,
  type Order,
  type OrderItem,
  type Inventory,
  type Staff,
  type Reservation,
  type Feedback,
  type InsertUser,
  type InsertMenuItem,
  type InsertTable,
  type InsertOrder,
  type InsertOrderItem,
  type InsertInventory,
  type InsertStaff,
  type InsertReservation,
  type InsertFeedback,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Menu operations
  getAllMenuItems(): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: string, item: Partial<MenuItem>): Promise<MenuItem>;
  deleteMenuItem(id: string): Promise<void>;
  
  // Table operations
  getAllTables(): Promise<Table[]>;
  createTable(table: InsertTable): Promise<Table>;
  updateTable(id: string, table: Partial<Table>): Promise<Table>;
  
  // Order operations
  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<Order>): Promise<Order>;
  getOrderItems(orderId: string): Promise<OrderItem[]>;
  createOrderItem(item: InsertOrderItem): Promise<OrderItem>;
  
  // Inventory operations
  getAllInventory(): Promise<Inventory[]>;
  createInventoryItem(item: InsertInventory): Promise<Inventory>;
  updateInventoryItem(id: string, item: Partial<Inventory>): Promise<Inventory>;
  
  // Staff operations
  getAllStaff(): Promise<Staff[]>;
  createStaff(staff: InsertStaff): Promise<Staff>;
  updateStaff(id: string, staff: Partial<Staff>): Promise<Staff>;
  deleteStaff(id: string): Promise<void>;
  
  // Reservation operations
  getAllReservations(): Promise<Reservation[]>;
  createReservation(reservation: InsertReservation): Promise<Reservation>;
  updateReservation(id: string, reservation: Partial<Reservation>): Promise<Reservation>;
  
  // Feedback operations
  getAllFeedback(): Promise<Feedback[]>;
  createFeedback(feedback: InsertFeedback): Promise<Feedback>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private menuItems: Map<string, MenuItem> = new Map();
  private tables: Map<string, Table> = new Map();
  private orders: Map<string, Order> = new Map();
  private orderItems: Map<string, OrderItem> = new Map();
  private inventory: Map<string, Inventory> = new Map();
  private staff: Map<string, Staff> = new Map();
  private reservations: Map<string, Reservation> = new Map();
  private feedback: Map<string, Feedback> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Seed users
    const ownerUser: User = {
      id: "owner-1",
      username: "owner",
      password: "password123",
      role: "Owner",
      name: "John Smith",
      email: "owner@royalhandi.com",
      phone: "+91 98765 43210",
      createdAt: new Date(),
    };
    this.users.set(ownerUser.id, ownerUser);

    const staffUser: User = {
      id: "staff-1",
      username: "staff",
      password: "password123",
      role: "Staff",
      name: "Priya Sharma",
      email: "priya@royalhandi.com",
      phone: "+91 87654 32109",
      createdAt: new Date(),
    };
    this.users.set(staffUser.id, staffUser);

    // Seed menu items
    const menuItemsData: MenuItem[] = [
      {
        id: "menu-1",
        name: "Chicken Biryani",
        description: "Aromatic basmati rice with tender chicken and spices",
        price: "250.00",
        category: "Main Course",
        available: true,
        createdAt: new Date(),
      },
      {
        id: "menu-2",
        name: "Mutton Curry",
        description: "Rich and flavorful mutton curry with traditional spices",
        price: "300.00",
        category: "Main Course",
        available: true,
        createdAt: new Date(),
      },
      {
        id: "menu-3",
        name: "Butter Naan",
        description: "Soft and fluffy bread with butter",
        price: "45.00",
        category: "Bread",
        available: true,
        createdAt: new Date(),
      },
      {
        id: "menu-4",
        name: "Dal Tadka",
        description: "Yellow lentils tempered with spices",
        price: "120.00",
        category: "Dal",
        available: true,
        createdAt: new Date(),
      },
    ];
    
    menuItemsData.forEach(item => this.menuItems.set(item.id, item));

    // Seed tables
    const tablesData: Table[] = [
      { id: "table-1", number: 1, capacity: 4, location: "Main Hall", status: "Available", createdAt: new Date() },
      { id: "table-2", number: 2, capacity: 6, location: "Main Hall", status: "Occupied", createdAt: new Date() },
      { id: "table-3", number: 3, capacity: 4, location: "VIP Area", status: "Reserved", createdAt: new Date() },
      { id: "table-4", number: 4, capacity: 2, location: "Outdoor", status: "Available", createdAt: new Date() },
    ];
    
    tablesData.forEach(table => this.tables.set(table.id, table));

    // Seed orders
    const ordersData: Order[] = [
      {
        id: "order-1",
        orderNumber: "#1234",
        tableId: "table-2",
        customerName: "Smith Family",
        customerPhone: "+91 98765 00001",
        status: "Pending",
        total: "850.00",
        specialInstructions: "Less spicy",
        createdAt: new Date(Date.now() - 5 * 60 * 1000), // 5 mins ago
      },
      {
        id: "order-2",
        orderNumber: "#1233",
        tableId: "table-1",
        customerName: "John Doe",
        customerPhone: "+91 98765 00002",
        status: "Preparing",
        total: "1200.00",
        specialInstructions: null,
        createdAt: new Date(Date.now() - 12 * 60 * 1000), // 12 mins ago
      },
    ];
    
    ordersData.forEach(order => this.orders.set(order.id, order));

    // Seed inventory
    const inventoryData: Inventory[] = [
      {
        id: "inv-1",
        name: "Basmati Rice",
        category: "Grains",
        currentStock: "5.000",
        minStock: "10.000",
        unit: "kg",
        lastUpdated: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
      {
        id: "inv-2",
        name: "Chicken (Fresh)",
        category: "Meat",
        currentStock: "15.000",
        minStock: "5.000",
        unit: "kg",
        lastUpdated: new Date(Date.now() - 60 * 60 * 1000), // 1 hour ago
      },
    ];
    
    inventoryData.forEach(item => this.inventory.set(item.id, item));

    // Seed staff
    const staffData: Staff[] = [
      {
        id: "staff-emp-1",
        employeeId: "EMP001",
        name: "Rahul Kumar",
        position: "Head Chef",
        department: "Kitchen",
        phone: "+91 98765 43210",
        email: "rahul@royalhandi.com",
        status: "Active",
        hireDate: new Date("2023-01-15"),
      },
      {
        id: "staff-emp-2",
        employeeId: "EMP002",
        name: "Priya Sharma",
        position: "Waitress",
        department: "Service",
        phone: "+91 87654 32109",
        email: "priya@royalhandi.com",
        status: "Active",
        hireDate: new Date("2023-03-20"),
      },
    ];
    
    staffData.forEach(member => this.staff.set(member.id, member));

    // Seed feedback
    const feedbackData: Feedback[] = [
      {
        id: "feedback-1",
        customerName: "Sarah Johnson",
        orderId: "order-1",
        rating: 5,
        comment: "Excellent food and service! The chicken biryani was absolutely delicious. Will definitely come back!",
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      },
      {
        id: "feedback-2",
        customerName: "Michael Chen",
        orderId: "order-2",
        rating: 4,
        comment: "Good food but the wait time was a bit long. The staff was very friendly though.",
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      },
    ];
    
    feedbackData.forEach(fb => this.feedback.set(fb.id, fb));
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      role: insertUser.role || "Staff",
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  // Menu operations
  async getAllMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = { 
      ...insertItem, 
      id, 
      description: insertItem.description || null,
      available: insertItem.available ?? true,
      createdAt: new Date() 
    };
    this.menuItems.set(id, item);
    return item;
  }

  async updateMenuItem(id: string, updateData: Partial<MenuItem>): Promise<MenuItem> {
    const existing = this.menuItems.get(id);
    if (!existing) throw new Error("Menu item not found");
    
    const updated = { ...existing, ...updateData };
    this.menuItems.set(id, updated);
    return updated;
  }

  async deleteMenuItem(id: string): Promise<void> {
    this.menuItems.delete(id);
  }

  // Table operations
  async getAllTables(): Promise<Table[]> {
    return Array.from(this.tables.values()).sort((a, b) => a.number - b.number);
  }

  async createTable(insertTable: InsertTable): Promise<Table> {
    const id = randomUUID();
    const table: Table = { 
      ...insertTable, 
      id, 
      status: insertTable.status || "Available",
      createdAt: new Date() 
    };
    this.tables.set(id, table);
    return table;
  }

  async updateTable(id: string, updateData: Partial<Table>): Promise<Table> {
    const existing = this.tables.get(id);
    if (!existing) throw new Error("Table not found");
    
    const updated = { ...existing, ...updateData };
    this.tables.set(id, updated);
    return updated;
  }

  // Order operations
  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      status: insertOrder.status || "Pending",
      tableId: insertOrder.tableId || null,
      customerName: insertOrder.customerName || null,
      customerPhone: insertOrder.customerPhone || null,
      specialInstructions: insertOrder.specialInstructions || null,
      createdAt: new Date() 
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrder(id: string, updateData: Partial<Order>): Promise<Order> {
    const existing = this.orders.get(id);
    if (!existing) throw new Error("Order not found");
    
    const updated = { ...existing, ...updateData };
    this.orders.set(id, updated);
    return updated;
  }

  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    return Array.from(this.orderItems.values()).filter(item => item.orderId === orderId);
  }

  async createOrderItem(insertItem: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const item: OrderItem = { ...insertItem, id };
    this.orderItems.set(id, item);
    return item;
  }

  // Inventory operations
  async getAllInventory(): Promise<Inventory[]> {
    return Array.from(this.inventory.values());
  }

  async createInventoryItem(insertItem: InsertInventory): Promise<Inventory> {
    const id = randomUUID();
    const item: Inventory = { ...insertItem, id, lastUpdated: new Date() };
    this.inventory.set(id, item);
    return item;
  }

  async updateInventoryItem(id: string, updateData: Partial<Inventory>): Promise<Inventory> {
    const existing = this.inventory.get(id);
    if (!existing) throw new Error("Inventory item not found");
    
    const updated = { ...existing, ...updateData, lastUpdated: new Date() };
    this.inventory.set(id, updated);
    return updated;
  }

  // Staff operations
  async getAllStaff(): Promise<Staff[]> {
    return Array.from(this.staff.values());
  }

  async createStaff(insertStaff: InsertStaff): Promise<Staff> {
    const id = randomUUID();
    const member: Staff = { 
      ...insertStaff, 
      id, 
      status: insertStaff.status || "Active",
      email: insertStaff.email || null,
      hireDate: new Date() 
    };
    this.staff.set(id, member);
    return member;
  }

  async updateStaff(id: string, updateData: Partial<Staff>): Promise<Staff> {
    const existing = this.staff.get(id);
    if (!existing) throw new Error("Staff member not found");
    
    const updated = { ...existing, ...updateData };
    this.staff.set(id, updated);
    return updated;
  }

  async deleteStaff(id: string): Promise<void> {
    this.staff.delete(id);
  }

  // Reservation operations
  async getAllReservations(): Promise<Reservation[]> {
    return Array.from(this.reservations.values()).sort((a, b) => 
      new Date(a.reservationTime).getTime() - new Date(b.reservationTime).getTime()
    );
  }

  async createReservation(insertReservation: InsertReservation): Promise<Reservation> {
    const id = randomUUID();
    const reservation: Reservation = { 
      ...insertReservation, 
      id, 
      status: insertReservation.status || "Confirmed",
      tableId: insertReservation.tableId || null,
      createdAt: new Date() 
    };
    this.reservations.set(id, reservation);
    return reservation;
  }

  async updateReservation(id: string, updateData: Partial<Reservation>): Promise<Reservation> {
    const existing = this.reservations.get(id);
    if (!existing) throw new Error("Reservation not found");
    
    const updated = { ...existing, ...updateData };
    this.reservations.set(id, updated);
    return updated;
  }

  // Feedback operations
  async getAllFeedback(): Promise<Feedback[]> {
    return Array.from(this.feedback.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createFeedback(insertFeedback: InsertFeedback): Promise<Feedback> {
    const id = randomUUID();
    const feedback: Feedback = { 
      ...insertFeedback, 
      id, 
      orderId: insertFeedback.orderId || null,
      comment: insertFeedback.comment || null,
      createdAt: new Date() 
    };
    this.feedback.set(id, feedback);
    return feedback;
  }
}

export const storage = new MemStorage();
