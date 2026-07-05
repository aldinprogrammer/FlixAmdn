import Main from "@/components/Main";
import Row from "@/components/Row";
import { requests } from "@/lib/tmdb";
import Navbar from "@/components/Navbar";
import AdNative from "@/components/ads/AdNative";

export default function Home() {
  return (
    <>
      <Navbar />
      <Main />
      <Row rowID="1" title="Trending Now" fetchURL={requests.fetchTrending} />
      <Row rowID="2" title="Netflix Originals" fetchURL={requests.fetchNetflixOriginals} />
      <Row rowID="3" title="Top Rated" fetchURL={requests.fetchTopRated} />
      <Row rowID="4" title="Action Movies" fetchURL={requests.fetchActionMovies} />
      <AdNative />
      <Row rowID="5" title="Comedy Movies" fetchURL={requests.fetchComedyMovies} />
      <Row rowID="6" title="Horror Movies" fetchURL={requests.fetchHorrorMovies} />
      <Row rowID="7" title="Romance Movies" fetchURL={requests.fetchRomanceMovies} />
      <Row rowID="8" title="Documentaries" fetchURL={requests.fetchDocumentaries} />
    </>
  );
}
