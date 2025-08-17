import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { toast } from 'sonner';

import { 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Users, 
  ShoppingBag, 
  DollarSign,
  Play,
  Square,
  Share2,
  Heart,
  MessageCircle,
  Send,
  Plus,
  Eye,
  TrendingUp,
  Zap,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  Twitch,
  Clock,
  Star,
  Gift,
  Flame
} from 'lucide-react';

const LiveSelling = ({ user, products = [] }) => {
  const [isLive, setIsLive] = useState(false);
  const [streamTitle, setStreamTitle] = useState('');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [viewers, setViewers] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [totalSales, setTotalSales] = useState(0);
  const [streamRevenue, setStreamRevenue] = useState(0);
  const [showAddProducts, setShowAddProducts] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [auctionItems, setAuctionItems] = useState([]);
  const [streamStats, setStreamStats] = useState({
    duration: 0,
    peakViewers: 0,
    totalViews: 0,
    engagement: 0
  });

  // Mock live streaming data
  const mockComments = [
    {
      id: 1,
      user: 'Sarah123',
      avatar: 'S',
      message: 'This fitness tracker looks amazing! 🔥',
      timestamp: new Date(Date.now() - 30000),
      isSuper: false
    },
    {
      id: 2,
      user: 'FitnessGuru_Mike',
      avatar: 'M',
      message: 'Just bought 2! Thanks for the demo 💪',
      timestamp: new Date(Date.now() - 45000),
      isSuper: true
    },
    {
      id: 3,
      user: 'HealthyLiving_Emma',
      avatar: 'E',
      message: 'Can you show the heart rate feature again?',
      timestamp: new Date(Date.now() - 60000),
      isSuper: false
    }
  ];

  const platforms = [
    { id: 'instagram', name: 'Instagram Live', icon: <Instagram className="w-4 h-4" />, color: 'bg-pink-500' },
    { id: 'youtube', name: 'YouTube Live', icon: <Youtube className="w-4 h-4" />, color: 'bg-red-500' },
    { id: 'tiktok', name: 'TikTok Live', icon: <Video className="w-4 h-4" />, color: 'bg-black' },
    { id: 'twitter', name: 'Twitter Spaces', icon: <Twitter className="w-4 h-4" />, color: 'bg-blue-500' },
    { id: 'facebook', name: 'Facebook Live', icon: <Facebook className="w-4 h-4" />, color: 'bg-blue-600' },
    { id: 'twitch', name: 'Twitch', icon: <Twitch className="w-4 h-4" />, color: 'bg-purple-600' }
  ];

  const mockAuctionItems = [
    {
      id: 'auction1',
      product: {
        id: 'prod1',
        title: 'Smart Fitness Tracker Pro',
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop&crop=center',
        basePrice: 49.99
      },
      currentBid: 35.99,
      highestBidder: 'FitnessFan2024',
      timeLeft: 180, // seconds
      totalBids: 12,
      isActive: true
    },
    {
      id: 'auction2',
      product: {
        id: 'prod2',
        title: 'Wireless Bluetooth Earbuds',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop&crop=center',
        basePrice: 29.99
      },
      currentBid: 22.50,
      highestBidder: 'MusicLover99',
      timeLeft: 420,
      totalBids: 8,
      isActive: true
    }
  ];

  useEffect(() => {
    setComments(mockComments);
    setAuctionItems(mockAuctionItems);
    
    // Simulate live stream activity
    if (isLive) {
      const interval = setInterval(() => {
        // Update viewers count
        setViewers(prev => Math.max(1, prev + Math.floor(Math.random() * 10) - 3));
        
        // Update stream duration
        setStreamStats(prev => ({
          ...prev,
          duration: prev.duration + 1,
          totalViews: prev.totalViews + Math.floor(Math.random() * 3),
          engagement: Math.min(100, prev.engagement + Math.random() * 2)
        }));

        // Add random comment
        if (Math.random() > 0.7) {
          const randomUser = `User${Math.floor(Math.random() * 1000)}`;
          const messages = [
            'This is awesome! 🔥',
            'Just placed an order!',
            'How much is shipping?',
            'Love this product!',
            'When will you go live again?',
            'Amazing quality! 💎'
          ];
          
          const newComment = {
            id: Date.now(),
            user: randomUser,
            avatar: randomUser[0],
            message: messages[Math.floor(Math.random() * messages.length)],
            timestamp: new Date(),
            isSuper: Math.random() > 0.8
          };
          
          setComments(prev => [newComment, ...prev.slice(0, 19)]);
        }

        // Update auction timers
        setAuctionItems(prev => prev.map(item => ({
          ...item,
          timeLeft: Math.max(0, item.timeLeft - 1),
          currentBid: item.timeLeft > 0 && Math.random() > 0.9 
            ? item.currentBid + (Math.random() * 5) 
            : item.currentBid,
          totalBids: item.timeLeft > 0 && Math.random() > 0.9 
            ? item.totalBids + 1 
            : item.totalBids
        })));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isLive]);

  const startStream = () => {
    if (!streamTitle) {
      toast.error('Please enter a stream title');
      return;
    }
    if (selectedPlatforms.length === 0) {
      toast.error('Please select at least one platform');
      return;
    }

    setIsLive(true);
    setViewers(Math.floor(Math.random() * 50) + 10);
    setStreamStats({
      duration: 0,
      peakViewers: 0,
      totalViews: Math.floor(Math.random() * 100) + 20,
      engagement: Math.floor(Math.random() * 30) + 10
    });
    toast.success(`Live stream started on ${selectedPlatforms.length} platform(s)!`);
  };

  const endStream = () => {
    setIsLive(false);
    setViewers(0);
    toast.success(`Stream ended! Revenue: $${streamRevenue.toFixed(2)}`);
  };

  const addProductToStream = (product) => {
    if (selectedProducts.find(p => p.id === product.id)) {
      toast.error('Product already added to stream');
      return;
    }
    setSelectedProducts([...selectedProducts, product]);
    toast.success('Product added to stream!');
    setShowAddProducts(false);
  };

  const startAuction = (product) => {
    const newAuction = {
      id: `auction${Date.now()}`,
      product,
      currentBid: product.base_price * 0.7,
      highestBidder: null,
      timeLeft: 300, // 5 minutes
      totalBids: 0,
      isActive: true
    };
    setAuctionItems([newAuction, ...auctionItems]);
    toast.success('Auction started!');
  };

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      user: user.name,
      avatar: user.name.charAt(0),
      message: newComment,
      timestamp: new Date(),
      isSuper: false
    };

    setComments([comment, ...comments.slice(0, 19)]);
    setNewComment('');
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center space-x-2">
                <Video className="w-8 h-8 text-red-600" />
                <span>Live Selling Studio</span>
                {isLive && (
                  <Badge className="bg-red-500 text-white animate-pulse ml-4">
                    <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                    LIVE
                  </Badge>
                )}
              </h1>
              <p className="text-slate-600 mt-1">Stream to all platforms simultaneously and sell in real-time</p>
            </div>
            
            {!isLive ? (
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600">
                    <Play className="w-4 h-4 mr-2" />
                    Start Live Stream
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Start Live Stream</DialogTitle>
                    <DialogDescription>Configure your multi-platform live selling session</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="streamTitle">Stream Title</Label>
                      <Input
                        id="streamTitle"
                        value={streamTitle}
                        onChange={(e) => setStreamTitle(e.target.value)}
                        placeholder="🔥 Flash Sale: 50% Off Everything!"
                      />
                    </div>
                    
                    <div>
                      <Label>Select Platforms</Label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {platforms.map((platform) => (
                          <Button
                            key={platform.id}
                            variant={selectedPlatforms.includes(platform.id) ? "default" : "outline"}
                            size="sm"
                            onClick={() => {
                              if (selectedPlatforms.includes(platform.id)) {
                                setSelectedPlatforms(selectedPlatforms.filter(p => p !== platform.id));
                              } else {
                                setSelectedPlatforms([...selectedPlatforms, platform.id]);
                              }
                            }}
                            className="justify-start"
                          >
                            {platform.icon}
                            <span className="ml-2 text-xs">{platform.name}</span>
                          </Button>
                        ))}
                      </div>
                    </div>
                    
                    <Button onClick={startStream} className="w-full bg-red-600 hover:bg-red-700">
                      <Video className="w-4 h-4 mr-2" />
                      Go Live on {selectedPlatforms.length} Platform(s)
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            ) : (
              <Button onClick={endStream} variant="destructive">
                <Square className="w-4 h-4 mr-2" />
                End Stream
              </Button>
            )}
          </div>
        </div>

        {/* Live Stream Interface */}
        {isLive ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Stream Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Video Feed */}
              <Card className="border-0 shadow-lg bg-black text-white">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center relative">
                    <div className="text-center">
                      <Video className="w-16 h-16 text-white/50 mx-auto mb-4" />
                      <p className="text-white/70">Live Camera Feed</p>
                      <p className="text-sm text-white/50 mt-2">Streaming to {selectedPlatforms.length} platforms</p>
                    </div>
                    
                    {/* Live Overlay */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-red-500 text-white">
                        <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                        LIVE
                      </Badge>
                    </div>
                    
                    <div className="absolute top-4 right-4 flex items-center space-x-2">
                      <Badge variant="secondary" className="bg-black/50 text-white">
                        <Eye className="w-3 h-3 mr-1" />
                        {viewers.toLocaleString()}
                      </Badge>
                      <Badge variant="secondary" className="bg-black/50 text-white">
                        <Clock className="w-3 h-3 mr-1" />
                        {formatDuration(streamStats.duration)}
                      </Badge>
                    </div>

                    {/* Stream Controls */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
                      <Button size="sm" variant="secondary" className="bg-black/50 hover:bg-black/70 text-white">
                        <Mic className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="bg-black/50 hover:bg-black/70 text-white">
                        <Video className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="secondary" className="bg-black/50 hover:bg-black/70 text-white">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Stream Products */}
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <ShoppingBag className="w-5 h-5" />
                      <span>Stream Products ({selectedProducts.length})</span>
                    </CardTitle>
                    <Dialog open={showAddProducts} onOpenChange={setShowAddProducts}>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Plus className="w-4 h-4 mr-1" />
                          Add Products
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Products to Stream</DialogTitle>
                        </DialogHeader>
                        <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
                          {products.map((product) => (
                            <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                                  <ShoppingBag className="w-6 h-6 text-slate-400" />
                                </div>
                                <div>
                                  <p className="font-medium">{product.title}</p>
                                  <p className="text-sm text-slate-600">${product.base_price}</p>
                                </div>
                              </div>
                              <Button size="sm" onClick={() => addProductToStream(product)}>
                                Add
                              </Button>
                            </div>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedProducts.map((product) => (
                      <div key={product.id} className="bg-slate-50 rounded-lg p-4">
                        <div className="aspect-square bg-slate-100 rounded-lg mb-3 flex items-center justify-center">
                          {product.images?.length > 0 ? (
                            <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover rounded-lg" />
                          ) : (
                            <ShoppingBag className="w-8 h-8 text-slate-400" />
                          )}
                        </div>
                        <h4 className="font-medium text-sm mb-2">{product.title}</h4>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-green-600">${product.base_price}</span>
                          <Button size="sm" onClick={() => startAuction(product)} className="bg-orange-600 hover:bg-orange-700">
                            <Zap className="w-3 h-3 mr-1" />
                            Auction
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Live Auctions */}
              {auctionItems.length > 0 && (
                <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Flame className="w-5 h-5 text-orange-600" />
                      <span>Live Auctions</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {auctionItems.filter(item => item.isActive).map((item) => (
                        <div key={item.id} className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg border border-orange-200">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 rounded-lg overflow-hidden">
                                <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <h4 className="font-medium">{item.product.title}</h4>
                                <p className="text-sm text-slate-600">{item.totalBids} bids</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600">${item.currentBid.toFixed(2)}</div>
                              <div className="text-sm text-slate-600">
                                {item.timeLeft > 0 ? `${formatTime(item.timeLeft)} left` : 'Ended'}
                              </div>
                            </div>
                          </div>
                          {item.timeLeft > 0 && (
                            <Progress value={(300 - item.timeLeft) / 300 * 100} className="mt-3" />
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Stream Stats */}
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Stream Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Current Viewers:</span>
                    <span className="font-bold text-red-600">{viewers.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Duration:</span>
                    <span className="font-bold">{formatDuration(streamStats.duration)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Total Views:</span>
                    <span className="font-bold">{streamStats.totalViews.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Engagement:</span>
                    <span className="font-bold text-green-600">{streamStats.engagement.toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Stream Revenue:</span>
                    <span className="font-bold text-green-600">${streamRevenue.toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Platforms */}
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Streaming To</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedPlatforms.map(platformId => {
                      const platform = platforms.find(p => p.id === platformId);
                      return (
                        <div key={platformId} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className={`w-6 h-6 ${platform.color} rounded flex items-center justify-center text-white`}>
                              {platform.icon}
                            </div>
                            <span className="font-medium">{platform.name}</span>
                          </div>
                          <Badge className="bg-green-100 text-green-800">
                            <div className="w-2 h-2 bg-green-600 rounded-full mr-1 animate-pulse"></div>
                            Live
                          </Badge>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Live Chat */}
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center space-x-2">
                    <MessageCircle className="w-5 h-5" />
                    <span>Live Chat</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className={`p-2 rounded-lg ${comment.isSuper ? 'bg-yellow-50 border border-yellow-200' : 'bg-slate-50'}`}>
                        <div className="flex items-start space-x-2">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="text-xs bg-purple-100 text-purple-700">
                              {comment.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <span className="font-medium text-sm">{comment.user}</span>
                              {comment.isSuper && (
                                <Badge className="bg-yellow-500 text-white text-xs">
                                  <Star className="w-2 h-2 mr-1" />
                                  Super
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-slate-700">{comment.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Input
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Say something..."
                      className="flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && addComment()}
                    />
                    <Button size="sm" onClick={addComment}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          /* Setup Mode */
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Video className="w-12 h-12 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Ready to Go Live?</h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Start your multi-platform live selling session and engage with your audience in real-time.
              Add products, run auctions, and boost your sales instantly!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold mb-2">Multi-Platform Streaming</h3>
                  <p className="text-sm text-slate-600">Stream to Instagram, YouTube, TikTok, and more simultaneously</p>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-bold mb-2">Live Auctions</h3>
                  <p className="text-sm text-slate-600">Create excitement with real-time bidding and time-limited offers</p>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-sm bg-white/70 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-bold mb-2">Real-Time Analytics</h3>
                  <p className="text-sm text-slate-600">Track viewers, engagement, and sales as they happen</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveSelling;