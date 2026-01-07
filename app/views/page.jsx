import React, { useState, useEffect } from 'react';
import { 
  Search, User, Heart, ShoppingCart, Calendar, Clock, Tag, Share2, 
  Facebook, Twitter, Linkedin, Instagram, ChevronLeft, ChevronRight, 
  Eye, MessageCircle, ThumbsUp, Bookmark, Copy, Link, ArrowUp, 
  Quote, Star, Award, Shield, CheckCircle, Play, Pause, Volume2,
  VolumeX, MoreVertical, Flag, Edit, Trash2, Reply
} from 'lucide-react';

const BlogDetailPage = () => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [fontSize, setFontSize] = useState('medium');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSection, setCurrentSection] = useState('');

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min((scrolled / maxHeight) * 100, 100);
      
      setReadingProgress(progress);
      setShowScrollTop(scrolled > 500);

      // Update current section
      const sections = document.querySelectorAll('[data-section]');
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setCurrentSection(section.getAttribute('data-section'));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = async (platform) => {
    const url = window.location.href;
    const title = "Timeless Elegance: Unveiling The Luxury Of Watches";
    
    if (platform === 'copy') {
      try {
        await navigator.clipboard.writeText(url);
        // Show toast notification
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
    }
    setShowShareMenu(false);
  };

  // Sample article data
  const article = {
    id: 1,
    title: "Timeless Elegance: Unveiling The Luxury Of Watches",
    subtitle: "A deep dive into the world of haute horlogerie and what makes these timepieces truly exceptional",
    author: {
      name: "Olukunle Adebayo",
      bio: "Master Horologist with 20+ years of experience in Swiss watchmaking",
      avatar: "/api/placeholder/60/60",
      expertise: "Swiss Craftsmanship",
      social: {
        twitter: "@olukunle_watches",
        linkedin: "olukunle-adebayo"
      }
    },
    publishDate: "November 15, 2023",
    readTime: "12 min read",
    category: "Luxury",
    tags: ["Swiss", "Craftsmanship", "Heritage", "Luxury", "Horology"],
    featuredImage: "/api/placeholder/1200/600",
    views: 2847,
    likes: 156,
    comments: 23,
    bookmarks: 89,
    estimatedValue: "₦15M - ₦50M"
  };

  const relatedArticles = [
    {
      id: 2,
      title: "The Art of Swiss Watchmaking: A Century of Excellence",
      author: "Kemi Johnson",
      date: "November 10, 2023",
      readTime: "8 min read",
      category: "Heritage",
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      title: "Investment Grade Timepieces: What Makes a Watch Valuable",
      author: "Tunde Martins",
      date: "November 8, 2023",
      readTime: "10 min read",
      category: "Investment",
      image: "/api/placeholder/300/200"
    },
    {
      id: 4,
      title: "Complications Explained: Beyond Simple Timekeeping",
      author: "Dr. Folake Adesanya",
      date: "November 5, 2023",
      readTime: "15 min read",
      category: "Technical",
      image: "/api/placeholder/300/200"
    }
  ];

  const comments = [
    {
      id: 1,
      author: "Adebayo Martins",
      avatar: "/api/placeholder/40/40",
      date: "2 hours ago",
      content: "Exceptional article! As a watch collector myself, I really appreciate the depth of analysis on the craftsmanship aspects. The section on movement complications was particularly enlightening.",
      likes: 12,
      replies: [
        {
          id: 11,
          author: "Olukunle Adebayo",
          avatar: "/api/placeholder/40/40",
          date: "1 hour ago",
          content: "Thank you, Adebayo! I'm glad you found the complications section helpful. That's always been my favorite aspect of haute horlogerie.",
          likes: 5,
          isAuthor: true
        }
      ]
    },
    {
      id: 2,
      author: "Kemi Olatunji", 
      avatar: "/api/placeholder/40/40",
      date: "5 hours ago",
      content: "This is exactly the kind of educational content I love to see. The historical context really helps understand why these pieces command such respect in the industry.",
      likes: 8,
      replies: []
    }
  ];

  const tableOfContents = [
    { id: 'introduction', title: 'Introduction to Luxury Timepieces', level: 1 },
    { id: 'heritage', title: 'The Heritage of Swiss Craftsmanship', level: 1 },
    { id: 'materials', title: 'Premium Materials and Their Significance', level: 2 },
    { id: 'movements', title: 'Understanding Watch Movements', level: 1 },
    { id: 'complications', title: 'Horological Complications', level: 2 },
    { id: 'investment', title: 'Investment Perspective', level: 1 },
    { id: 'conclusion', title: 'Conclusion', level: 1 }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-amber-500 to-amber-600 transition-all duration-300"
          style={{ width: `${readingProgress}%` }}
        ></div>
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-black/90 backdrop-blur-md border-b border-gray-800 mt-1">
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
              {/* Font Size Controls */}
              <div className="hidden md:flex items-center gap-2 bg-gray-800 rounded-lg p-1">
                <button 
                  onClick={() => setFontSize('small')}
                  className={`px-2 py-1 rounded text-xs ${fontSize === 'small' ? 'bg-amber-500 text-black' : 'text-gray-300'}`}
                >
                  A
                </button>
                <button 
                  onClick={() => setFontSize('medium')}
                  className={`px-2 py-1 rounded text-sm ${fontSize === 'medium' ? 'bg-amber-500 text-black' : 'text-gray-300'}`}
                >
                  A
                </button>
                <button 
                  onClick={() => setFontSize('large')}
                  className={`px-2 py-1 rounded text-base ${fontSize === 'large' ? 'bg-amber-500 text-black' : 'text-gray-300'}`}
                >
                  A
                </button>
              </div>
              
              <Search className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
              <Heart className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
              <ShoppingCart className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
              <User className="w-5 h-5 cursor-pointer hover:text-amber-400 transition-colors" />
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <main className="pt-20">
        {/* Hero Section */}
        <article className="max-w-4xl mx-auto px-4 py-12">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8">
            <a href="#" className="hover:text-amber-400 transition-colors">Blog</a>
            <ChevronRight className="w-4 h-4" />
            <a href="#" className="hover:text-amber-400 transition-colors">{article.category}</a>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">Current Article</span>
          </nav>

          {/* Article Header */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                {article.category}
              </span>
              <div className="flex items-center gap-4 text-gray-400 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{article.publishDate}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{article.readTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{article.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>

            <h1 className={`font-bold mb-4 bg-gradient-to-r from-white via-amber-400 to-white bg-clip-text text-transparent leading-tight ${
              fontSize === 'small' ? 'text-3xl md:text-4xl' :
              fontSize === 'large' ? 'text-5xl md:text-6xl' :
              'text-4xl md:text-5xl'
            }`}>
              {article.title}
            </h1>

            <p className={`text-gray-300 mb-8 leading-relaxed ${
              fontSize === 'small' ? 'text-lg' :
              fontSize === 'large' ? 'text-2xl' :
              'text-xl'
            }`}>
              {article.subtitle}
            </p>

            {/* Author Info */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{article.author.name}</h3>
                  <p className="text-gray-400 text-sm">{article.author.expertise}</p>
                  <p className="text-gray-500 text-sm">{article.author.bio}</p>
                </div>
              </div>

              {/* Social Actions */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
                    isLiked ? 'bg-red-600 border-red-600 text-white' : 'border-gray-600 hover:border-red-600'
                  }`}
                >
                  <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{article.likes + (isLiked ? 1 : 0)}</span>
                </button>

                <button 
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`p-2 rounded-lg border transition-all ${
                    isBookmarked ? 'bg-amber-600 border-amber-600 text-black' : 'border-gray-600 hover:border-amber-600'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>

                <div className="relative">
                  <button 
                    onClick={() => setShowShareMenu(!showShareMenu)}
                    className="p-2 rounded-lg border border-gray-600 hover:border-amber-600 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  
                  {showShareMenu && (
                    <div className="absolute right-0 top-12 bg-gray-800 border border-gray-700 rounded-lg p-2 min-w-48 z-20">
                      <button 
                        onClick={() => handleShare('copy')}
                        className="w-full flex items-center gap-3 p-2 hover:bg-gray-700 rounded text-left"
                      >
                        <Copy className="w-4 h-4" />
                        Copy Link
                      </button>
                      <button 
                        onClick={() => handleShare('twitter')}
                        className="w-full flex items-center gap-3 p-2 hover:bg-gray-700 rounded text-left"
                      >
                        <Twitter className="w-4 h-4" />
                        Twitter
                      </button>
                      <button 
                        onClick={() => handleShare('facebook')}
                        className="w-full flex items-center gap-3 p-2 hover:bg-gray-700 rounded text-left"
                      >
                        <Facebook className="w-4 h-4" />
                        Facebook
                      </button>
                      <button 
                        onClick={() => handleShare('linkedin')}
                        className="w-full flex items-center gap-3 p-2 hover:bg-gray-700 rounded text-left"
                      >
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative mb-12 rounded-2xl overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-amber-900/30 to-gray-800 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-16 h-16 text-black" />
                </div>
                <p className="text-gray-400">Premium Watch Collection</p>
                <p className="text-amber-400 font-semibold">{article.estimatedValue}</p>
              </div>
            </div>
            
            {/* Audio Controls */}
            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md rounded-lg p-3 flex items-center gap-3">
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 bg-amber-500 hover:bg-amber-600 rounded-full flex items-center justify-center text-black transition-colors"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
              </button>
              <div className="text-white">
                <p className="text-sm font-medium">Listen to Article</p>
                <p className="text-xs text-gray-400">AI Generated Audio</p>
              </div>
              <button className="p-2 hover:bg-white/10 rounded">
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Article Body */}
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Table of Contents - Sidebar */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <div className="sticky top-24 bg-gray-900 rounded-xl p-6 border border-gray-800">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Tag className="w-5 h-5 text-amber-400" />
                  Table of Contents
                </h3>
                <nav className="space-y-2">
                  {tableOfContents.map((item) => (
                    <a 
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block text-sm hover:text-amber-400 transition-colors ${
                        currentSection === item.id ? 'text-amber-400 font-medium' : 'text-gray-400'
                      } ${item.level === 2 ? 'ml-4' : ''}`}
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
                
                {/* Tags */}
                <div className="mt-8">
                  <h4 className="font-semibold mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="bg-gray-800 hover:bg-amber-500 hover:text-black text-gray-300 px-3 py-1 rounded-full text-sm cursor-pointer transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className={`prose prose-invert max-w-none ${
                fontSize === 'small' ? 'prose-sm' :
                fontSize === 'large' ? 'prose-lg' :
                'prose-base'
              }`}>
                
                {/* Introduction */}
                <section data-section="introduction" className="mb-12">
                  <h2 id="introduction" className="text-3xl font-bold mb-6 text-amber-400">
                    Introduction to Luxury Timepieces
                  </h2>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    In the world of luxury goods, few items command the same reverence and admiration as a meticulously crafted timepiece. 
                    These mechanical marvels represent more than mere instruments for tracking time; they are tangible expressions of 
                    centuries-old traditions, artistic excellence, and engineering precision that have been passed down through generations 
                    of master craftsmen.
                  </p>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    The appeal of luxury watches transcends their functional purpose. They serve as status symbols, investment pieces, 
                    and intimate companions that mark life's most significant moments. From the boardroom to black-tie events, 
                    a prestigious timepiece speaks volumes about its wearer's appreciation for quality, craftsmanship, and timeless elegance.
                  </p>

                  {/* Quote */}
                  <blockquote className="border-l-4 border-amber-500 pl-6 py-4 my-8 bg-gray-900/50 rounded-r-lg">
                    <Quote className="w-8 h-8 text-amber-400 mb-3" />
                    <p className="text-xl italic text-gray-200 mb-3">
                      "A watch is not just about telling time. It's about telling your story, your values, and your appreciation for the finer things in life."
                    </p>
                    <footer className="text-gray-400">— Philippe Dufour, Master Watchmaker</footer>
                  </blockquote>
                </section>

                {/* Heritage Section */}
                <section data-section="heritage" className="mb-12">
                  <h2 id="heritage" className="text-3xl font-bold mb-6 text-amber-400">
                    The Heritage of Swiss Craftsmanship
                  </h2>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Switzerland's dominance in luxury watchmaking didn't happen overnight. It's the result of centuries of innovation, 
                    dedication to precision, and an unwavering commitment to excellence that has become synonymous with Swiss-made products. 
                    The journey began in the 16th century when French Huguenot refugees brought their clockmaking skills to Geneva, 
                    laying the foundation for what would become the world's most prestigious watchmaking industry.
                  </p>

                  <div className="grid md:grid-cols-2 gap-8 my-8">
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                      <div className="flex items-center gap-3 mb-4">
                        <Award className="w-6 h-6 text-amber-400" />
                        <h3 className="text-xl font-bold">Precision Standards</h3>
                      </div>
                      <p className="text-gray-300 text-sm">
                        Swiss watches must meet strict accuracy standards, with chronometer-certified pieces 
                        maintaining precision within -4/+6 seconds per day.
                      </p>
                    </div>
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-6 h-6 text-amber-400" />
                        <h3 className="text-xl font-bold">Swiss Made Guarantee</h3>
                      </div>
                      <p className="text-gray-300 text-sm">
                        To carry the "Swiss Made" label, at least 60% of manufacturing costs must occur in Switzerland, 
                        ensuring authentic Swiss quality.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Materials Section */}
                <section data-section="materials" className="mb-12">
                  <h3 id="materials" className="text-2xl font-bold mb-6 text-amber-300">
                    Premium Materials and Their Significance
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    The choice of materials in luxury watchmaking is never arbitrary. Each component, from the case to the smallest screw, 
                    is selected for its specific properties and contribution to the watch's overall performance, durability, and aesthetic appeal.
                  </p>

                  <div className="space-y-6">
                    <div className="bg-gradient-to-r from-yellow-900/20 to-transparent p-6 rounded-xl border-l-4 border-amber-500">
                      <h4 className="text-xl font-semibold mb-3 text-amber-400">Precious Metals</h4>
                      <p className="text-gray-300">
                        Gold, platinum, and other precious metals are not just luxury statements—they offer superior corrosion resistance 
                        and maintain their luster over decades of wear.
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-900/20 to-transparent p-6 rounded-xl border-l-4 border-blue-500">
                      <h4 className="text-xl font-semibold mb-3 text-blue-400">Sapphire Crystal</h4>
                      <p className="text-gray-300">
                        Second only to diamond in hardness, sapphire crystal provides unparalleled scratch resistance 
                        while maintaining perfect transparency.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Movements Section */}
                <section data-section="movements" className="mb-12">
                  <h2 id="movements" className="text-3xl font-bold mb-6 text-amber-400">
                    Understanding Watch Movements
                  </h2>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    The movement is the heart of any timepiece—the intricate mechanism that brings the watch to life. 
                    In luxury watchmaking, movements are classified into several categories, each with its own characteristics, 
                    advantages, and place in horological hierarchy.
                  </p>

                  <div className="grid gap-6 mb-8">
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                      <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        Manual Wind Movements
                      </h4>
                      <p className="text-gray-300 mb-3">
                        The purest form of mechanical watchmaking, requiring daily winding by the owner. 
                        These movements offer the most intimate connection between wearer and timepiece.
                      </p>
                      <div className="text-sm text-amber-400">
                        Examples: Patek Philippe Calatrava, Vacheron Constantin Patrimony
                      </div>
                    </div>

                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                      <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-blue-400" />
                        Automatic Movements
                      </h4>
                      <p className="text-gray-300 mb-3">
                        Self-winding mechanisms that harness the natural motion of the wearer's wrist to maintain power. 
                        The perfect balance of tradition and convenience.
                      </p>
                      <div className="text-sm text-amber-400">
                        Examples: Rolex Perpetual, Omega Co-Axial
                      </div>
                    </div>
                  </div>
                </section>

                {/* Complications */}
                <section data-section="complications" className="mb-12">
                  <h3 id="complications" className="text-2xl font-bold mb-6 text-amber-300">
                    Horological Complications
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Complications represent the pinnacle of watchmaking artistry—additional functions beyond basic timekeeping 
                    that demonstrate the manufacturer's technical prowess and creative vision.
                  </p>

                  <div className="space-y-4">
                    {[
                      { name: 'Perpetual Calendar', description: 'Automatically accounts for varying month lengths and leap years' },
                      { name: 'Minute Repeater', description: 'Chimes the time on demand with remarkable acoustic precision' },
                      { name: 'Tourbillon', description: 'Rotating escapement that counters gravitational effects on accuracy' },
                      { name: 'Moon Phase', description: 'Displays the current lunar cycle with poetic precision' }
                    ].map((complication, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-lg border border-gray-800">
                        <Star className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <h5 className="font-semibold text-amber-300 mb-1">{complication.name}</h5>
                          <p className="text-gray-300 text-sm">{complication.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Investment Section */}
                <section data-section="investment" className="mb-12">
                  <h2 id="investment" className="text-3xl font-bold mb-6 text-amber-400">
                    Investment Perspective
                  </h2>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Beyond their aesthetic and emotional appeal, luxury timepieces have proven to be compelling alternative investments. 
                    Certain models from prestigious manufacturers have demonstrated remarkable appreciation over time, 
                    sometimes outperforming traditional investment vehicles.
                  </p>

                  <div className="bg-gradient-to-r from-green-900/20 to-transparent p-6 rounded-xl border border-green-500/30 mb-6">
                    <h4 className="text-xl font-semibold mb-3 text-green-400">Key Investment Factors</h4>
                    <ul className="space-y-2 text-gray-300">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        Brand heritage and reputation
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        Rarity and limited production
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        Condition and provenance
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        Market demand and collector interest
                      </li>
                    </ul>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                      <h5 className="font-bold mb-3 text-amber-400">Top Appreciating Brands</h5>
                      <div className="space-y-2 text-sm text-gray-300">
                        <div className="flex justify-between">
                          <span>Patek Philippe</span>
                          <span className="text-green-400">+15.2% annually</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Rolex</span>
                          <span className="text-green-400">+12.8% annually</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Audemars Piguet</span>
                          <span className="text-green-400">+11.4% annually</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                      <h5 className="font-bold mb-3 text-amber-400">Investment Timeline</h5>
                      <div className="space-y-2 text-sm text-gray-300">
                        <div>Short-term (1-3 years): <span className="text-yellow-400">Variable returns</span></div>
                        <div>Medium-term (5-10 years): <span className="text-green-400">Steady appreciation</span></div>
                        <div>Long-term (15+ years): <span className="text-green-400">Strong performance</span></div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Conclusion */}
                <section data-section="conclusion" className="mb-12">
                  <h2 id="conclusion" className="text-3xl font-bold mb-6 text-amber-400">
                    Conclusion
                  </h2>
                  <p className="text-gray-300 leading-relaxed mb-6">
                    Luxury timepieces represent far more than expensive accessories—they are masterworks of engineering, 
                    art, and human achievement that connect us to centuries of horological tradition. Whether viewed as 
                    personal treasures, investment opportunities, or symbols of success, these mechanical marvels continue 
                    to captivate collectors and enthusiasts worldwide.
                  </p>
                  <p className="text-gray-300 leading-relaxed">
                    As we've explored throughout this comprehensive examination, the world of haute horlogerie offers 
                    endless fascination for those willing to delve beneath the surface. From the workshops of Swiss 
                    artisans to the wrists of discerning collectors, luxury watches continue to mark time in the most 
                    extraordinary way possible—with uncompromising excellence and timeless elegance.
                  </p>
                </section>
              </div>
            </div>
          </div>

          {/* Article Actions */}
          <div className="border-t border-gray-800 pt-8 mt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg border transition-all ${
                    isLiked ? 'bg-red-600 border-red-600 text-white' : 'border-gray-600 hover:border-red-600'
                  }`}
                >
                  <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{isLiked ? 'Liked' : 'Like'} ({article.likes + (isLiked ? 1 : 0)})</span>
                </button>

                <button 
                  onClick={() => setIsBookmarked(!isBookmarked)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg border transition-all ${
                    isBookmarked ? 'bg-amber-600 border-amber-600 text-black' : 'border-gray-600 hover:border-amber-600'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                  <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
              </div>

              <div className="flex gap-3">
                {[
                  { icon: Facebook, color: 'hover:text-blue-500' },
                  { icon: Twitter, color: 'hover:text-blue-400' },
                  { icon: Linkedin, color: 'hover:text-blue-600' },
                  { icon: Instagram, color: 'hover:text-pink-500' }
                ].map((social, index) => (
                  <button 
                    key={index}
                    className={`p-3 border border-gray-600 rounded-lg hover:border-gray-500 transition-colors ${social.color}`}
                  >
                    <social.icon className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Author Bio */}
          <div className="bg-gray-900 rounded-2xl p-8 mt-12 border border-gray-800">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="w-12 h-12 text-black" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold">{article.author.name}</h3>
                  <div className="flex gap-3 mt-2 md:mt-0">
                    <button className="text-gray-400 hover:text-blue-400 transition-colors">
                      <Twitter className="w-5 h-5" />
                    </button>
                    <button className="text-gray-400 hover:text-blue-600 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <p className="text-amber-400 font-medium mb-3">{article.author.expertise}</p>
                <p className="text-gray-300 leading-relaxed">
                  {article.author.bio} With expertise spanning Swiss manufacturing techniques, vintage restoration, 
                  and modern horological innovations, Olukunle brings unparalleled insight to the world of luxury timepieces. 
                  His work has been featured in prestigious horological publications worldwide.
                </p>
                <button className="mt-4 text-amber-400 hover:text-amber-300 font-medium flex items-center gap-2">
                  View All Articles
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="mt-12">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <MessageCircle className="w-6 h-6 text-amber-400" />
                Comments ({comments.length})
              </h3>
              <button 
                onClick={() => setShowCommentForm(!showCommentForm)}
                className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded-lg font-medium"
              >
                Add Comment
              </button>
            </div>

            {/* Comment Form */}
            {showCommentForm && (
              <div className="bg-gray-900 rounded-xl p-6 mb-8 border border-gray-800">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-black" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Share your thoughts on this article..."
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg p-4 text-white resize-none focus:border-amber-500 outline-none"
                      rows="4"
                    ></textarea>
                    <div className="flex justify-between items-center mt-4">
                      <p className="text-sm text-gray-400">
                        {commentText.length}/500 characters
                      </p>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setShowCommentForm(false)}
                          className="px-4 py-2 text-gray-400 hover:text-white"
                        >
                          Cancel
                        </button>
                        <button 
                          disabled={commentText.trim().length === 0}
                          className="px-6 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-black rounded-lg font-medium"
                        >
                          Post Comment
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-gray-300" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{comment.author}</h4>
                          <p className="text-sm text-gray-400">{comment.date}</p>
                        </div>
                        <button className="text-gray-400 hover:text-white">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-gray-300 leading-relaxed mb-4">{comment.content}</p>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 text-gray-400 hover:text-amber-400 transition-colors">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{comment.likes}</span>
                        </button>
                        <button className="text-gray-400 hover:text-amber-400 transition-colors">
                          <Reply className="w-4 h-4" />
                          Reply
                        </button>
                        <button className="text-gray-400 hover:text-red-400 transition-colors">
                          <Flag className="w-4 h-4" />
                          Report
                        </button>
                      </div>

                      {/* Replies */}
                      {comment.replies && comment.replies.length > 0 && (
                        <div className="mt-6 space-y-4 border-l-2 border-gray-800 pl-6">
                          {comment.replies.map((reply) => (
                            <div key={reply.id} className="bg-gray-800/50 rounded-lg p-4">
                              <div className="flex gap-3">
                                <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                                  <User className="w-4 h-4 text-black" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h5 className="font-medium text-sm">{reply.author}</h5>
                                    {reply.isAuthor && (
                                      <span className="bg-amber-500 text-black px-2 py-0.5 rounded text-xs font-bold">
                                        Author
                                      </span>
                                    )}
                                    <span className="text-xs text-gray-400">{reply.date}</span>
                                  </div>
                                  <p className="text-gray-300 text-sm leading-relaxed">{reply.content}</p>
                                  <button className="flex items-center gap-1 text-gray-400 hover:text-amber-400 transition-colors mt-2">
                                    <ThumbsUp className="w-3 h-3" />
                                    <span className="text-xs">{reply.likes}</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <article key={related.id} className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:scale-105 transition-all duration-300 cursor-pointer group">
                  <div className="h-48 bg-gradient-to-br from-amber-900/30 to-gray-800 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-1000"></div>
                    <div className="w-full h-full bg-gradient-to-br from-amber-400/20 to-transparent flex items-center justify-center">
                      <div className="w-16 h-16 bg-amber-500/30 rounded-full flex items-center justify-center">
                        <Clock className="w-8 h-8 text-amber-400" />
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        related.category === 'Heritage' ? 'bg-purple-500 text-white' :
                        related.category === 'Investment' ? 'bg-green-500 text-white' :
                        'bg-blue-500 text-white'
                      }`}>
                        {related.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="font-bold mb-2 line-clamp-2 group-hover:text-amber-400 transition-colors">
                      {related.title}
                    </h4>
                    <div className="flex items-center gap-4 text-gray-400 text-sm mb-3">
                      <span>{related.author}</span>
                      <span>•</span>
                      <span>{related.date}</span>
                      <span>•</span>
                      <span>{related.readTime}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </article>
      </main>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-amber-500 hover:bg-amber-600 text-black p-3 rounded-full shadow-lg transition-all duration-300 z-30"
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
                Your ultimate destination for luxury timepieces and horological expertise.
              </p>
              <div className="flex gap-4">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-amber-400 cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Home</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Shop</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Blog</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">About</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Categories</h4>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Luxury Watches</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Investment Guides</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Watch Care</div>
                <div className="hover:text-amber-400 cursor-pointer transition-colors">Industry News</div>
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4 text-sm">
                Subscribe for the latest watch insights and exclusive content.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-sm focus:border-amber-500 outline-none"
                />
                <button className="bg-amber-500 hover:bg-amber-600 text-black px-4 py-2 rounded font-semibold text-sm">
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
        
        .prose h2, .prose h3, .prose h4 {
          scroll-margin-top: 100px;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #1f2937;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #f59e0b;
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #d97706;
        }
      `}</style>
    </div>
  );
};

export default BlogDetailPage;
