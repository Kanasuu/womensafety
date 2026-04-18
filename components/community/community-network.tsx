'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, Users, ThumbsUp, Reply, Heart, Share2, Search, Plus, TrendingUp, Trash2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

interface Post {
  id: number
  author: string
  avatar: string
  category: string
  time: string
  title: string
  content: string
  likes: number
  replies: number
  liked: boolean
}

const STORAGE_KEY = 'safeguard_community_posts'

const defaultPosts: Post[] = [
  {
    id: 1,
    author: 'Sarah M.',
    avatar: '👩',
    category: 'Safety Tip',
    time: '2 hours ago',
    title: 'Always trust your gut feeling',
    content: 'If a situation feels off, it probably is. Don\'t worry about being polite if your safety is at risk. I always exit situations that don\'t feel right.',
    likes: 234,
    replies: 18,
    liked: false,
  },
  {
    id: 2,
    author: 'Emma & Squad',
    avatar: '👯',
    category: 'Community Event',
    time: '5 hours ago',
    title: 'Self-defense workshop this Saturday',
    content: 'We\'re organizing a beginner-friendly self-defense workshop in the park. All experience levels welcome. Bring water and wear comfortable clothes!',
    likes: 156,
    replies: 32,
    liked: false,
  },
  {
    id: 3,
    author: 'Alex',
    avatar: '🙋',
    category: 'Question',
    time: '8 hours ago',
    title: 'Best apps for staying safe?',
    content: 'Looking for recommendations on personal safety apps that work well together. What\'s everyone using?',
    likes: 89,
    replies: 24,
    liked: false,
  },
]

export function CommunityNetwork() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // New post form state
  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostContent, setNewPostContent] = useState('')
  const [newPostCategory, setNewPostCategory] = useState('Safety Tip')

  // Load posts from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        setPosts(JSON.parse(stored))
      } else {
        setPosts(defaultPosts)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPosts))
      }
    } catch {
      setPosts(defaultPosts)
    }
    setIsLoaded(true)
  }, [])

  // Save posts to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    }
  }, [posts, isLoaded])

  const handlePost = () => {
    if (!newPostContent.trim()) return

    const newPost: Post = {
      id: Date.now(),
      author: 'You',
      avatar: '🙂',
      category: newPostCategory,
      time: 'Just now',
      title: newPostTitle.trim() || 'Untitled Post',
      content: newPostContent.trim(),
      likes: 0,
      replies: 0,
      liked: false,
    }

    setPosts(prev => [newPost, ...prev])
    setNewPostTitle('')
    setNewPostContent('')
    setNewPostCategory('Safety Tip')
  }

  const deletePost = (postId: number) => {
    setPosts(prev => prev.filter(p => p.id !== postId))
  }

  const toggleLike = (postId: number) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 } : post
      )
    )
  }

  const communities = [
    { name: 'Safety Advocates', members: 1234, online: 45, icon: '🛡️' },
    { name: 'Self-Defense Enthusiasts', members: 856, online: 23, icon: '🥋' },
    { name: 'Legal Support Group', members: 642, online: 12, icon: '⚖️' },
    { name: 'Late Night Support', members: 534, online: 78, icon: '🌙' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-foreground">Community & Support Network</h2>
        <p className="text-muted-foreground">Connect, share experiences, and support each other</p>
      </div>

      {/* Create Post */}
      <Card className="border-primary/30 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-base">Share Your Thoughts & Experience</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input
            placeholder="Post title (optional)"
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
          />
          <Textarea
            placeholder="Share a safety tip, ask a question, or start a discussion..."
            className="resize-none min-h-24"
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
          />
          <div className="flex gap-2 items-center justify-between flex-wrap">
            <select
              value={newPostCategory}
              onChange={(e) => setNewPostCategory(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
            >
              <option value="Safety Tip">Safety Tip</option>
              <option value="Question">Question</option>
              <option value="Community Event">Community Event</option>
              <option value="Discussion">Discussion</option>
              <option value="Alert">Alert</option>
            </select>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => { setNewPostTitle(''); setNewPostContent(''); }}
                disabled={!newPostTitle && !newPostContent}
              >
                Cancel
              </Button>
              <Button
                className="bg-primary"
                onClick={handlePost}
                disabled={!newPostContent.trim()}
              >
                <Plus className="h-4 w-4 mr-2" />
                Post
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Communities Grid */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Featured Communities</h3>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {communities.map((community, idx) => (
            <Card key={idx} className="cursor-pointer hover:border-primary/50 transition-colors">
              <CardContent className="pt-6 space-y-3">
                <div className="text-3xl">{community.icon}</div>
                <div>
                  <p className="font-semibold text-sm">{community.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{community.members.toLocaleString()} members</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {community.online} online
                  </Badge>
                </div>
                <Button variant="outline" className="w-full text-xs">
                  Join
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex gap-2 flex-wrap">
        <div className="flex-1 min-w-48">
          <Input placeholder="Search discussions..." />
        </div>
        <Button variant="outline">All Topics</Button>
        <Button variant="outline">Safety Tips</Button>
        <Button variant="outline">Questions</Button>
        <Button variant="outline">Events</Button>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Community Posts & Discussions</h3>
        {posts.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No posts yet. Be the first to share something!
            </CardContent>
          </Card>
        )}
        {posts.map(post => (
          <Card key={post.id} className="hover:border-primary/30 transition-colors">
            <CardContent className="pt-6 space-y-4">
              {/* Post Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 flex-1">
                  <div className="text-2xl">{post.avatar}</div>
                  <div>
                    <p className="font-semibold text-sm">{post.author}</p>
                    <p className="text-xs text-muted-foreground">{post.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                  {post.author === 'You' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 h-7 w-7 p-0"
                      onClick={() => deletePost(post.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </div>

              {/* Post Content */}
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground">{post.title}</h4>
                <p className="text-sm text-foreground leading-relaxed">{post.content}</p>
              </div>

              {/* Post Actions */}
              <div className="flex gap-4 pt-2 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-2 ${post.liked ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'}`}
                  onClick={() => toggleLike(post.id)}
                >
                  <Heart className={`h-4 w-4 ${post.liked ? 'fill-current' : ''}`} />
                  <span className="text-xs">{post.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
                  <MessageCircle className="h-4 w-4" />
                  <span className="text-xs">{post.replies}</span>
                </Button>
                <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground ml-auto">
                  <Share2 className="h-4 w-4" />
                  <span className="text-xs">Share</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Community Stats */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Community Impact
          </CardTitle>
          <CardDescription>How we're making a difference together</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">12,543</p>
              <p className="text-sm text-muted-foreground mt-1">Total Members</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">2,841</p>
              <p className="text-sm text-muted-foreground mt-1">Posts This Month</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">856</p>
              <p className="text-sm text-muted-foreground mt-1">Lives Supported</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Community Guidelines */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Community Guidelines</CardTitle>
          <CardDescription>Keep our community safe and welcoming</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex gap-3">
            <div className="text-primary font-bold">✓</div>
            <p>Share experiences and support others with empathy</p>
          </div>
          <div className="flex gap-3">
            <div className="text-primary font-bold">✓</div>
            <p>Report concerning behavior to moderators immediately</p>
          </div>
          <div className="flex gap-3">
            <div className="text-primary font-bold">✓</div>
            <p>Respect privacy - don&apos;t share personal information without permission</p>
          </div>
          <div className="flex gap-3">
            <div className="text-destructive font-bold">✗</div>
            <p>No harassment, discrimination, or hate speech</p>
          </div>
          <div className="flex gap-3">
            <div className="text-destructive font-bold">✗</div>
            <p>No sharing of sensitive legal advice - refer to professionals</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
