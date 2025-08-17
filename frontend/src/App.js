import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

// Import shadcn components
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Badge } from './components/ui/badge';
import { Avatar, AvatarFallback } from './components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { toast, Toaster } from 'sonner';

// Icons
import { ShoppingBag, Plus, Star, TrendingUp, Users, DollarSign, Package, Eye, EyeOff } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Auth Context
const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`${API}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(response.data);
    } catch (error) {
      localStorage.removeItem('token');
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const response = await axios.post(`${API}/auth/login`, { email, password });
    const { access_token, user: userData } = response.data;
    localStorage.setItem('token', access_token);
    setToken(access_token);
    setUser(userData);
    return userData;
  };

  const register = async (userData) => {
    const response = await axios.post(`${API}/auth/register`, userData);
    const { access_token, user: newUser } = response.data;
    localStorage.setItem('token', access_token);
    setToken(access_token);
    setUser(newUser);
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => React.useContext(AuthContext);

// API Helper
const apiRequest = (token) => {
  const instance = axios.create({
    baseURL: API,
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });
  return instance;
};

// Components
const Header = () => {
  const { user, logout } = useAuth();
  
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">SellMato</h1>
            </div>
          </div>
          
          {user && (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Avatar>
                  <AvatarFallback className="bg-orange-100 text-orange-700">
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                </div>
              </div>
              <Button variant="ghost" onClick={logout} className="text-slate-600">
                Logout
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const AuthForm = () => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'influencer'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData);
      }
      toast.success(`${isLogin ? 'Logged in' : 'Registered'} successfully!`);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold">Welcome to SellMato</CardTitle>
          <CardDescription>
            {isLogin ? 'Sign in to your account' : 'Create your influencer account'}
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required={!isLogin}
                  />
                </div>
                
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({...formData, role: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="influencer">Influencer</SelectItem>
                      <SelectItem value="marketer">Marketer</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
            
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required
              />
            </div>
            
            <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
              {loading ? 'Loading...' : (isLogin ? 'Sign In' : 'Create Account')}
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-orange-600 hover:text-orange-700"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const InfluencerDashboard = () => {
  const { user, token } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [products, setProducts] = useState([]);
  const [myProducts, setMyProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sellPrice, setSellPrice] = useState('');

  useEffect(() => {
    fetchDashboardData();
    fetchProducts();
    fetchMyProducts();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const api = apiRequest(token);
      const response = await api.get('/influencer/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const fetchProducts = async () => {
    try {
      const api = apiRequest(token);
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const fetchMyProducts = async () => {
    try {
      const api = apiRequest(token);
      const response = await api.get('/influencer/products');
      setMyProducts(response.data);
    } catch (error) {
      console.error('Failed to load my products');
    }
  };

  const addProductToStore = async () => {
    if (!selectedProduct || !sellPrice) return;
    
    try {
      const api = apiRequest(token);
      await api.post('/influencer/products', {
        product_id: selectedProduct.id,
        sell_price: parseFloat(sellPrice),
        is_visible: true
      });
      
      toast.success('Product added to your store!');
      setSelectedProduct(null);
      setSellPrice('');
      fetchMyProducts();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to add product');
    }
  };

  if (loading || !dashboardData) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">Loading...</div>
    </div>;
  }

  const metrics = dashboardData.metrics;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-slate-600">
            Your storefront: <span className="font-medium text-orange-600">sellmato.com/{user.bio_slug}</span>
          </p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Products</p>
                  <p className="text-3xl font-bold text-slate-900">{metrics.total_products}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Sales</p>
                  <p className="text-3xl font-bold text-slate-900">{metrics.total_sales}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Earnings</p>
                  <p className="text-3xl font-bold text-slate-900">${metrics.total_earnings.toFixed(2)}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Conversion</p>
                  <p className="text-3xl font-bold text-slate-900">{metrics.conversion_rate.toFixed(1)}%</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="products">Browse Products</TabsTrigger>
            <TabsTrigger value="mystore">My Store ({myProducts.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Available Products</h2>
              <Badge variant="secondary">{products.length} products</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:shadow-md transition-all">
                  <CardContent className="p-4">
                    <div className="aspect-square bg-slate-100 rounded-lg mb-4 flex items-center justify-center">
                      {product.images.length > 0 ? (
                        <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <Package className="w-12 h-12 text-slate-400" />
                      )}
                    </div>
                    <h3 className="font-medium text-slate-900 mb-2 line-clamp-2">{product.title}</h3>
                    <p className="text-sm text-slate-600 mb-3 line-clamp-2">{product.description}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Base Price:</span>
                        <span className="font-medium">${product.base_price.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Markup:</span>
                        <span className="font-medium">{(product.markup_min * 100)}% - {(product.markup_max * 100)}%</span>
                      </div>
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                          onClick={() => setSelectedProduct(product)}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add to Store
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Product to Your Store</DialogTitle>
                          <DialogDescription>Set your selling price for this product</DialogDescription>
                        </DialogHeader>
                        
                        {selectedProduct && (
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium">{selectedProduct.title}</h4>
                              <p className="text-sm text-slate-600">Base Price: ${selectedProduct.base_price.toFixed(2)}</p>
                            </div>
                            
                            <div>
                              <Label htmlFor="sellPrice">Your Selling Price</Label>
                              <Input
                                id="sellPrice"
                                type="number"
                                min={selectedProduct.base_price * (1 + selectedProduct.markup_min)}
                                max={selectedProduct.base_price * (1 + selectedProduct.markup_max)}
                                step="0.01"
                                value={sellPrice}
                                onChange={(e) => setSellPrice(e.target.value)}
                                placeholder={`$${(selectedProduct.base_price * (1 + selectedProduct.markup_min)).toFixed(2)} - $${(selectedProduct.base_price * (1 + selectedProduct.markup_max)).toFixed(2)}`}
                              />
                              <p className="text-xs text-slate-500 mt-1">
                                Allowed range: ${(selectedProduct.base_price * (1 + selectedProduct.markup_min)).toFixed(2)} - ${(selectedProduct.base_price * (1 + selectedProduct.markup_max)).toFixed(2)}
                              </p>
                            </div>
                            
                            <Button onClick={addProductToStore} className="w-full">
                              Add to Store
                            </Button>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mystore" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">My Store Products</h2>
              <Button variant="outline" onClick={() => window.open(`/storefront/${user.bio_slug}`, '_blank')}>
                <Eye className="w-4 h-4 mr-2" />
                View Storefront
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {myProducts.map(({ influencer_product, product }) => (
                <Card key={influencer_product.id} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                  <CardContent className="p-4">
                    <div className="aspect-square bg-slate-100 rounded-lg mb-4 flex items-center justify-center">
                      {product.images.length > 0 ? (
                        <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover rounded-lg" />
                      ) : (
                        <Package className="w-12 h-12 text-slate-400" />
                      )}
                    </div>
                    
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-slate-900 line-clamp-2 flex-1">{product.title}</h3>
                      <Badge variant={influencer_product.is_visible ? "default" : "secondary"} className="ml-2">
                        {influencer_product.is_visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Your Price:</span>
                        <span className="font-bold text-green-600">${influencer_product.sell_price.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">Your Profit:</span>
                        <span className="font-medium text-orange-600">
                          ${(influencer_product.sell_price - product.base_price).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {myProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">No products in your store</h3>
                <p className="text-slate-600 mb-4">Start by adding some products from the Browse Products tab</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
      
      <Toaster position="top-right" />
    </div>
  );
};

const StorefrontView = ({ slug }) => {
  const [storefront, setStorefront] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStorefront();
  }, [slug]);

  const fetchStorefront = async () => {
    try {
      const response = await axios.get(`${API}/storefront/${slug}`);
      setStorefront(response.data);
    } catch (error) {
      toast.error('Storefront not found');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">Loading storefront...</div>
    </div>;
  }

  if (!storefront) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">Storefront not found</div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="text-center">
            <Avatar className="w-20 h-20 mx-auto mb-4">
              <AvatarFallback className="bg-orange-100 text-orange-700 text-2xl">
                {storefront.influencer.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">{storefront.influencer.name}'s Store</h1>
            <p className="text-slate-600">Discover amazing products curated just for you</p>
          </div>
        </div>
      </header>

      {/* Products Grid */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {storefront.products.map(({ influencer_product, product }) => (
            <Card key={influencer_product.id} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all">
              <CardContent className="p-4">
                <div className="aspect-square bg-slate-100 rounded-lg mb-4 flex items-center justify-center">
                  {product.images.length > 0 ? (
                    <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    <Package className="w-12 h-12 text-slate-400" />
                  )}
                </div>
                <h3 className="font-medium text-slate-900 mb-2 line-clamp-2">{product.title}</h3>
                <p className="text-sm text-slate-600 mb-3 line-clamp-3">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">${influencer_product.sell_price.toFixed(2)}</span>
                  <Button size="sm" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {storefront.products.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No products available</h3>
            <p className="text-slate-600">This influencer hasn't added any products to their store yet.</p>
          </div>
        )}
      </div>
      
      <Toaster position="top-right" />
    </div>
  );
};

// Main App Component
function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">Loading...</div>
    </div>;
  }

  return (
    <Routes>
      <Route path="/storefront/:slug" element={<StorefrontView slug={window.location.pathname.split('/')[2]} />} />
      <Route path="/*" element={
        user ? (
          user.role === 'influencer' ? <InfluencerDashboard /> : <div>Other roles coming soon!</div>
        ) : (
          <AuthForm />
        )
      } />
    </Routes>
  );
}

// App with providers
export default function AppWithProviders() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  );
}