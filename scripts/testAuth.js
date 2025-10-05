/* Test script to verify authentication functionality */
import { supabase } from '../SupabaseClient.js';

async function testAuthConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test basic connection
    const { data, error } = await supabase.auth.getSession();
    
    if (error) {
      console.error('❌ Authentication test failed:', error.message);
      return;
    }
    
    console.log('✅ Supabase client is properly configured');
    console.log('Session status:', data.session ? 'Active' : 'No active session');
    
    // Test database connectivity
    const { data: testQuery, error: dbError } = await supabase
      .from('channels')
      .select('count(*)')
      .limit(1);
    
    if (dbError) {
      console.error('❌ Database connection failed:', dbError.message);
    } else {
      console.log('✅ Database connection successful');
    }
    
  } catch (err) {
    console.error('❌ Test failed:', err.message);
  }
}

// Only run if this script is executed directly
if (process.argv[1].includes('testAuth.js')) {
  testAuthConnection();
}

export { testAuthConnection };