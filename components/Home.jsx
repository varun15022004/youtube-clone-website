import React, { useEffect, useState } from "react";
import { useStateContext } from "../context/StateContext";
import CataegoriesBar from "./CataegoriesBar";
import Masonry from "react-masonry-css";
import Video from "./Video";
import { supabase } from "../SupabaseClient";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const {
    Cataegories,
    activeCataegory,
    searchString,
    setActiveCataegory,
    setLoading,
    setLoadingProgress,
  } = useStateContext();
  const breakpointColumnsObj = {
    default: 4,
    1100: 3,
    700: 2,
    500: 1,
  };

  useEffect(() => {
    const myFunction = async () => {
      try {
        if (searchString === "") {
          const { data: videos } = await supabase.from("videos").select();
          setVideos(videos || []);
        } else {
          setLoadingProgress(70);
          setLoading(true);
          
          setTimeout(async () => {
            try {
              const { data: videos } = await supabase.from("videos").select();
              const newVideos = videos?.filter((video) =>
                video?.title?.toLowerCase().includes(searchString.toLowerCase())
              ) || [];
              setVideos(newVideos);
              setLoadingProgress(100);
              setLoading(false);
            } catch (error) {
              console.error('Error searching videos:', error);
              setVideos([]);
              setLoading(false);
            }
          }, 500); // Reduced timeout
        }
      } catch (error) {
        console.error('Error in search:', error);
        setLoading(false);
      }
    };
    myFunction();
  }, [searchString, setLoading, setLoadingProgress, setVideos]);

  useEffect(() => {
    const myFunction = async () => {
      try {
        if (activeCataegory === "All") {
          const { data: videos } = await supabase.from("videos").select();
          setVideos(videos || []);
          console.log('Loaded all videos');
          return;
        }
        
        setLoadingProgress(70);
        setLoading(true);
        
        setTimeout(async () => {
          try {
            const { data: videos } = await supabase.from("videos").select();
            const newVideos = videos?.filter((video) =>
              video?.category?.toLowerCase() === activeCataegory.toLowerCase()
            ) || [];
            setVideos(newVideos);
            setLoadingProgress(100);
            setLoading(false);
          } catch (error) {
            console.error('Error loading filtered videos:', error);
            setVideos([]);
            setLoading(false);
          }
        }, 500); // Reduced timeout
      } catch (error) {
        console.error('Error in category filter:', error);
        setLoading(false);
      }
    };
    myFunction();
  }, [activeCataegory, setLoading, setLoadingProgress, setVideos]);

  return (
    <div className="flex-1">
      <div className="flex-1 pl-20 h-full flex flex-col mt-20">
        <CataegoriesBar
          cataegories={Cataegories}
          activeCataegory={activeCataegory}
          setActiveCataegory={setActiveCataegory}
        />
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex gap-4 flex-wrap"
          columnClassName="my-masonry-grid_column"
        >
          {videos?.map((video) => (
            <Video key={video?.uid} {...video} />
          ))}
        </Masonry>
      </div>
    </div>
  );
};

export default Home;
