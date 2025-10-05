import Navbar from "../components/Navbar";
import Head from "next/head";
import { useStateContext } from "../context/StateContext";
import Home from "../components/Home";
import Sidebar from "../components/Sidebar";
import ShareVideo from "../components/ShareVideo";
import LoadingBar from "react-top-loading-bar";
import Toast from "../components/Toast";
import { useChannelState } from "../context/ChannelState";
import { useEffect } from "react";
import { supabase } from "../SupabaseClient";

export default function Page() {
  const { appearance, loading, loadingProgress, shareDialog, setVideos, videos } =
    useStateContext();
  const { currentChannel, setCurrentChannel } = useChannelState();

  // Helper functions for authentication
  const getCurrentSession = async () => {
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      return data.session;
    } catch (error) {
      console.error('Error getting session:', error);
      throw error;
    }
  };

  const getUserChannel = async (userId) => {
    try {
      // For local system, we can check if user exists in localStorage
      // and return their channel info directly
      const sessionData = localStorage.getItem('youtube_clone_session');
      if (sessionData) {
        const session = JSON.parse(sessionData);
        if (session.user && session.user.id === userId) {
          return session.user;
        }
      }
      return null;
    } catch (error) {
      console.error('Error fetching user channel:', error);
      return null;
    }
  };

  const createUserChannel = async (user) => {
    try {
      // For local auth, the user object already contains channel info
      // Just return the user as the channel
      return {
        uid: user.id,
        timestamp: user.createdAt || new Date().toISOString(),
        channelName: user.channelName,
        channelDisplayName: user.channelDisplayName,
        channelImage: user.channelImage,
        channelBannerImage: user.channelBannerImage,
        subscribers: user.subscribers || 0,
        views: user.views || 0,
        joinedDate: user.joinedDate,
        description: user.description || '',
        location: user.location || '',
        subscriptions: user.subscriptions || [],
        email: user.email
      };
    } catch (error) {
      console.error('Error creating user channel:', error);
      throw error;
    }
  };

  useEffect(() => {
    let isMounted = true;
    
    const getData = async () => {
      if (!isMounted) return;
      
      try {
        const session = await getCurrentSession();
        const user = session?.user;

        if (user && isMounted) {
          let userChannel = await getUserChannel(user.id);
          
          if (!userChannel) {
            // Create new user channel
            userChannel = await createUserChannel(user);
          }
          
          if (isMounted) {
            setCurrentChannel(userChannel);
          }
        } else if (isMounted) {
          setCurrentChannel(null);
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        if (isMounted) {
          setCurrentChannel(null);
        }
      }
    };
    
    // Only check auth on initial load
    getData();
    
    // Listen for auth changes (but avoid infinite loops)
    let authSubscription;
    try {
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
        if (!isMounted) return;
        
        console.log('Auth state change:', event);
        
        if (event === 'SIGNED_IN' && session?.user) {
          const userChannel = await getUserChannel(session.user.id) || await createUserChannel(session.user);
          if (isMounted) {
            setCurrentChannel(userChannel);
          }
        } else if (event === 'SIGNED_OUT') {
          if (isMounted) {
            setCurrentChannel(null);
          }
        }
      });
      authSubscription = subscription;
    } catch (error) {
      console.error('Error setting up auth listener:', error);
    }

    return () => {
      isMounted = false;
      authSubscription?.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const GetVideos = async () => {
      try {
        const { data } = await supabase.from("videos").select();
        setVideos(data || []);
        console.log('Loaded videos:', data);
      } catch (error) {
        console.error('Error loading videos:', error);
        setVideos([]);
      }
    };
    GetVideos();
  }, []);
  return (
    <>
      <Head>
        <title>Youtube</title>
        <meta
          name="description"
          content="Youtube 2.0 with Nextjs and Supabase"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
          rel="icon"
          href="https://cdn-icons-png.flaticon.com/128/1384/1384060.png"
        />
      </Head>
      <div
        className={`flex w-full h-screen flex-col ${
          appearance === "dark" && "dark"
        }`}
      >
        <Navbar />
        {currentChannel && <Sidebar />}
        <Home />
        {shareDialog.open && <ShareVideo />}
        <Toast />
        {loading && <LoadingBar color="#f11946" progress={loadingProgress} />}
      </div>
    </>
  );
}
