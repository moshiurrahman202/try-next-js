import Banner from "@/components/shared/Banner";
import NewsCard from "@/components/shared/NewsCard";


const Home = async() => {
  const data = await fetch("https://raw.githubusercontent.com/moshiurrahman202/Json_file_for_fetch/refs/heads/main/newscard.json");
  const posts = await data.json()
  console.log(posts);
  
  return (
    <div >
      <h1 className="text-2xl py-4">All news</h1>
      <Banner></Banner>
      <div>
        <h1 className="text-3xl font-semibold py-4">just header</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-3">
          {
            posts.map((news: NewsItem) => <NewsCard key={news._id}></NewsCard>)
          }
        </div>
      </div>
    </div>
  );
}
export default Home;