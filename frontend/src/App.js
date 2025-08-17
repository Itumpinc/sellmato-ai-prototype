import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

// Import components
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

// Import page components
import LandingPage from './components/LandingPage';
import AdminDashboard from './components/AdminDashboard';
import MarketerDashboard from './components/MarketerDashboard';
import EnhancedInfluencerDashboard from './components/EnhancedInfluencerDashboard';
import CommunityHub from './components/CommunityHub';
import LiveSelling from './components/LiveSelling';

// Icons
import { ShoppingBag, Plus, Star, TrendingUp, Users, DollarSign, Package, Eye, EyeOff, Video, MessageCircle } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Auth Context
const AuthContext = React.createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);
  const [showLanding, setShowLanding] = useState(!localStorage.getItem('token'));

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
      setShowLanding(false);
    } catch (error) {
      localStorage.removeItem('token');
      setToken(null);
      setShowLanding(true);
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
    setShowLanding(false);
    return userData;
  };

  const register = async (userData) => {
    const response = await axios.post(`${API}/auth/register`, userData);
    const { access_token, user: newUser } = response.data;
    localStorage.setItem('token', access_token);
    setToken(access_token);
    setUser(newUser);
    setShowLanding(false);
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setShowLanding(true);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, loading, showLanding, setShowLanding }}>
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
const EnhancedHeader = ({ currentPage, setCurrentPage }) => {
  const { user, logout } = useAuth();
  
  const navigationItems = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: <TrendingUp className="w-4 h-4" />,
      roles: ['influencer', 'admin', 'marketer']
    },
    { 
      id: 'community', 
      label: 'Community', 
      icon: <Users className="w-4 h-4" />,
      roles: ['influencer', 'marketer']
    },
    { 
      id: 'live-selling', 
      label: 'Live Selling', 
      icon: <Video className="w-4 h-4" />,
      roles: ['influencer', 'marketer']
    }
  ];

  const availableItems = navigationItems.filter(item => item.roles.includes(user.role));
  
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">SellMato</h1>
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {availableItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'bg-orange-100 text-orange-700'
                      : 'text-slate-600 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
          
          {user && (
            <div className="flex items-center space-x-4">
              {/* Live Status */}
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-600">Online</span>
              </div>
              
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
        
        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-slate-200 py-2">
          <div className="flex items-center space-x-1 overflow-x-auto">
            {availableItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  currentPage === item.id
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-slate-600 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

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
            {isLogin ? 'Sign in to your account' : 'Create your account'}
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
  const { user, loading, showLanding, setShowLanding } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [products, setProducts] = useState([]);

  // Fetch products for live selling
  useEffect(() => {
    const fetchProducts = async () => {
      if (user && localStorage.getItem('token')) {
        try {
          const api = apiRequest(localStorage.getItem('token'));
          const response = await api.get('/products');
          setProducts(response.data);
        } catch (error) {
          console.error('Failed to load products');
        }
      }
    };
    
    fetchProducts();
  }, [user]);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">Loading...</div>
    </div>;
  }

  const renderContent = () => {
    if (!user) return null;
    
    switch (currentPage) {
      case 'community':
        return <CommunityHub user={user} />;
      case 'live-selling':
        return <LiveSelling user={user} products={products} />;
      case 'dashboard':
      default:
        if (user.role === 'influencer') {
          return <EnhancedInfluencerDashboard user={user} token={localStorage.getItem('token')} apiRequest={apiRequest} />;
        } else if (user.role === 'admin') {
          return <AdminDashboard user={user} token={localStorage.getItem('token')} />;
        } else if (user.role === 'marketer') {
          return <MarketerDashboard user={user} token={localStorage.getItem('token')} />;
        }
        return <div>Role not supported yet!</div>;
    }
  };

  return (
    <Routes>
      <Route path="/storefront/:slug" element={<StorefrontView slug={window.location.pathname.split('/')[2]} />} />
      <Route path="/*" element={
        showLanding ? (
          <LandingPage onGetStarted={() => setShowLanding(false)} />
        ) : user ? (
          <div>
            <EnhancedHeader currentPage={currentPage} setCurrentPage={setCurrentPage} />
            {renderContent()}
          </div>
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
        <Toaster position="top-right" />
      </AuthProvider>
    </BrowserRouter>
  );
}