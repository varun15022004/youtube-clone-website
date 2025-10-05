import {
  ChatBubbleLeftEllipsisIcon,
  CloudArrowUpIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useRouter } from "next/router";
import React, { useRef, useState } from "react";
import { uid } from "uid";
import { useChannelState } from "../../context/ChannelState";
import { supabase } from "../../SupabaseClient";
import localData from "../../utils/localData";
import Tooltip from "../Tooltip";

const UploadVideo = () => {
  const videoRef = useRef(null);
  const router = useRouter();
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const handleUpload = () => {
    videoRef.current.click();
  };

  const { setShowUpload, GetUid, currentChannel, getVideoThumbnail } =
    useChannelState();

  // Video file types
  const videoTypes = [
    "video/mp4",
    "video/ogg",
    "video/mpeg",
    "video/mpg",
    "video/webm",
    "video/3gpp",
    "video/3gpp2",
    "video/avi",
    "video/flv",
    "video/mov",
    "video/wmv",
  ];

  // Check if file is valid video
  const isValidVideoFile = (file) => {
    return videoTypes.includes(file.type);
  };

  // Drag and drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragOver) {
      setIsDragOver(true);
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Only set to false if we're leaving the drop zone entirely
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const videoFiles = files.filter(isValidVideoFile);

    if (videoFiles.length > 0) {
      // Process the first video file
      processVideoFile(videoFiles[0]);
    } else if (files.length > 0) {
      alert('Please upload a valid video file.');
    }
  };

  const processVideoFile = async (file) => {
    if (!file) return;
    
    setIsUploading(true);
    setUploadProgress(0);
    
    try {
      const { type, name } = file;
      
      if (!isValidVideoFile(file)) {
        alert('Please select a valid video file.');
        return;
      }
      
      setUploadProgress(10);
      
      // Get video duration
      const getVideoDuration = (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const video = document.createElement('video');
            video.preload = 'metadata';
            video.onloadedmetadata = () => {
              window.URL.revokeObjectURL(video.src);
              resolve(video.duration);
            };
            video.onerror = () => reject(new Error('Failed to load video metadata'));
            video.src = URL.createObjectURL(file);
          };
          reader.onerror = (error) => reject(error);
          reader.readAsDataURL(file);
        });

      let duration = 0;
      try {
        duration = await getVideoDuration(file);
      } catch (error) {
        console.warn('Could not get video duration:', error);
        duration = 0; // Default duration if we can't read it
      }
      
      setUploadProgress(30);

      // Create a local file URL for the video
      const videoUrl = URL.createObjectURL(file);
      const videoId = uid();
      
      // Generate a placeholder thumbnail (you could enhance this to extract real thumbnail)
      const thumbnailUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=320`;
      
      setUploadProgress(60);
      
      // Create video record in local storage
      const videoData = {
        uid: videoId,
        title: name.replace(/\.[^/.]+$/, ""), // Remove file extension
        description: "",
        channelRef: currentChannel?.uid || 'default_channel',
        videoUrl: videoUrl,
        thumbnailUrl: thumbnailUrl,
        views: 0,
        likes: [],
        dislikes: [],
        timestamp: new Date().toISOString(),
        duration: Math.round(duration) || 0,
        category: 'Uploads'
      };

      // Save to local storage
      const { data: videoDetails, error } = await localData.from('videos').insert(videoData);
      
      if (error) {
        throw new Error(`Failed to save video: ${error.message}`);
      }

      console.log('Video uploaded successfully:', videoDetails);
      setUploadProgress(100);
      
      // Show success message
      alert(`Video "${videoData.title}" uploaded successfully!`);
      
      // Navigate to studio dashboard
      router.push('/studio?dashboard=true');
      setShowUpload(false);
      
    } catch (error) {
      console.error('Upload error:', error);
      alert(`Upload failed: ${error.message}`);
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const uploadVideo = async (e) => {
    const file = e.target.files[0];
    if (file) {
      await processVideoFile(file);
      e.target.value = "";
    }
  };

  return (
    <div className="w-screen lg:h-screen lg:top-2 top-16 flex items-center fixed justify-center z-[10000000000000000000]">
      <div className="shadow-lg bg-white dark:bg-[#282828] p-2 px-4 rounded-xl lg:w-[60vw] lg:h-[80vh] w-[400px] h-[400px]">
        <div className="flex items-center justify-between dark:border-b-gray-200/20 border-b-gray-600 border-b ">
          <h2 className="text-bold text-lg">Upload Videos</h2>

          <div className="flex item-scenter gap-1">
            <Tooltip
              element={
                <ChatBubbleLeftEllipsisIcon className="clickable-icon" />
              }
              width={"w-24"}
              hoverText="Send Feedback"
            />
            <Tooltip
              element={
                <XMarkIcon
                  onClick={() => {
                    router.push("?dashboard=true");
                    setShowUpload(false);
                  }}
                  className="clickable-icon"
                />
              }
              hoverText="Close"
            />
          </div>
        </div>

        <div 
          className={`flex-1 flex-col flex items-center justify-center h-full py-10 transition-all duration-200 ${
            isDragOver 
              ? 'border-2 border-dashed border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
              : 'border-2 border-dashed border-transparent'
          } ${isUploading ? 'pointer-events-none' : ''}`}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {isUploading ? (
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 mb-4 relative">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path
                    className="text-gray-300"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    d="M18 2.0845 A 15.9155 15.9155 0 0 1 18 33.9155 A 15.9155 15.9155 0 0 1 18 2.0845"
                  />
                  <path
                    className="text-blue-500"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray={`${uploadProgress}, 100`}
                    d="M18 2.0845 A 15.9155 15.9155 0 0 1 18 33.9155 A 15.9155 15.9155 0 0 1 18 2.0845"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <CloudArrowUpIcon className="w-8 h-8 text-blue-500" />
                </div>
              </div>
              <p className="text-bold text-blue-600 dark:text-blue-400">Uploading... {uploadProgress}%</p>
              <span className="text-xs mt-2 text-gray-600 dark:text-gray-200/90">
                Please wait while your video is being processed.
              </span>
            </div>
          ) : (
            <>
              <CloudArrowUpIcon
                className={`icon w-20 h-20 transition-all duration-200 cursor-pointer ${
                  isDragOver 
                    ? 'text-blue-500 scale-110' 
                    : 'text-gray-700 hover:bg-gray-100 dark:hover:bg-white/5'
                } active:opacity-60`}
                onClick={handleUpload}
              />
              <p className={`text-bold transition-colors duration-200 ${
                isDragOver ? 'text-blue-600 dark:text-blue-400' : ''
              }`}>
                {isDragOver ? 'Drop video files here' : 'Drag and drop video files to upload'}
              </p>
              <span className="text-xs my-2 text-gray-600 dark:text-gray-200/90">
                Your videos will be private until you publish them.
              </span>
            </>
          )}
          <input
            type="file"
            accept="video/*"
            onChange={(e) => uploadVideo(e)}
            className="w-0"
            ref={videoRef}
          />
          <button
            type="button"
            className={`text-white font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2 transition ${
              isUploading 
                ? 'bg-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl active:ring-4 active:outline-none active:ring-blue-300 dark:active:ring-blue-800'
            }`}
            onClick={handleUpload}
            disabled={isUploading}
          >
            {isUploading ? 'Uploading...' : 'Select Files'}
          </button>
          <span className="text-gray-600/50 dark:text-gray-200/50 text-xs mt-10">
            Please be sure not to violate others copyright or privacy rights.{" "}
            <span className="text-blue-400">Learn more</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default UploadVideo;
