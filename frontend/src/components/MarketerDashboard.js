import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  Package, 
  Plus, 
  TrendingUp, 
  DollarSign, 
  ShoppingCart,
  Eye,
  Edit,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

const MarketerDashboard = ({ user, token }) => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    base_price: '',
    msrp: '',
    category: '',
    images: [],
    markup_min: 0.2,
    markup_max: 1.0,
    inventory: 100
  });

  // Mock data for demonstration
  const mockProducts = [
    {
      id: '1',
      title: 'Premium Wireless Headphones',
      description: 'High-quality wireless headphones with noise cancellation',
      base_price: 45.00,
      msrp: 129.99,
      category: 'Electronics',
      inventory: 50,
      markup_min: 0.3,
      markup_max: 1.5,
      is_active: true,
      total_sales: 234,
      revenue: 10530.00
    },
    {
      id: '2', 
      title: 'Eco-Friendly Water Bottle',
      description: 'Sustainable stainless steel water bottle',
      base_price: 12.99,
      msrp: 34.99,
      category: 'Lifestyle',
      inventory: 150,
      markup_min: 0.4,
      markup_max: 2.0,
      is_active: true,
      total_sales: 167,
      revenue: 2169.33
    },
    {
      id: '3',
      title: 'Organic Skincare Set',
      description: 'Complete skincare routine with organic ingredients',
      base_price: 28.50,
      msrp: 89.99,
      category: 'Beauty',
      inventory: 75,
      markup_min: 0.5,
      markup_max: 2.2,
      is_active: false,
      total_sales: 89,
      revenue: 2538.50
    }
  ];

  const mockOrders = [
    {
      id: 'ORD-001',
      product: 'Premium Wireless Headphones',
      influencer: 'Sarah Johnson',
      quantity: 2,
      total: 179.98,
      status: 'pending_fulfillment',
      created_at: '2025-01-17T10:30:00Z'
    },
    {
      id: 'ORD-002',
      product: 'Eco-Friendly Water Bottle', 
      influencer: 'Mike Chen',
      quantity: 1,
      total: 24.99,
      status: 'shipped',
      created_at: '2025-01-17T09:15:00Z',
      tracking: 'TRK123456789'
    },
    {
      id: 'ORD-003',
      product: 'Premium Wireless Headphones',
      influencer: 'Emma Rodriguez',
      quantity: 1,
      total: 89.99,
      status: 'delivered',
      created_at: '2025-01-16T14:22:00Z'
    }
  ];

  useEffect(() => {
    setProducts(mockProducts);
    setOrders(mockOrders);
  }, []);

  const stats = [
    {
      title: "Total Products",
      value: products.length,
      change: "+2 this month",
      icon: <Package className="w-6 h-6" />,
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      title: "Total Sales",
      value: products.reduce((sum, p) => sum + p.total_sales, 0),
      change: "+23% vs last month",
      icon: <TrendingUp className="w-6 h-6" />,
      color: "text-green-600", 
      bg: "bg-green-100"
    },
    {
      title: "Revenue",
      value: `$${products.reduce((sum, p) => sum + p.revenue, 0).toFixed(2)}`,
      change: "+18% vs last month",
      icon: <DollarSign className="w-6 h-6" />,
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      title: "Pending Orders",
      value: orders.filter(o => o.status === 'pending_fulfillment').length,
      change: "Requires attention",
      icon: <ShoppingCart className="w-6 h-6" />,
      color: "text-orange-600",
      bg: "bg-orange-100"
    }
  ];

  const handleAddProduct = () => {
    const product = {
      id: Date.now().toString(),
      ...newProduct,
      base_price: parseFloat(newProduct.base_price),
      msrp: parseFloat(newProduct.msrp),
      total_sales: 0,
      revenue: 0,
      is_active: true
    };
    setProducts([...products, product]);
    setNewProduct({
      title: '',
      description: '',
      base_price: '',
      msrp: '',
      category: '',
      images: [],
      markup_min: 0.2,
      markup_max: 1.0,
      inventory: 100
    });
    setShowAddProduct(false);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'pending_fulfillment':
        return <Badge className="bg-yellow-100 text-yellow-800"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'shipped':
        return <Badge className="bg-blue-100 text-blue-800"><CheckCircle className="w-3 h-3 mr-1" />Shipped</Badge>;
      case 'delivered':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Delivered</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Marketer Dashboard</h1>
              <p className="text-slate-600 mt-1">Welcome back, {user.name}!</p>
            </div>
            <Dialog open={showAddProduct} onOpenChange={setShowAddProduct}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New Product</DialogTitle>
                  <DialogDescription>Create a new product for influencers to sell</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Product Title</Label>
                    <Input
                      id="title"
                      value={newProduct.title}
                      onChange={(e) => setNewProduct({...newProduct, title: e.target.value})}
                      placeholder="Premium Wireless Headphones"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      placeholder="High-quality wireless headphones..."
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="base_price">Base Price ($)</Label>
                      <Input
                        id="base_price"
                        type="number"
                        step="0.01"
                        value={newProduct.base_price}
                        onChange={(e) => setNewProduct({...newProduct, base_price: e.target.value})}
                        placeholder="45.00"
                      />
                    </div>
                    <div>
                      <Label htmlFor="msrp">MSRP ($)</Label>
                      <Input
                        id="msrp"
                        type="number"
                        step="0.01"
                        value={newProduct.msrp}
                        onChange={(e) => setNewProduct({...newProduct, msrp: e.target.value})}
                        placeholder="129.99"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={newProduct.category}
                      onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                      placeholder="Electronics"
                    />
                  </div>
                  <Button onClick={handleAddProduct} className="w-full">
                    Add Product
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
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
                    <p className="text-sm text-slate-500 mt-1">{stat.change}</p>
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
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">My Products ({products.length})</TabsTrigger>
            <TabsTrigger value="orders">Orders ({orders.length})</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900 line-clamp-2 mb-2">{product.title}</h3>
                        <p className="text-sm text-slate-600 line-clamp-2 mb-3">{product.description}</p>
                      </div>
                      <Badge variant={product.is_active ? "default" : "secondary"} className="ml-2">
                        {product.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Base Price:</span>
                        <span className="font-medium">${product.base_price.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">MSRP:</span>
                        <span className="font-medium">${product.msrp.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Markup Range:</span>
                        <span className="font-medium">{(product.markup_min * 100)}% - {(product.markup_max * 100)}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Sales:</span>
                        <span className="font-medium text-green-600">{product.total_sales}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Revenue:</span>
                        <span className="font-medium text-green-600">${product.revenue.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2 mt-6">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {products.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">No products yet</h3>
                <p className="text-slate-600 mb-4">Start by adding your first product for influencers to sell</p>
                <Button onClick={() => setShowAddProduct(true)} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Product
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Manage and fulfill your product orders</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg bg-slate-50">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-slate-900">Order #{order.id}</h4>
                          {getStatusBadge(order.status)}
                        </div>
                        <div className="text-sm text-slate-600 space-y-1">
                          <p><strong>Product:</strong> {order.product}</p>
                          <p><strong>Influencer:</strong> {order.influencer}</p>
                          <p><strong>Quantity:</strong> {order.quantity} × ${(order.total / order.quantity).toFixed(2)}</p>
                          {order.tracking && <p><strong>Tracking:</strong> {order.tracking}</p>}
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-slate-900">${order.total.toFixed(2)}</div>
                        <div className="text-sm text-slate-500">{new Date(order.created_at).toLocaleDateString()}</div>
                        {order.status === 'pending_fulfillment' && (
                          <Button size="sm" className="mt-2 bg-orange-600 hover:bg-orange-700">
                            Fulfill Order
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {orders.length === 0 && (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">No orders yet</h3>
                <p className="text-slate-600">Orders will appear here when influencers start selling your products</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Sales Performance</CardTitle>
                  <CardDescription>Track your product sales over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="w-16 h-16 text-purple-300 mx-auto mb-4" />
                      <p className="text-slate-600">Sales chart visualization</p>
                      <p className="text-sm text-slate-500 mt-2">Integration with charting library needed</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Top Performing Products</CardTitle>
                  <CardDescription>Your best selling products this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {products
                      .sort((a, b) => b.total_sales - a.total_sales)
                      .slice(0, 5)
                      .map((product, index) => (
                        <div key={product.id} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{product.title}</p>
                              <p className="text-sm text-slate-600">{product.total_sales} sales</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-green-600">${product.revenue.toFixed(2)}</p>
                            <p className="text-sm text-slate-600">revenue</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MarketerDashboard;