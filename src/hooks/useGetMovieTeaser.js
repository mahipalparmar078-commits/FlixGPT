import { useDispatch, useSelector } from "react-redux";
import { addTeaserVideo } from "../utils/moviesSlice";
import { API_OPTIONS } from "../utils/constants";
import { useEffect } from "react";

const useMovieTeaser = async (movieId) => {
  const dispatch = useDispatch();
  const teaserVideo = useSelector((store) => store.movies.teaserVideo);
  const getMovieVideos = async () => {
    const data = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos`,
      API_OPTIONS
    );
    const json = await data.json();

    const filterData = json.results.filter((video) => video.type == "Teaser");
    const teaser = filterData.length ? filterData[0] : json.results[0];
    dispatch(addTeaserVideo(teaser));
  };

  useEffect(() => {
    if (!teaserVideo) getMovieVideos();
  }, []);
};

export default useMovieTeaser;
