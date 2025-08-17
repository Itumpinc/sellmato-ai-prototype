import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { toast } from 'sonner';

// Icons
import { 
  ShoppingBag, 
  Plus, 
  Star, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package, 
  Eye, 
  EyeOff,
  Award,
  Target,
  Zap,
  Share2,
  Copy,
  Instagram,
  Twitter,
  Youtube,
  ExternalLink,
  Crown,
  Flame,
  CheckCircle
} from 'lucide-react';

const EnhancedInfluencerDashboard = ({ user, token, apiRequest }) => {
  const [dashboardData, setDashboardData] = useState(null);
  const [products, setProducts] = useState([]);
  const [myProducts, setMyProducts] = useState([]);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sellPrice, setSellPrice] = useState('');

  // Enhanced demo data
  const enhancedMetrics = {
    total_products: 5,
    total_sales: 47,
    total_earnings: 2847.50,
    conversion_rate: 12.3,
    weekly_earnings: 1245.75,
    level: 12,
    xp: 2850,
    xp_to_next_level: 3000,
    selling_power: 87,
    rank: 156,
    total_influencers: 12450,
    badges: ['first_sale', 'power_seller', 'trendsetter'],
    streak: 15
  };

  const achievements = [
    { id: 'first_sale', name: 'First Sale', description: 'Made your first sale!', icon: <Star className="w-4 h-4" />, earned: true },
    { id: 'power_seller', name: 'Power Seller', description: 'Earned $1000+ in a month', icon: <Crown className="w-4 h-4" />, earned: true },
    { id: 'trendsetter', name: 'Trendsetter', description: 'Sold in 5+ categories', icon: <Flame className="w-4 h-4" />, earned: true },
    { id: 'social_star', name: 'Social Star', description: 'Connected 3+ social accounts', icon: <Users className="w-4 h-4" />, earned: false }
  ];

  const recommendations = [
    {
      id: 'rec1',
      product_id: 'prod1',
      title: 'Smart Fitness Tracker',
      description: 'Perfect for your health & fitness audience',
      base_price: 39.99,
      estimated_earnings: 245.50,
      match_score: 94,
      trending: true,
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop&crop=center'
    },
    {
      id: 'rec2', 
      product_id: 'prod2',
      title: 'Organic Skincare Bundle',
      description: 'High demand in beauty category',
      base_price: 24.99,
      estimated_earnings: 189.75,
      match_score: 91,
      trending: false,
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop&crop=center'
    }
  ];

  useEffect(() => {
    fetchDashboardData();
    fetchProducts();
    fetchMyProducts();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const api = apiRequest(token);
      const response = await api.get('/influencer/dashboard');
      setDashboardData({...response.data, ...enhancedMetrics});
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const fetchProducts = async () => {
    try {
      const api = apiRequest(token);
      const response = await api.get('/products');
      setProducts(response.data);
      setRecommendedProducts(recommendations);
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

  const copyStorefrontLink = () => {
    const link = `https://sellmato.com/${user.bio_slug}`;
    navigator.clipboard.writeText(link);
    toast.success('Storefront link copied to clipboard!');
  };

  const shareToSocial = (platform) => {
    const link = `https://sellmato.com/${user.bio_slug}`;
    const text = `Check out my curated store on SellMato! 🛍️`;
    
    let shareUrl = '';
    switch(platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(link)}`;
        break;
      case 'instagram':
        toast.success('Link copied! Paste it in your Instagram bio or story');
        navigator.clipboard.writeText(link);
        return;
      case 'youtube':
        toast.success('Link copied! Add it to your YouTube description');
        navigator.clipboard.writeText(link);
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank');
    }
  };

  if (loading || !dashboardData) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">Loading...</div>
    </div>;
  }

  const xpProgress = (dashboardData.xp / dashboardData.xp_to_next_level) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                Welcome back, {user.name}! 👋
              </h1>
              <div className="flex items-center space-x-4">
                <p className="text-slate-600">
                  Your storefront: <button onClick={copyStorefrontLink} className="font-medium text-orange-600 hover:text-orange-700">sellmato.com/{user.bio_slug}</button>
                </p>
                <Button onClick={copyStorefrontLink} variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-1" />
                  Copy Link
                </Button>
              </div>
            </div>
            
            {/* Level & XP Display */}
            <div className="text-right">
              <div className="flex items-center space-x-3 mb-2">
                <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                  <Crown className="w-3 h-3 mr-1" />
                  Level {dashboardData.level}
                </Badge>
                <Badge variant="outline">
                  Rank #{dashboardData.rank} of {dashboardData.total_influencers.toLocaleString()}
                </Badge>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">XP Progress</span>
                  <span className="font-medium">{dashboardData.xp} / {dashboardData.xp_to_next_level}</span>
                </div>
                <Progress value={xpProgress} className="w-32" />
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Products</p>
                  <p className="text-3xl font-bold text-slate-900">{dashboardData.total_products}</p>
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
                  <p className="text-3xl font-bold text-slate-900">{dashboardData.total_sales}</p>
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
                  <p className="text-sm font-medium text-slate-600">Total Earnings</p>
                  <p className="text-3xl font-bold text-slate-900">${dashboardData.total_earnings.toFixed(2)}</p>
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
                  <p className="text-sm font-medium text-slate-600">Selling Power</p>
                  <p className="text-3xl font-bold text-slate-900">{dashboardData.selling_power}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Conversion</p>
                  <p className="text-3xl font-bold text-slate-900">{dashboardData.conversion_rate.toFixed(1)}%</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions Bar */}
        <div className="mb-8">
          <Card className="border-0 shadow-sm bg-gradient-to-r from-orange-500 to-red-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-2">Share Your Store & Earn More! 🚀</h3>
                  <p className="text-white/90">Get more visitors to boost your earnings</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Button 
                    onClick={() => shareToSocial('twitter')} 
                    variant="secondary" 
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <Twitter className="w-4 h-4 mr-1" />
                    Twitter
                  </Button>
                  <Button 
                    onClick={() => shareToSocial('instagram')} 
                    variant="secondary" 
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <Instagram className="w-4 h-4 mr-1" />
                    Instagram
                  </Button>
                  <Button 
                    onClick={() => window.open(`/storefront/${user.bio_slug}`, '_blank')} 
                    variant="secondary" 
                    size="sm"
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Preview
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="recommended" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="recommended">🔥 For You ({recommendedProducts.length})</TabsTrigger>
            <TabsTrigger value="products">Browse Products</TabsTrigger>
            <TabsTrigger value="mystore">My Store ({myProducts.length})</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="recommended" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">🔥 Recommended For You</h2>
              <p className="text-slate-600">AI-powered product picks based on your audience and performance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedProducts.map((rec) => (
                <Card key={rec.id} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all relative">
                  {rec.trending && (
                    <Badge className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white z-10">
                      <Flame className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  )}
                  <CardContent className="p-6">
                    <div className="aspect-square bg-slate-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                      <img src={rec.image} alt={rec.title} className="w-full h-full object-cover" />
                    </div>
                    
                    <h3 className="font-bold text-slate-900 mb-2">{rec.title}</h3>
                    <p className="text-sm text-slate-600 mb-3">{rec.description}</p>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-600">Match Score:</span>
                        <div className="flex items-center space-x-2">
                          <Progress value={rec.match_score} className="w-16" />
                          <span className="text-sm font-bold text-green-600">{rec.match_score}%</span>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg">
                        <div className="text-center">
                          <div className="text-lg font-bold text-green-600">${rec.estimated_earnings.toFixed(2)}</div>
                          <div className="text-xs text-green-700">Est. weekly earnings</div>
                        </div>
                      </div>
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          className="w-full mt-4 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                          onClick={() => {
                            const product = products.find(p => p.id === rec.product_id) || {
                              id: rec.product_id,
                              title: rec.title,
                              base_price: rec.base_price,
                              markup_min: 0.3,
                              markup_max: 1.5
                            };
                            setSelectedProduct(product);
                          }}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Add to Store
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Recommended Product</DialogTitle>
                          <DialogDescription>Set your selling price for this AI-recommended product</DialogDescription>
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
                <p className="text-slate-600 mb-4">Start by adding some products from the recommended or browse tabs</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">🏆 Your Achievements</h2>
              <p className="text-slate-600">Track your progress and unlock new milestones</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className={`border-0 shadow-sm transition-all ${
                  achievement.earned 
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200' 
                    : 'bg-white/70 backdrop-blur-sm'
                }`}>
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                      achievement.earned
                        ? 'bg-gradient-to-br from-orange-500 to-red-500 text-white'
                        : 'bg-slate-100 text-slate-400'
                    }`}>
                      {achievement.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 mb-2">{achievement.name}</h3>
                    <p className="text-sm text-slate-600 mb-3">{achievement.description}</p>
                    {achievement.earned ? (
                      <Badge className="bg-green-100 text-green-800">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Earned!
                      </Badge>
                    ) : (
                      <Badge variant="outline">In Progress</Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default EnhancedInfluencerDashboard;