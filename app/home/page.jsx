import React, { useState, useEffect } from 'react';
import { Search, User, Heart, ShoppingCart, Calendar, Clock, Tag, Share2, Facebook, Twitter, Linkedin, ChevronRight, ChevronLeft, Filter, Grid, List, Eye, MessageCircle, ArrowUp, BookOpen, TrendingUp, Award, Star } from 'lucide-react';

const LuxuryWatchesBlog = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  // Scroll to top functionality
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const blogPosts = [
    {
      id: 1,
      title: "Timeless Elegance: Unveiling The Luxury Of Watches",
      excerpt: "Discover the intricate world of luxury timepieces and what makes them truly exceptional. From Swiss craftsmanship to innovative complications.",
      author: "Olukunle Adebayo",
      date: "November 15, 2023",
      readTime: "8 min read",
      category: "Luxury",
      tags: ["Swiss", "Craftsmanship", "Heritage"],
      image: "/api/placeholder/400/250",
      views: 1250,
      comments: 23,
      featured: true
    },
    {
      id: 2,
      title: "Top 10 Affordable Watches For The Modern Professional",
      excerpt: "Style doesn't have to break the bank. Here are our top picks for professional watches that offer great value without compromising on quality.",
      author: "Kemi Johnson",
      date: "November 12, 2023",
      readTime: "6 min read",
      category: "Guide",
      tags: ["Affordable", "Professional", "Style"],
      image: "/api/placeholder/400/250",
      views: 980,
      comments: 15,
      featured: false
    },
    {
      id: 3,
      title: "The History Of Watchmaking: A Journey Through Time",
      excerpt: "From ancient sundials to modern smartwatches, explore the fascinating evolution of timekeeping and the masters who shaped the industry.",
      author: "Tunde Olatunji",
      date: "November 8, 2023",
      readTime: "12 min read",
      category: "History",
      tags: ["Heritage", "Innovation", "Craftsmen"],
      image: "/api/placeholder/400/250",
      views: 2100,
      comments: 45,
      featured: true
    },
    {
      id: 4,
      title: "Why Watches Make Timeless Gifts For Every Occasion",
      excerpt: "Whether it's a graduation, wedding, or milestone birthday, discover why a quality timepiece remains the perfect gift for life's special moments.",
      author: "Adebola Martins",
      date: "November 5, 2023",
      readTime: "5 min read",
      category: "Lifestyle",
      tags: ["Gifts", "Occasions", "Sentiment"],
      image: "/api/placeholder/400/250",
      views: 750,
      comments: 18,
      featured: false
    },
    {
      id: 5,
      title: "Understanding Watch Complications: Beyond Basic Timekeeping",
      excerpt: "Dive deep into the world of horological complications - from simple date displays to perpetual calendars and minute repeaters.",
      author: "Dr. Folake Adesanya",
      date: "November 1, 2023",
      readTime: "10 min read",
      category: "Technical",
      tags: ["Complications", "Mechanics", "Innovation"],
      image: "/api/placeholder/400/250",
      views: 1680,
      comments: 32,
      featured: false
    },
    {
      id: 6,
      title: "Caring For Your Luxury Timepiece: Maintenance Tips",
      excerpt: "Learn essential maintenance practices to keep your precious timepiece running accurately and looking pristine for generations.",
      author: "Yemi Ogundimu",
      date: "October 28, 2023",
      readTime: "7 min read",
      category: "Care",
      tags: ["Maintenance", "Care", "Longevity"],
      image: "/api/placeholder/400/250",
      views: 1320,
      comments: 28,
      featured: false
    },
    {
      id: 7,
      title: "Rolex vs Omega: A Comprehensive Comparison",
      excerpt: "Two titans of the watch industry go head-to-head. We compare heritage, craftsmanship, value, and iconic models from both brands.",
      author: "Babatunde Afolabi",
      date: "October 25, 2023",
      readTime: "15 min read",
      category: "Comparison",
      tags: ["Rolex", "Omega", "Luxury"],
      image: "/api/placeholder/400/250",
      views: 3200,
      comments: 67,
      featured: true
    },
    {
      id: 8,
      title: "The Rise of Smart Watches: Evolution or Revolution?",
      excerpt: "Exploring how smart technology is reshaping the traditional watch industry and what it means for classic timepiece enthusiasts.",
      author: "Chioma Nwankwo",
      date: "October 22, 2023",
      readTime: "9 min read",
      category: "Technology",
      tags: ["Smart Watches", "Technology", "Future"],
      image: "/api/placeholder/400/250",
      views: 2850,
      comments: 51,
      featured: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts', count: blogPosts.length },
    { id: 'luxury', name: 'Luxury', count: blogPosts.filter(p => p.category === 'Luxury').length },
    { id: 'guide', name: 'Guides', count: blogPosts.filter(p => p.category === 'Guide').length },
    { id: 'history', name: 'History', count: blogPosts.filter(p => p.category === 'History').length },
    { id: 'lifestyle', name: 'Lifestyle', count: blogPosts.filter(p => p.category === 'Lifestyle').length },
    { id: 'technical', name: 'Technical', count: blogPosts.filter(p => p.category === 'Technical').length },
    { id: 'care', name: 'Care & Maintenance', count: blogPosts.filter(p => p.category === 'Care').length }
  ];

  const featuredPosts = blogPosts.filter(post => post.featured);
  const trendingTags = ['Swiss', 'Luxury', 'Heritage', 'Craftsmanship', 'Innovation', 'Professional', 'Rolex'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category.toLowerCase() === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const currentPosts = filteredPosts.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  const BlogCard = ({ post, featured = false, index }) => (
    <article className={`group relative bg-gray-900 rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 cursor-pointer ${featured ? 'col-span-2' : ''}`}
             style={{ animationDelay: `${index * 100}ms` }}>
      {post.featured && (
        <div className="absolute top-4 left-4 z-20 bg-amber-500 text-black px-3 py-1 rounded-full text-xs font-bold">
          Featured
        </div>
      )}
      
      <div className={`relative ${featured ? 'h-80' : 'h-48'} overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 to-gray-800"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        {/* Category badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className={`px-2 py-1 rounded text-xs font-bold ${
            post.category === 'Luxury' ? 'bg-amber-500 text-black' :
            post.category === 'Guide' ? 'bg-blue-500 text-white' :
            post.category === 'History' ? 'bg-purple-500 text-white' :
            post.category === 'Technical' ? 'bg-green-500 text-white' :
            'bg-gray-500 text-white'
          }`}>
            {post.category}
          </span>
        </div>

        {/* Placeholder for watch imagery */}
        <div className="w-full h-full bg-gradient-to-br from-amber-400/20 to-transparent flex items-center justify-center">
          <div className="w-24 h-24 bg-amber-500/30 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
            <Clock className="w-10 h-10 text-amber-400" />
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-4 text-gray-400 text-sm mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{post.readTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            <span>{post.views}</span>
          </div>
        </div>
        
        <h3 className={`text-white font-bold mb-3 group-hover:text-amber-400 transition-colors ${featured ? 'text-2xl' : 'text-lg'} line-clamp-2`}>
          {post.title}
        </h3>
        
        <p className="text-gray-300 mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.slice(0, 3).map((tag, tagIndex) => (
            <span key={tagIndex} className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-xs hover:bg-amber-500 hover:text-black transition-colors cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-black" />
            </div>
            <div>
              <p className="text-white text-sm font-medium">{post.author}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-gray-400">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">{post.comments}</span>
            <Share2 className="w-4 h-4 ml-2 hover:text-amber-400 transition-colors cursor-pointer" />
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="text-2xl font-bold text-amber-500 cursor-pointer hover:scale-110 transition-transform">
                Chrono
              </div>
              <nav className="hidden md:flex gap-6">
                {['Home', 'Shop', 'Pages', 'Blog'].map((item) => (
                  <a key={item} href="#" className={`hover:text-amber-400 transition-colors relative group ${item === 'Blog' ? 'text-amber-400' : ''}`}>
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-400 group-hover:w-full transition-all duration-300"></span>
                  </a>
                ))}
              </nav>
            </div>
            
            <div className="flex items-center gap-4">
              <Search className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
              <Heart className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
              <ShoppingCart className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
              <User className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 to-black"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-amber-400 to-white bg-clip-text text-transparent">
              Watch Chronicles
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Explore the fascinating world of horology through expert insights, reviews, and timeless stories
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <input
                type="text"
                placeholder="Search articles, guides, and reviews..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-full px-6 py-4 pr-12 text-white placeholder-gray-400 focus:border-amber-500 outline-none transition-colors"
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-12">
              <Star className="w-6 h-6 text-amber-400" />
              <h2 className="text-3xl font-bold">Featured Stories</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {featuredPosts.slice(0, 3).map((post, index) => (
                <BlogCard key={post.id} post={post} featured={index === 0} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Filters and Controls */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-amber-500 text-black'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-amber-500 text-black' : 'bg-gray-800'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-amber-500 text-black' : 'bg-gray-800'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Blog Posts Grid */}
            <div className={`grid gap-8 mb-12 ${viewMode === 'grid' ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
              {currentPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 bg-gray-800 hover:bg-amber-500 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    className={`px-4 py-2 rounded transition-colors ${
                      currentPage === index + 1
                        ? 'bg-amber-500 text-black'
                        : 'bg-gray-800 hover:bg-gray-700'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
                
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 bg-gray-800 hover:bg-amber-500 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Newsletter Signup */}
            <div className="bg-gradient-to-br from-amber-900/20 to-gray-900 rounded-2xl p-6 border border-amber-500/20">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold">Stay Updated</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Get the latest watch news, reviews, and exclusive content delivered to your inbox.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-amber-500 outline-none transition-colors"
                />
                <button className="w-full bg-amber-500 hover:bg-amber-600 text-black font-semibold py-2 rounded-lg transition-colors">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-gray-900 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold">Popular Posts</h3>
              </div>
              <div className="space-y-4">
                {blogPosts.slice(0, 4).map((post, index) => (
                  <div key={post.id} className="flex gap-3 group cursor-pointer">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-400/20 to-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-amber-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium text-sm group-hover:text-amber-400 transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                      <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.views} views</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Tags */}
            <div className="bg-gray-900 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Tag className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold">Trending Tags</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-gray-800 hover:bg-amber-500 hover:text-black text-gray-300 px-3 py-1 rounded-full text-sm cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="bg-gray-900 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Filter className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl font-bold">Categories</h3>
              </div>
              <div className="space-y-2">
                {categories.slice(1).map((category) => (
                  <div
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className="flex justify-between items-center p-2 rounded cursor-pointer hover:bg-gray-800 transition-colors"
                  >
                    <span className="text-gray-300">{category.name}</span>
                    <span className="bg-amber-500 text-black px-2 py-1 rounded text-xs font-bold">
                      {category.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-amber-500 hover:bg-amber-600 text-black p-3 rounded-full shadow-lg transition-all duration-300 z-50"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 py-16 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-amber-500 mb-4">Chrono</div>
              <p className="text-gray-400 mb-4">
                Your ultimate destination for watch news, reviews, and horological insights.
              </p>
              <div className="flex gap-4">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-amber-400 cursor-pointer transition-colors">About Us</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Write for Us</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Contact</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Privacy Policy</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Categories</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Luxury Watches</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Watch Guides</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Reviews</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">History</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4">
                Subscribe to get weekly updates on the latest watch news.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:border-amber-500 outline-none transition-colors"
                />
                <button className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded font-semibold text-sm transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>© 2023 Chrono Blog. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default LuxuryWatchesBlog;