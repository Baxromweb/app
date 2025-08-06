// Mock data for the admin dashboard

export const mockProjects = [
  {
    id: 1,
    title: "Smart Home Security System",
    creator: "John Smith",
    creatorEmail: "john@example.com",
    fundingGoal: 50000,
    currentRaised: 32500,
    status: "Approved",
    category: "Technology",
    createdDate: "2024-01-15",
    description: "Advanced AI-powered security system for homes",
    backers: 127
  },
  {
    id: 2,
    title: "Eco-Friendly Water Bottle",
    creator: "Sarah Johnson",
    creatorEmail: "sarah@example.com",
    fundingGoal: 25000,
    currentRaised: 28750,
    status: "Approved",
    category: "Design",
    createdDate: "2024-02-03",
    description: "Sustainable water bottle made from recycled materials",
    backers: 89
  },
  {
    id: 3,
    title: "AI-Powered Learning App",
    creator: "Michael Chen",
    creatorEmail: "michael@example.com",
    fundingGoal: 75000,
    currentRaised: 15200,
    status: "Pending",
    category: "Technology",
    createdDate: "2024-03-10",
    description: "Personalized learning experience using artificial intelligence",
    backers: 45
  },
  {
    id: 4,
    title: "Artisan Coffee Roaster",
    creator: "Emma Wilson",
    creatorEmail: "emma@example.com",
    fundingGoal: 40000,
    currentRaised: 8500,
    status: "Rejected",
    category: "Food",
    createdDate: "2024-02-28",
    description: "Small-batch coffee roasting equipment for cafes",
    backers: 23
  },
  {
    id: 5,
    title: "Portable Solar Charger",
    creator: "David Rodriguez",
    creatorEmail: "david@example.com",
    fundingGoal: 30000,
    currentRaised: 42300,
    status: "Approved",
    category: "Technology",
    createdDate: "2024-01-20",
    description: "High-efficiency solar charger for outdoor enthusiasts",
    backers: 156
  }
];

export const mockUsers = [
  {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    role: "Creator",
    joinedDate: "2023-11-15",
    status: "Active",
    totalProjects: 2,
    totalBacked: 0
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Creator",
    joinedDate: "2023-12-02",
    status: "Active",
    totalProjects: 1,
    totalBacked: 3
  },
  {
    id: 3,
    name: "Michael Chen",
    email: "michael@example.com",
    role: "Creator",
    joinedDate: "2024-01-08",
    status: "Active",
    totalProjects: 1,
    totalBacked: 5
  },
  {
    id: 4,
    name: "Emily Davis",
    email: "emily@example.com",
    role: "Backer",
    joinedDate: "2023-10-22",
    status: "Active",
    totalProjects: 0,
    totalBacked: 12
  },
  {
    id: 5,
    name: "Alex Thompson",
    email: "alex@example.com",
    role: "Backer",
    joinedDate: "2024-02-14",
    status: "Banned",
    totalProjects: 0,
    totalBacked: 2
  }
];

export const mockStats = {
  totalProjects: 156,
  activeProjects: 89,
  totalFundsRaised: 1250000,
  pendingApprovals: 23,
  totalUsers: 1843,
  newUsersThisMonth: 127
};

export const mockFundingData = [
  { month: "Jan", amount: 150000 },
  { month: "Feb", amount: 180000 },
  { month: "Mar", amount: 220000 },
  { month: "Apr", amount: 195000 },
  { month: "May", amount: 285000 },
  { month: "Jun", amount: 320000 }
];

export const mockCategoryData = [
  { category: "Technology", amount: 450000, projects: 45 },
  { category: "Design", amount: 320000, projects: 38 },
  { category: "Games", amount: 280000, projects: 32 },
  { category: "Food", amount: 200000, projects: 25 },
  { category: "Art", amount: 150000, projects: 16 }
];

export const mockAdmin = {
  email: "admin@kickstarter.com",
  password: "admin123",
  name: "Admin User"
};