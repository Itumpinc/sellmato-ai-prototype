import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle,
  CheckCircle,
  Package,
  BarChart3,
  Settings,
  UserCheck,
  Store
} from 'lucide-react';

const AdminDashboard = ({ token }) => {
  const [dashboardData, setDashboardData] = useState({
    totalInfluencers: 1247,
    totalProducts: 8934,
    totalSales: 156789,
    totalRevenue: 2456789.50,
    monthlyGrowth: 23.5,
    pendingApprovals: 12,
    activeSuppliers: 45,
    topPerformers: []
  });

  const stats = [
    {
      title: "Total Influencers",
      value: dashboardData.totalInfluencers.toLocaleString(),
      change: "+12%",
      icon: <Users className="w-6 h-6" />,
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      title: "Total Products", 
      value: dashboardData.totalProducts.toLocaleString(),
      change: "+8%",
      icon: <Package className="w-6 h-6" />,
      color: "text-green-600",
      bg: "bg-green-100"
    },
    {
      title: "Monthly Sales",
      value: dashboardData.totalSales.toLocaleString(),
      change: "+23%", 
      icon: <TrendingUp className="w-6 h-6" />,
      color: "text-orange-600",
      bg: "bg-orange-100"
    },
    {
      title: "Revenue",
      value: `$${dashboardData.totalRevenue.toLocaleString()}`,
      change: "+18%",
      icon: <DollarSign className="w-6 h-6" />,
      color: "text-purple-600", 
      bg: "bg-purple-100"
    }
  ];

  const recentActivities = [
    { type: "new_influencer", user: "Sarah Martinez", action: "joined the platform", time: "2 min ago" },
    { type: "sale", user: "Mike Chen", action: "made a $247 sale", time: "5 min ago" },
    { type: "product", user: "Tech Supplier Co", action: "added 15 new products", time: "12 min ago" },
    { type: "payout", user: "Emma Rodriguez", action: "received $1,234 payout", time: "18 min ago" },
    { type: "milestone", user: "Alex Johnson", action: "reached Level 10", time: "25 min ago" }
  ];

  const topInfluencers = [
    { name: "Sarah Johnson", revenue: "$15,247", growth: "+45%", level: 15, status: "active" },
    { name: "Mike Chen", revenue: "$12,891", growth: "+32%", level: 12, status: "active" },
    { name: "Emma Rodriguez", revenue: "$11,456", growth: "+28%", level: 11, status: "active" },
    { name: "Alex Thompson", revenue: "$9,834", growth: "+19%", level: 9, status: "active" },
    { name: "Lisa Wang", revenue: "$8,723", growth: "+15%", level: 8, status: "active" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
              <p className="text-slate-600 mt-1">Manage your SellMato marketplace</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                <AlertTriangle className="w-4 h-4 mr-1" />
                {dashboardData.pendingApprovals} pending approvals
              </Badge>
              <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-1">{stat.change} from last month</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center ${stat.color}`}>
                    {stat.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Tabs */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="influencers">Influencers</TabsTrigger>
                <TabsTrigger value="products">Products</TabsTrigger>
                <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5" />
                      <span>Revenue Analytics</span>
                    </CardTitle>
                    <CardDescription>Monthly revenue trends and performance metrics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <BarChart3 className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                        <p className="text-slate-600">Revenue chart visualization</p>
                        <p className="text-sm text-slate-500 mt-2">Integration with charting library needed</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest platform activities and events</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity, index) => (
                        <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-slate-50">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <div className="flex-1">
                            <p className="text-sm">
                              <span className="font-medium text-slate-900">{activity.user}</span>
                              <span className="text-slate-600"> {activity.action}</span>
                            </p>
                            <p className="text-xs text-slate-500">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="influencers" className="space-y-6">
                <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center space-x-2">
                        <Users className="w-5 h-5" />
                        <span>Top Performing Influencers</span>
                      </span>
                      <Badge variant="secondary">{topInfluencers.length} active</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topInfluencers.map((influencer, index) => (
                        <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                          <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-red-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                              {influencer.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{influencer.name}</p>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="text-xs">Level {influencer.level}</Badge>
                                <span className="text-green-600 text-sm">{influencer.growth}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-slate-900">{influencer.revenue}</p>
                            <p className="text-sm text-slate-600">30 days</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="products" className="space-y-6">
                <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Package className="w-5 h-5" />
                      <span>Product Management</span>
                    </CardTitle>
                    <CardDescription>Manage products, categories, and inventory</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">8,934</div>
                        <div className="text-sm text-green-700">Total Products</div>
                      </div>
                      <div className="text-center p-4 bg-yellow-50 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-600">247</div>
                        <div className="text-sm text-yellow-700">Pending Review</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">15</div>
                        <div className="text-sm text-blue-700">Categories</div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <Button className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Products
                      </Button>
                      <Button variant="outline">
                        <Settings className="w-4 h-4 mr-2" />
                        Manage Categories
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="suppliers" className="space-y-6">
                <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Store className="w-5 h-5" />
                      <span>Supplier Management</span>
                    </CardTitle>
                    <CardDescription>Manage supplier integrations and partnerships</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Store className="w-6 h-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-900">CJ Dropshipping</h4>
                            <p className="text-sm text-slate-600">API Integration</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                          <Button variant="outline" size="sm">Configure</Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Store className="w-6 h-6 text-gray-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-900">Syncee</h4>
                            <p className="text-sm text-slate-600">API Integration</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">Disabled</Badge>
                          <Button variant="outline" size="sm">Enable</Button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-orange-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-slate-900">Manual Marketers</h4>
                            <p className="text-sm text-slate-600">45 Active Partners</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-blue-100 text-blue-800">45 Active</Badge>
                          <Button variant="outline" size="sm">Manage</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Quick Actions */}
          <div className="space-y-6">
            <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <UserCheck className="w-4 h-4 mr-2" />
                  Approve New Influencers
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Package className="w-4 h-4 mr-2" />
                  Review Products
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  System Settings
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Generate Reports
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">System Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">API Status</span>
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Healthy
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Database</span>
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Connected
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Payment Processing</span>
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Email Service</span>
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Operational
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;