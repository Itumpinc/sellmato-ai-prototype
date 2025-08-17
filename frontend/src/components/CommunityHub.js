import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { toast } from 'sonner';

import { 
  MessageCircle, 
  Users, 
  Plus, 
  Crown, 
  Flame, 
  Heart, 
  Share2, 
  Send,
  UserPlus,
  Lock,
  Globe,
  TrendingUp,
  Award,
  Eye,
  Clock
} from 'lucide-react';

const CommunityHub = ({ user }) => {
  const [threads, setThreads] = useState([]);
  const [circles, setCircles] = useState([]);
  const [selectedThread, setSelectedThread] = useState(null);
  const [selectedCircle, setSelectedCircle] = useState(null);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadContent, setNewThreadContent] = useState('');
  const [newCircleName, setNewCircleName] = useState('');
  const [newCircleDescription, setNewCircleDescription] = useState('');
  const [showCreateThread, setShowCreateThread] = useState(false);
  const [showCreateCircle, setShowCreateCircle] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [replyText, setReplyText] = useState('');

  // Mock data for demonstration
  const mockThreads = [
    {
      id: 'thread1',
      title: '🔥 Q1 2025 Sales Strategies That Actually Work',
      content: 'Just hit $50K this month using these proven tactics. Here\'s what changed everything for me...',
      author: {
        name: 'Sarah Johnson',
        role: 'influencer',
        level: 15,
        avatar: 'SJ',
        isTopSeller: true,
        earnings: '$50,247'
      },
      likes: 247,
      replies: 89,
      views: 1240,
      created_at: '2025-01-17T10:30:00Z',
      isHot: true,
      replies_preview: [
        {
          id: 'reply1',
          content: 'This is gold! Tried your Instagram story technique and got 5 sales in 2 hours 🚀',
          author: { name: 'Mike Chen', avatar: 'MC' },
          created_at: '2025-01-17T11:15:00Z',
          likes: 23
        },
        {
          id: 'reply2', 
          content: 'Can you share more about the timing strategy you mentioned?',
          author: { name: 'Emma Rodriguez', avatar: 'ER' },
          created_at: '2025-01-17T11:45:00Z',
          likes: 12
        }
      ]
    },
    {
      id: 'thread2',
      title: '💎 Premium Beauty Products - What\'s Converting Best',
      content: 'Analysis of my top 10 beauty products this month. Skincare is absolutely crushing it right now...',
      author: {
        name: 'Lisa Wang',
        role: 'marketer', 
        level: 12,
        avatar: 'LW',
        isTopSeller: true,
        earnings: '$38,934'
      },
      likes: 189,
      replies: 67,
      views: 892,
      created_at: '2025-01-17T08:20:00Z',
      isHot: false
    },
    {
      id: 'thread3',
      title: '🎯 Audience Targeting: Micro vs Macro Influencers',
      content: 'After testing both approaches for 6 months, here\'s what the data shows...',
      author: {
        name: 'Alex Thompson',
        role: 'influencer',
        level: 18,
        avatar: 'AT',
        isTopSeller: true,
        earnings: '$67,123'
      },
      likes: 312,
      replies: 156,
      views: 2240,
      created_at: '2025-01-16T14:10:00Z',
      isHot: true
    }
  ];

  const mockCircles = [
    {
      id: 'circle1',
      name: 'Fitness Influencers Unite 💪',
      description: 'Community for fitness enthusiasts sharing workout gear, supplements, and motivation',
      members: 247,
      owner: {
        name: 'Mike Chen',
        avatar: 'MC'
      },
      isPrivate: false,
      category: 'Fitness',
      lastActivity: '2 hours ago',
      topMembers: [
        { name: 'Sarah J', avatar: 'SJ' },
        { name: 'Tom R', avatar: 'TR' },
        { name: 'Lisa M', avatar: 'LM' }
      ]
    },
    {
      id: 'circle2',
      name: 'Beauty & Skincare Secrets ✨',
      description: 'Exclusive circle for beauty marketers and influencers. Premium products, insider tips, and collab opportunities',
      members: 189,
      owner: {
        name: 'Emma Rodriguez',
        avatar: 'ER'
      },
      isPrivate: true,
      category: 'Beauty',
      lastActivity: '30 minutes ago',
      topMembers: [
        { name: 'Lisa W', avatar: 'LW' },
        { name: 'Maya P', avatar: 'MP' },
        { name: 'Alex K', avatar: 'AK' }
      ]
    },
    {
      id: 'circle3',
      name: 'Tech Reviewers Hub 🔥',
      description: 'Latest gadgets, exclusive previews, and honest reviews. Join the tech revolution!',
      members: 156,
      owner: {
        name: 'Alex Thompson', 
        avatar: 'AT'
      },
      isPrivate: false,
      category: 'Technology',
      lastActivity: '1 hour ago',
      topMembers: [
        { name: 'David L', avatar: 'DL' },
        { name: 'Nina S', avatar: 'NS' },
        { name: 'Chris M', avatar: 'CM' }
      ]
    }
  ];

  useEffect(() => {
    setThreads(mockThreads);
    setCircles(mockCircles);
  }, []);

  const canCreateThread = (user.level || 8) >= 10 || (user.role === 'marketer' && parseFloat(((user.total_earnings || user.earnings || '$0')).toString().replace('$', '') || '0') > 5000);

  const handleCreateThread = () => {
    if (!canCreateThread) {
      toast.error('Only top sellers (Level 10+ or $5K+ earnings) can create threads');
      return;
    }

    const newThread = {
      id: `thread${Date.now()}`,
      title: newThreadTitle,
      content: newThreadContent,
      author: {
        name: user.name,
        role: user.role,
        level: user.level || 8,
        avatar: user.name.split(' ').map(n => n[0]).join(''),
        isTopSeller: true,
        earnings: '$12,450'
      },
      likes: 0,
      replies: 0,
      views: 0,
      created_at: new Date().toISOString(),
      isHot: false,
      replies_preview: []
    };

    setThreads([newThread, ...threads]);
    setNewThreadTitle('');
    setNewThreadContent('');
    setShowCreateThread(false);
    toast.success('Thread created successfully!');
  };

  const handleCreateCircle = () => {
    const newCircle = {
      id: `circle${Date.now()}`,
      name: newCircleName,
      description: newCircleDescription,
      members: 1,
      owner: {
        name: user.name,
        avatar: user.name.split(' ').map(n => n[0]).join('')
      },
      isPrivate: false,
      category: 'General',
      lastActivity: 'Just now',
      topMembers: []
    };

    setCircles([newCircle, ...circles]);
    setNewCircleName('');
    setNewCircleDescription('');
    setShowCreateCircle(false);
    toast.success('Circle created successfully!');
  };

  const handleJoinCircle = (circleId) => {
    setCircles(circles.map(circle => 
      circle.id === circleId 
        ? { ...circle, members: circle.members + 1 }
        : circle
    ));
    toast.success('Joined circle successfully!');
  };

  const handleLikeThread = (threadId) => {
    setThreads(threads.map(thread =>
      thread.id === threadId
        ? { ...thread, likes: thread.likes + 1 }
        : thread
    ));
  };

  const handleReply = (threadId) => {
    if (!replyText.trim()) return;

    const newReply = {
      id: `reply${Date.now()}`,
      content: replyText,
      author: {
        name: user.name,
        avatar: user.name.split(' ').map(n => n[0]).join('')
      },
      created_at: new Date().toISOString(),
      likes: 0
    };

    setThreads(threads.map(thread =>
      thread.id === threadId
        ? {
            ...thread,
            replies: thread.replies + 1,
            replies_preview: [newReply, ...thread.replies_preview.slice(0, 1)]
          }
        : thread
    ));

    setReplyText('');
    toast.success('Reply posted!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 flex items-center space-x-2">
                <Users className="w-8 h-8 text-purple-600" />
                <span>Community Hub</span>
              </h1>
              <p className="text-slate-600 mt-1">Connect, share, and grow together</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Dialog open={showCreateCircle} onOpenChange={setShowCreateCircle}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Circle
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Circle</DialogTitle>
                    <DialogDescription>Build your own community for focused discussions</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="circleName">Circle Name</Label>
                      <Input
                        id="circleName"
                        value={newCircleName}
                        onChange={(e) => setNewCircleName(e.target.value)}
                        placeholder="Tech Enthusiasts Hub 🔥"
                      />
                    </div>
                    <div>
                      <Label htmlFor="circleDescription">Description</Label>
                      <Textarea
                        id="circleDescription"
                        value={newCircleDescription}
                        onChange={(e) => setNewCircleDescription(e.target.value)}
                        placeholder="What's your circle about?"
                        rows={3}
                      />
                    </div>
                    <Button onClick={handleCreateCircle} className="w-full bg-purple-600 hover:bg-purple-700">
                      Create Circle
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={showCreateThread} onOpenChange={setShowCreateThread}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    disabled={!canCreateThread}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Thread
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="flex items-center space-x-2">
                      <Crown className="w-5 h-5 text-yellow-600" />
                      <span>Create Thread (Top Sellers Only)</span>
                    </DialogTitle>
                    <DialogDescription>Share your expertise with the community</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="threadTitle">Thread Title</Label>
                      <Input
                        id="threadTitle"
                        value={newThreadTitle}
                        onChange={(e) => setNewThreadTitle(e.target.value)}
                        placeholder="🔥 My Secret to $10K Monthly Sales"
                      />
                    </div>
                    <div>
                      <Label htmlFor="threadContent">Content</Label>
                      <Textarea
                        id="threadContent"
                        value={newThreadContent}
                        onChange={(e) => setNewThreadContent(e.target.value)}
                        placeholder="Share your insights, strategies, or tips..."
                        rows={4}
                      />
                    </div>
                    <Button onClick={handleCreateThread} className="w-full">
                      Post Thread
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {!canCreateThread && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800 text-sm">
                💎 <strong>Unlock Thread Creation:</strong> Reach Level 10+ or $5K+ earnings to start threads and share your expertise!
              </p>
            </div>
          )}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="threads" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="threads">🔥 Hot Threads ({threads.length})</TabsTrigger>
            <TabsTrigger value="circles">👥 Circles ({circles.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="threads" className="space-y-6">
            <div className="space-y-4">
              {threads.map((thread) => (
                <Card key={thread.id} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:shadow-md transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-purple-100 text-purple-700 font-bold">
                          {thread.author.avatar}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-bold text-slate-900">{thread.author.name}</span>
                          <Badge className="bg-yellow-100 text-yellow-800">
                            <Crown className="w-3 h-3 mr-1" />
                            Level {thread.author.level}
                          </Badge>
                          <Badge variant="outline" className="text-green-600">
                            {thread.author.earnings}
                          </Badge>
                          {thread.isHot && (
                            <Badge className="bg-red-100 text-red-800">
                              <Flame className="w-3 h-3 mr-1" />
                              Hot
                            </Badge>
                          )}
                          <span className="text-sm text-slate-500">{new Date(thread.created_at).toLocaleDateString()}</span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 mb-3">{thread.title}</h3>
                        <p className="text-slate-700 mb-4">{thread.content}</p>

                        <div className="flex items-center space-x-6 mb-4">
                          <button 
                            onClick={() => handleLikeThread(thread.id)}
                            className="flex items-center space-x-1 text-slate-600 hover:text-red-600 transition-colors"
                          >
                            <Heart className="w-4 h-4" />
                            <span>{thread.likes}</span>
                          </button>
                          <div className="flex items-center space-x-1 text-slate-600">
                            <MessageCircle className="w-4 h-4" />
                            <span>{thread.replies}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-slate-600">
                            <Eye className="w-4 h-4" />
                            <span>{thread.views}</span>
                          </div>
                          <button className="flex items-center space-x-1 text-slate-600 hover:text-blue-600 transition-colors">
                            <Share2 className="w-4 h-4" />
                            <span>Share</span>
                          </button>
                        </div>

                        {/* Recent Replies */}
                        {thread.replies_preview.length > 0 && (
                          <div className="bg-slate-50 rounded-lg p-4 space-y-3">
                            <h4 className="text-sm font-medium text-slate-700">Recent Replies</h4>
                            {thread.replies_preview.map((reply) => (
                              <div key={reply.id} className="flex items-start space-x-3">
                                <Avatar className="w-8 h-8">
                                  <AvatarFallback className="bg-gray-100 text-gray-700 text-sm">
                                    {reply.author.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-sm font-medium">{reply.author.name}</span>
                                    <span className="text-xs text-slate-500">{new Date(reply.created_at).toLocaleDateString()}</span>
                                  </div>
                                  <p className="text-sm text-slate-700">{reply.content}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Reply Input */}
                        <div className="mt-4 flex items-center space-x-3">
                          <Input
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Add your reply..."
                            className="flex-1"
                            onKeyPress={(e) => e.key === 'Enter' && handleReply(thread.id)}
                          />
                          <Button 
                            onClick={() => handleReply(thread.id)}
                            size="sm"
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            <Send className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="circles" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {circles.map((circle) => (
                <Card key={circle.id} className="border-0 shadow-sm bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center">
                          <Users className="w-5 h-5 text-purple-600" />
                        </div>
                        {circle.isPrivate && <Lock className="w-4 h-4 text-yellow-600" />}
                      </div>
                      <Badge variant="outline" className="text-purple-600">
                        {circle.category}
                      </Badge>
                    </div>

                    <h3 className="font-bold text-slate-900 mb-2">{circle.name}</h3>
                    <p className="text-sm text-slate-600 mb-4">{circle.description}</p>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Members:</span>
                        <span className="font-medium">{circle.members.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Owner:</span>
                        <div className="flex items-center space-x-1">
                          <Avatar className="w-5 h-5">
                            <AvatarFallback className="text-xs bg-purple-100 text-purple-700">
                              {circle.owner.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{circle.owner.name}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Last Activity:</span>
                        <span className="font-medium text-green-600">{circle.lastActivity}</span>
                      </div>
                    </div>

                    {/* Top Members */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-slate-600">Top Members:</span>
                      </div>
                      <div className="flex -space-x-2">
                        {circle.topMembers.slice(0, 5).map((member, index) => (
                          <Avatar key={index} className="w-8 h-8 border-2 border-white">
                            <AvatarFallback className="bg-purple-100 text-purple-700 text-sm">
                              {member.avatar}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                        {circle.members > 5 && (
                          <div className="w-8 h-8 bg-slate-100 border-2 border-white rounded-full flex items-center justify-center">
                            <span className="text-xs font-medium text-slate-600">+{circle.members - 5}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex space-x-2 mt-6">
                      <Button 
                        onClick={() => handleJoinCircle(circle.id)}
                        className="flex-1 bg-purple-600 hover:bg-purple-700"
                        size="sm"
                      >
                        <UserPlus className="w-4 h-4 mr-1" />
                        Join
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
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

export default CommunityHub;