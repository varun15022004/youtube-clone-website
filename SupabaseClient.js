// Local system replacement for Supabase - No API keys required
import localAuth from './utils/localAuth';
import localData from './utils/localData';

// Create a mock Supabase client that uses local storage
export const supabase = {
  // Authentication methods
  auth: {
    signUp: async (credentials) => {
      return await localAuth.signUp(credentials.email, credentials.password, credentials.options?.data);
    },
    
    signInWithPassword: async (credentials) => {
      return await localAuth.signIn(credentials.email, credentials.password);
    },
    
    signInWithOAuth: async (options) => {
      // Mock OAuth - just return error for Google since we don't have it set up
      if (options.provider === 'google') {
        return {
          data: null,
          error: { 
            message: 'Google login is not configured. Please use email/password instead.',
            code: 400,
            error_code: 'validation_failed'
          }
        };
      }
      return { data: null, error: { message: 'Provider not supported' } };
    },
    
    signOut: async () => {
      return await localAuth.signOut();
    },
    
    getSession: async () => {
      return await localAuth.getSession();
    },
    
    onAuthStateChange: (callback) => {
      return localAuth.onAuthStateChange(callback);
    }
  },
  
  // Database methods
  from: (table) => {
    return localData.from(table);
  },
  
  // Storage methods (mock)
  storage: {
    from: (bucket) => ({
      upload: async (path, file, options) => {
        // Mock file upload - just return a fake URL
        const fakeUrl = `https://via.placeholder.com/400x300?text=${encodeURIComponent(file.name || 'Image')}`;
        return {
          data: { path: `${bucket}/${path}` },
          error: null
        };
      },
      
      getPublicUrl: (path) => ({
        data: { publicUrl: `https://via.placeholder.com/400x300?text=${encodeURIComponent(path)}` }
      })
    })
  }
};
