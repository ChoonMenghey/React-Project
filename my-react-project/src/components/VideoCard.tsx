interface VideoCardProps {
    title: string,
    author: string,
    detail: string,
    createdAt: string,
    imageUrl: string,
}

const VideoCard = ({title, author, detail, createdAt, imageUrl}: VideoCardProps) => {
    return (
        <div className="flex flex-col w-full gap-3 cursor-pointer group">
            <div className="aspect-video w-full rounded-xl bg-zinc-800 overflow-hidden relative">
                <img src={imageUrl} alt="default picture" className="h-full w-full"/>
                <div className="w-full h-full group-hover:bg-zinc-700 transition-colors duration-200" />
            </div>

            {/** BOTTOM BLOCK: Info Area */}
            <div className="flex gap-3 px-1">
                {/** ICONS */}
                <div className="h-9 w-9 rounded-full bg-zinc-700 shrink-0" />

                {/** Textual Info */}
                <div className="flex flex-col gap-1">
                    <h3 className="text-white text-base font-semibold line-clamp-2">
                        {title}
                    </h3>
                    <div className="text-zinc-400 text-sm">
                        <p>{author}</p>
                        <p>{detail} • {createdAt}</p>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default VideoCard;