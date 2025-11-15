export async function fetchMovies() {
  try {
    const API_KEY = process.env.TMDB_API_KEY;

    if (!API_KEY) {
      console.error("❌ API KEY missing");
      return [];
    }

    const res = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
    );

    if (!res.ok) throw new Error("TMDB API failed");

    const data = await res.json();
    return data.results || [];
  } catch (error) {
    console.error("❌ Movie fetch failed:", error);
    return [];
  }
}
