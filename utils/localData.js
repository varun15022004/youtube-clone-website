// Local Data System - Mock database using localStorage
// Simulates database operations without external APIs

class LocalData {
  constructor() {
    this.VIDEOS_KEY = 'youtube_clone_videos';
    this.CHANNELS_KEY = 'youtube_clone_channels';
    this.COMMENTS_KEY = 'youtube_clone_comments';
    this.initializeData();
  }

  initializeData() {
    // Only initialize on client side
    if (typeof window !== 'undefined') {
      // Initialize with sample data if not exists
      if (!localStorage.getItem(this.VIDEOS_KEY)) {
        this.createSampleVideos();
      }
      if (!localStorage.getItem(this.CHANNELS_KEY)) {
        this.createSampleChannels();
      }
      if (!localStorage.getItem(this.COMMENTS_KEY)) {
        localStorage.setItem(this.COMMENTS_KEY, JSON.stringify([]));
      }
      // Ensure default channel exists
      this.ensureDefaultChannel();
    }
  }

  ensureDefaultChannel() {
    const channels = this.getData(this.CHANNELS_KEY);
    const defaultChannelExists = channels.some(channel => channel.uid === 'default_channel');
    
    if (!defaultChannelExists) {
      const defaultChannel = {
        uid: 'default_channel',
        channelName: 'My Channel',
        channelDisplayName: 'My Channel',
        channelImage: 'https://ui-avatars.com/api/?name=My+Channel&background=4f46e5&color=ffffff',
        channelBannerImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&h=300&fit=crop',
        subscribers: 0,
        views: 0,
        joinedDate: new Date().toISOString(),
        description: 'Welcome to my channel!',
        location: '',
        subscriptions: [],
        email: 'mychannel@example.com'
      };
      channels.push(defaultChannel);
      this.saveData(this.CHANNELS_KEY, channels);
    }
  }

  createSampleVideos() {
    const sampleVideos = [
      {
        uid: 'video_1',
        title: 'Welcome to YouTube Clone',
        description: 'This is a sample video in our YouTube clone application built with Next.js and local authentication.',
        channelRef: 'sample_channel_1',
        videoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=300&fit=crop',
        views: 1250,
        likes: ['user_1', 'user_2'],
        dislikes: [],
        timestamp: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        duration: '5:30',
        category: 'Technology'
      },
      {
        uid: 'video_2',
        title: 'Getting Started with React',
        description: 'Learn the basics of React in this comprehensive tutorial for beginners.',
        channelRef: 'sample_channel_2',
        videoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&h=300&fit=crop',
        views: 2840,
        likes: ['user_1', 'user_3'],
        dislikes: ['user_2'],
        timestamp: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        duration: '12:45',
        category: 'Education'
      },
      {
        uid: 'video_3',
        title: 'JavaScript Tips and Tricks',
        description: 'Discover amazing JavaScript tips and tricks that will boost your productivity as a developer.',
        channelRef: 'sample_channel_1',
        videoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=500&h=300&fit=crop',
        views: 5420,
        likes: ['user_1', 'user_2', 'user_3', 'user_4'],
        dislikes: [],
        timestamp: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
        duration: '8:20',
        category: 'Technology'
      },
      {
        uid: 'video_4',
        title: 'Building Modern Web Apps',
        description: 'Learn how to build modern, responsive web applications using the latest technologies and best practices.',
        channelRef: 'sample_channel_2',
        videoUrl: 'https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-file.mp4',
        thumbnailUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
        views: 3200,
        likes: ['user_2', 'user_4'],
        dislikes: [],
        timestamp: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
        duration: '15:30',
        category: 'Technology'
      }
    ];

    if (typeof window !== 'undefined') {
      localStorage.setItem(this.VIDEOS_KEY, JSON.stringify(sampleVideos));
    }
  }

