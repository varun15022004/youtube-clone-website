// Local Authentication System - No API Keys Required
// Uses localStorage to simulate a database

class LocalAuth {
  constructor() {
    this.USERS_KEY = 'youtube_clone_users';
    this.SESSION_KEY = 'youtube_clone_session';
    this.initialized = false;
    this.initializeStorage();
  }

  initializeStorage() {
    // Only initialize on client side and only once
    if (typeof window !== 'undefined' && !this.initialized) {
      // Initialize users storage if it doesn't exist
      if (!localStorage.getItem(this.USERS_KEY)) {
        localStorage.setItem(this.USERS_KEY, JSON.stringify([]));
      }
      this.initialized = true;
    }
  }

  // Generate a simple UUID
  generateUUID() {
    return 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Hash password (simple hash for demo - in production use proper hashing)
  hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash.toString();
  }

  // Get all users from localStorage
  getUsers() {
    if (typeof window === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem(this.USERS_KEY)) || [];
    } catch {
      return [];
    }
  }

  // Save users to localStorage
  saveUsers(users) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    }
  }

  // Sign up new user
  async signUp(email, password, userData = {}) {
    try {
      const users = this.getUsers();
      
      // Check if user already exists
      const existingUser = users.find(user => user.email === email);
      if (existingUser) {
        throw new Error('User already exists with this email');
      }

      // Create new user
      const newUser = {
        id: this.generateUUID(),
        email: email,
        password: this.hashPassword(password),
        channelName: userData.channelName || email.split('@')[0],
        channelDisplayName: userData.channelDisplayName || email.split('@')[0],
        channelImage: userData.channelImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=random`,
        channelBannerImage: null,
        subscribers: 0,
        views: 0,
        joinedDate: new Date().toISOString(),
        description: '',
        location: '',
        subscriptions: [],
        createdAt: new Date().toISOString(),
        emailConfirmed: true // Auto-confirm for local auth
      };

      users.push(newUser);
      this.saveUsers(users);

      // Create session
      const session = this.createSession(newUser);
      
      return {
        data: {
          user: this.sanitizeUser(newUser),
          session: session
        },
        error: null
      };
    } catch (error) {
      return {
        data: null,
        error: { message: error.message }
      };
    }
  }

  // Sign in user
  async signIn(email, password) {
    try {
      const users = this.getUsers();
      const user = users.find(u => u.email === email);

      if (!user) {
        throw new Error('User not found');
      }

      if (user.password !== this.hashPassword(password)) {
        throw new Error('Invalid password');
      }

      // Create session
      const session = this.createSession(user);

      return {
        data: {
          user: this.sanitizeUser(user),
          session: session
        },
        error: null
      };
    } catch (error) {
      return {
        data: null,
        error: { message: error.message }
      };
    }
  }

  // Create session
  createSession(user) {
    const session = {
      access_token: 'local_token_' + this.generateUUID(),
      refresh_token: 'local_refresh_' + this.generateUUID(),
      expires_at: Date.now() + (24 * 60 * 60 * 1000), // 24 hours
      user: this.sanitizeUser(user)
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
    }
    return session;
  }

  // Get current session
  async getSession() {
    if (typeof window === 'undefined') {
      return { data: { session: null }, error: null };
    }
    
    try {
      const sessionData = localStorage.getItem(this.SESSION_KEY);
      if (!sessionData) {
        return { data: { session: null }, error: null };
      }

      const session = JSON.parse(sessionData);
      
      // Check if session expired
      if (Date.now() > session.expires_at) {
        localStorage.removeItem(this.SESSION_KEY);
        return { data: { session: null }, error: null };
      }

      return {
        data: { session: session },
        error: null
      };
    } catch (error) {
      return {
        data: { session: null },
        error: { message: error.message }
      };
    }
  }

  // Sign out
  async signOut() {
    try {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(this.SESSION_KEY);
      }
      return { error: null };
    } catch (error) {
      return { error: { message: error.message } };
    }
  }

  // Remove sensitive data from user object
  sanitizeUser(user) {
    const { password, ...sanitizedUser } = user;
    return sanitizedUser;
  }

  // Get user by ID
  getUserById(userId) {
    const users = this.getUsers();
    return users.find(user => user.id === userId);
  }

  // Update user
  updateUser(userId, updates) {
    const users = this.getUsers();
    const userIndex = users.findIndex(user => user.id === userId);
    
    if (userIndex === -1) {
      throw new Error('User not found');
    }

    users[userIndex] = { ...users[userIndex], ...updates };
    this.saveUsers(users);
    
    return users[userIndex];
  }

  // Authentication state change listener
  onAuthStateChange(callback) {
    if (typeof window === 'undefined') {
      return {
        data: {
          subscription: {
            unsubscribe: () => {}
          }
        }
      };
    }

    const checkAuth = () => {
      this.getSession().then(({ data }) => {
        if (data.session) {
          callback('SIGNED_IN', data.session);
        } else {
          callback('SIGNED_OUT', null);
        }
      });
    };

    // Check initial state
    checkAuth();

    // Listen for storage changes (for multi-tab support)
    const storageListener = (e) => {
      if (e.key === this.SESSION_KEY) {
        checkAuth();
      }
    };

    window.addEventListener('storage', storageListener);

    // Return unsubscribe function
    return {
      data: {
        subscription: {
          unsubscribe: () => {
            window.removeEventListener('storage', storageListener);
          }
        }
      }
    };
  }
}

// Create and export singleton instance
const localAuth = new LocalAuth();

export default localAuth;