import VideoCard from "../../components/VideoCard";
import { VideoList } from "../../data/VideoList";

const VideoContainer = () => {
    return (
        <>
            {/** MAIN CONTENT FOR VIDEO */}
            <div className="flex flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-6 min-h-screen">
                    {VideoList.map((video, index) => (
                        <VideoCard key={index} 
                        title={video.title} 
                        author={video.author}
                        detail={video.detail} 
                        createdAt={video.createdAt}
                        imageUrl={video.imageUrl}
                        />
                    ))}
                </div>
            </div></>
    );
}

export default VideoContainer;