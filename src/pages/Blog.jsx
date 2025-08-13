import React, { useState } from 'react';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const blogStyles = {
    container: {
      paddingTop: '120px',
      minHeight: '100vh',
      backgroundColor: '#f8f9fa'
    },
    header: {
      textAlign: 'center',
      padding: '60px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    title: {
      fontSize: '3rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    subtitle: {
      fontSize: '1.2rem',
      opacity: 0.9,
      maxWidth: '600px',
      margin: '0 auto'
    },
    content: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '4rem 20px'
    },
    filterSection: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    filterButtons: {
      display: 'flex',
      justifyContent: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      marginTop: '1rem'
    },
    filterBtn: {
      background: 'white',
      border: '2px solid #e1e5e9',
      padding: '8px 20px',
      borderRadius: '25px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      fontWeight: '500'
    },
    filterBtnActive: {
      background: '#667eea',
      borderColor: '#667eea',
      color: 'white'
    },
    blogGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '2rem'
    },
    blogCard: {
      background: 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      cursor: 'pointer'
    },
    blogImage: {
      width: '100%',
      height: '220px',
      objectFit: 'cover'
    },
    blogContent: {
      padding: '1.5rem'
    },
    blogCategory: {
      background: 'rgba(102, 126, 234, 0.1)',
      color: '#667eea',
      padding: '0.3rem 0.8rem',
      borderRadius: '15px',
      fontSize: '0.8rem',
      fontWeight: '500',
      display: 'inline-block',
      marginBottom: '1rem'
    },
    blogTitle: {
      fontSize: '1.4rem',
      fontWeight: '600',
      color: '#333',
      marginBottom: '0.8rem',
      lineHeight: '1.4'
    },
    blogExcerpt: {
      color: '#666',
      lineHeight: '1.6',
      marginBottom: '1rem',
      fontSize: '0.95rem'
    },
    blogMeta: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      fontSize: '0.85rem',
      color: '#888',
      borderTop: '1px solid #f0f0f0',
      paddingTop: '1rem'
    },
    readMore: {
      color: '#667eea',
      textDecoration: 'none',
      fontWeight: '500',
      transition: 'color 0.3s ease'
    },
    featuredPost: {
      gridColumn: '1 / -1',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '2rem',
      marginBottom: '3rem'
    },
    featuredImage: {
      width: '100%',
      height: '300px',
      objectFit: 'cover',
      borderRadius: '15px'
    },
    featuredContent: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '2rem'
    },
    featuredTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      color: '#333',
      marginBottom: '1rem',
      lineHeight: '1.3'
    },
    featuredExcerpt: {
      fontSize: '1.1rem',
      color: '#666',
      lineHeight: '1.7',
      marginBottom: '1.5rem'
    },
    newsletterCTA: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '3rem 2rem',
      borderRadius: '15px',
      textAlign: 'center',
      marginTop: '4rem'
    },
    newsletterTitle: {
      fontSize: '2rem',
      fontWeight: '700',
      marginBottom: '1rem'
    },
    newsletterText: {
      fontSize: '1.1rem',
      marginBottom: '2rem',
      opacity: 0.9
    },
    newsletterForm: {
      display: 'flex',
      justifyContent: 'center',
      gap: '1rem',
      maxWidth: '400px',
      margin: '0 auto'
    },
    newsletterInput: {
      flex: 1,
      padding: '12px 16px',
      borderRadius: '25px',
      border: 'none',
      outline: 'none'
    },
    newsletterBtn: {
      background: 'white',
      color: '#667eea',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '25px',
      fontWeight: '600',
      cursor: 'pointer'
    }
  };

  const categories = ['All', 'Travel Tips', 'Destinations', 'Culture', 'Adventure', 'Food'];

  const blogPosts = [
    {
      id: 1,
      title: 'Best Time to Visit Kashmir: A Complete Guide',
      excerpt: 'Discover the perfect season to explore the paradise on earth. From blooming gardens to snow-capped mountains...',
      category: 'Destinations',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2024-01-15',
      author: 'Priya Sharma',
      readTime: '5 min read',
      featured: true
    },
    {
      id: 2,
      title: '10 Must-Visit Places in Rajasthan',
      excerpt: 'Explore the royal heritage and magnificent architecture of the land of kings...',
      category: 'Destinations',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2024-01-10',
      author: 'Rahul Gupta',
      readTime: '8 min read'
    },
    {
      id: 3,
      title: 'Essential Packing List for International Trips',
      excerpt: 'Never forget important items again with our comprehensive packing checklist...',
      category: 'Travel Tips',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2024-01-08',
      author: 'Arjun Kumar',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Street Food Adventures in Mumbai',
      excerpt: 'A culinary journey through the bustling streets of Mumbai and its incredible flavors...',
      category: 'Food',
      image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2024-01-05',
      author: 'Neha Patel',
      readTime: '7 min read'
    },
    {
      id: 5,
      title: 'Trekking in the Himalayas: A Beginner\'s Guide',
      excerpt: 'Everything you need to know before embarking on your first Himalayan adventure...',
      category: 'Adventure',
      image: 'https://images.unsplash.com/photo-1464822759844-d150f39bf2c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2024-01-03',
      author: 'Vikram Singh',
      readTime: '10 min read'
    },
    {
      id: 6,
      title: 'Cultural Festivals of South India',
      excerpt: 'Immerse yourself in the vibrant traditions and celebrations of South India...',
      category: 'Culture',
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      date: '2024-01-01',
      author: 'Lakshmi Iyer',
      readTime: '9 min read'
    }
  ];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div style={blogStyles.container}>
      {/* Header */}
      <header style={blogStyles.header}>
        <h1 style={blogStyles.title}>Travel Blog</h1>
        <p style={blogStyles.subtitle}>
          Discover travel tips, destination guides, and inspiring stories from around the world
        </p>
      </header>

      <div style={blogStyles.content}>
        {/* Filter Section */}
        <div style={blogStyles.filterSection}>
          <h3>Browse by Category</h3>
          <div style={blogStyles.filterButtons}>
            {categories.map(category => (
              <button
                key={category}
                style={{
                  ...blogStyles.filterBtn,
                  ...(selectedCategory === category ? blogStyles.filterBtnActive : {})
                }}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        <div style={blogStyles.blogGrid}>
          {/* Featured Post */}
          {selectedCategory === 'All' && featuredPost && (
            <article style={blogStyles.featuredPost}>
              <img src={featuredPost.image} alt={featuredPost.title} style={blogStyles.featuredImage} />
              <div style={blogStyles.featuredContent}>
                <span style={blogStyles.blogCategory}>{featuredPost.category}</span>
                <h2 style={blogStyles.featuredTitle}>{featuredPost.title}</h2>
                <p style={blogStyles.featuredExcerpt}>{featuredPost.excerpt}</p>
                <div style={blogStyles.blogMeta}>
                  <span>{featuredPost.author} • {featuredPost.date}</span>
                  <span>{featuredPost.readTime}</span>
                </div>
                <a href="#" style={blogStyles.readMore}>Read Full Article →</a>
              </div>
            </article>
          )}

          {/* Regular Posts */}
          {regularPosts.map(post => (
            <article 
              key={post.id} 
              style={blogStyles.blogCard}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
              }}
            >
              <img src={post.image} alt={post.title} style={blogStyles.blogImage} />
              <div style={blogStyles.blogContent}>
                <span style={blogStyles.blogCategory}>{post.category}</span>
                <h3 style={blogStyles.blogTitle}>{post.title}</h3>
                <p style={blogStyles.blogExcerpt}>{post.excerpt}</p>
                <div style={blogStyles.blogMeta}>
                  <span>{post.author} • {post.date}</span>
                  <a href="#" style={blogStyles.readMore}>Read More →</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div style={blogStyles.newsletterCTA}>
          <h3 style={blogStyles.newsletterTitle}>Stay Updated</h3>
          <p style={blogStyles.newsletterText}>
            Get the latest travel tips and destination guides delivered to your inbox
          </p>
          <div style={blogStyles.newsletterForm}>
            <input 
              type="email" 
              placeholder="Enter your email"
              style={blogStyles.newsletterInput}
            />
            <button style={blogStyles.newsletterBtn}>Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
