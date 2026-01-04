import { useSelector } from "react-redux";
import useMovieTeaser from "../hooks/useGetMovieTeaser";

const VideoBackground = ({ movieId }) => {
  //fetch trailer video
  useMovieTeaser(movieId);
  const teaserVideo = useSelector((store) => store.movies?.teaserVideo);

  return (
    <div>
      <iframe
        className="w-screen aspect-video "
        src={
          "https://www.youtube.com/embed/" + teaserVideo?.key + "?&autoplay=1"
        }
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
      ></iframe>
    </div>
  );
};

export default VideoBackground;