  createSampleChannels() {
    const sampleChannels = [
      {
        uid: 'sample_channel_1',
        channelName: 'TechMaster',
        channelDisplayName: 'TechMaster Pro',
        channelImage: 'https://ui-avatars.com/api/?name=TechMaster&background=4f46e5&color=ffffff',
        channelBannerImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&h=300&fit=crop',
        subscribers: 12500,
        views: 850000,
        joinedDate: new Date(Date.now() - 31536000000).toISOString(), // 1 year ago
        description: 'Welcome to TechMaster! We create content about the latest in technology, programming, and web development.',
        location: 'San Francisco, CA',
        subscriptions: [],
        email: 'techmaster@example.com'
      },
      {
        uid: 'sample_channel_2',
        channelDisplayName: 'Code Academy',
        channelName: 'CodeAcademy',
        channelImage: 'https://ui-avatars.com/api/?name=Code+Academy&background=059669&color=ffffff',
        channelBannerImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=300&fit=crop',
        subscribers: 8200,
        views: 520000,
        joinedDate: new Date(Date.now() - 15768000000).toISOString(), // 6 months ago
        description: 'Learn to code with our comprehensive tutorials and courses. From beginner to advanced level.',
        location: 'New York, NY',
        subscriptions: [],
        email: 'codeacademy@example.com'
      }
    ];

    if (typeof window !== 'undefined') {
      localStorage.setItem(this.CHANNELS_KEY, JSON.stringify(sampleChannels));
    }
  }

  // Generic storage operations
  getData(key) {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  }

  saveData(key, data) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(data));
    }
  }

  // Video operations
  async getVideos() {
    return {
      data: this.getData(this.VIDEOS_KEY),
      error: null
    };
  }

  async getVideoById(uid) {
    const videos = this.getData(this.VIDEOS_KEY);
    const video = videos.find(v => v.uid === uid);
    return {
      data: video ? [video] : [],
      error: video ? null : { message: 'Video not found' }
    };
  }

  async getVideosByChannel(channelRef) {
    const videos = this.getData(this.VIDEOS_KEY);
    const channelVideos = videos.filter(v => v.channelRef === channelRef);
    return {
      data: channelVideos,
      error: null
    };
  }

  // Channel operations
  async getChannels() {
    return {
      data: this.getData(this.CHANNELS_KEY),
      error: null
    };
  }

  async getChannelById(uid) {
    const channels = this.getData(this.CHANNELS_KEY);
    const channel = channels.find(c => c.uid === uid);
    return {
      data: channel ? [channel] : [],
      error: channel ? null : { message: 'Channel not found' }
    };
  }

  async createChannel(channelData) {
    try {
      const channels = this.getData(this.CHANNELS_KEY);
      channels.push(channelData);
      this.saveData(this.CHANNELS_KEY, channels);
      
      return {
        data: [channelData],
        error: null
      };
    } catch (error) {
      return {
        data: null,
        error: { message: error.message }
      };
    }
  }

  async updateChannel(uid, updates) {
    try {
      const channels = this.getData(this.CHANNELS_KEY);
      const channelIndex = channels.findIndex(c => c.uid === uid);
      
      if (channelIndex === -1) {
        throw new Error('Channel not found');
      }

      channels[channelIndex] = { ...channels[channelIndex], ...updates };
      this.saveData(this.CHANNELS_KEY, channels);

      return {
        data: [channels[channelIndex]],
        error: null
      };
    } catch (error) {
      return {
        data: null,
        error: { message: error.message }
      };
    }
  }

  // Search functionality
  async searchVideos(query) {
    const videos = this.getData(this.VIDEOS_KEY);
    const searchResults = videos.filter(video => 
      video.title.toLowerCase().includes(query.toLowerCase()) ||
      video.description.toLowerCase().includes(query.toLowerCase())
    );
    
    return {
      data: searchResults,
      error: null
    };
  }

  // Like/Dislike operations
  async likeVideo(videoUid, userId) {
    try {
      const videos = this.getData(this.VIDEOS_KEY);
      const videoIndex = videos.findIndex(v => v.uid === videoUid);
      
      if (videoIndex === -1) {
        throw new Error('Video not found');
      }

      const video = videos[videoIndex];
      
      // Remove from dislikes if present
      video.dislikes = video.dislikes.filter(id => id !== userId);
      
      // Toggle like
      if (video.likes.includes(userId)) {
        video.likes = video.likes.filter(id => id !== userId);
      } else {
        video.likes.push(userId);
      }

      videos[videoIndex] = video;
      this.saveData(this.VIDEOS_KEY, videos);

      return {
        data: video,
        error: null
      };
    } catch (error) {
      return {
        data: null,
        error: { message: error.message }
      };
    }
  }

  async dislikeVideo(videoUid, userId) {
    try {
      const videos = this.getData(this.VIDEOS_KEY);
      const videoIndex = videos.findIndex(v => v.uid === videoUid);
      
      if (videoIndex === -1) {
        throw new Error('Video not found');
      }

      const video = videos[videoIndex];
      
      // Remove from likes if present
      video.likes = video.likes.filter(id => id !== userId);
      
      // Toggle dislike
      if (video.dislikes.includes(userId)) {
        video.dislikes = video.dislikes.filter(id => id !== userId);
      } else {
        video.dislikes.push(userId);
      }

      videos[videoIndex] = video;
      this.saveData(this.VIDEOS_KEY, videos);

      return {
        data: video,
        error: null
      };
    } catch (error) {
      return {
        data: null,
        error: { message: error.message }
      };
    }
  }

  // Mock table operations to match Supabase API
  from(table) {
    return {
      select: (columns = '*') => ({
        eq: (column, value) => ({
          order: (orderColumn, options = { ascending: true }) => 
            this.queryTableWithOrder(table, { [column]: value }, orderColumn, options.ascending),
          data: this.queryTable(table, { [column]: value })
        }),
        order: (orderColumn, options = { ascending: true }) => 
          this.queryTableWithOrder(table, {}, orderColumn, options.ascending),
        data: this.getData(this.getTableKey(table))
      }),
      insert: (data) => ({
        select: () => this.insertIntoTable(table, data)
      }),
      update: (data) => ({
        eq: (column, value) => this.updateTable(table, { [column]: value }, data)
      }),
      delete: () => ({
        eq: (column, value) => this.deleteFromTable(table, { [column]: value })
      })
    };
  }

  getTableKey(table) {
    const tableMap = {
      'videos': this.VIDEOS_KEY,
      'channels': this.CHANNELS_KEY,
      'comments': this.COMMENTS_KEY
    };
    return tableMap[table] || `youtube_clone_${table}`;
  }

  queryTable(table, conditions) {
    const data = this.getData(this.getTableKey(table));
    const filtered = data.filter(item => {
      return Object.entries(conditions).every(([key, value]) => item[key] === value);
    });
    return Promise.resolve({ data: filtered, error: null });
  }

  queryTableWithOrder(table, conditions, orderColumn, ascending = true) {
    const data = this.getData(this.getTableKey(table));
    let filtered = data.filter(item => {
      return Object.entries(conditions).every(([key, value]) => item[key] === value);
    });
    
    // Sort the filtered data
    filtered.sort((a, b) => {
      const aValue = a[orderColumn];
      const bValue = b[orderColumn];
      
      // Handle date strings
      if (orderColumn === 'timestamp' || orderColumn === 'createdAt') {
        const aDate = new Date(aValue);
        const bDate = new Date(bValue);
        return ascending ? aDate - bDate : bDate - aDate;
      }
      
      // Handle numbers
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return ascending ? aValue - bValue : bValue - aValue;
      }
      
      // Handle strings
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return ascending ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      
      return 0;
    });
    
    return Promise.resolve({ data: filtered, error: null });
  }

  insertIntoTable(table, newData) {
    const data = this.getData(this.getTableKey(table));
    const dataWithId = Array.isArray(newData) ? newData : [newData];
    data.push(...dataWithId);
    this.saveData(this.getTableKey(table), data);
    return Promise.resolve({ data: dataWithId, error: null });
  }

  updateTable(table, conditions, updates) {
    const data = this.getData(this.getTableKey(table));
    const updated = data.map(item => {
      const matches = Object.entries(conditions).every(([key, value]) => item[key] === value);
      return matches ? { ...item, ...updates } : item;
    });
    this.saveData(this.getTableKey(table), updated);
    return Promise.resolve({ data: updated, error: null });
  }

  deleteFromTable(table, conditions) {
    const data = this.getData(this.getTableKey(table));
    const filtered = data.filter(item => {
      return !Object.entries(conditions).every(([key, value]) => item[key] === value);
    });
    this.saveData(this.getTableKey(table), filtered);
    return Promise.resolve({ data: filtered, error: null });
  }
}

// Create and export singleton instance
const localData = new LocalData();

export default localData;