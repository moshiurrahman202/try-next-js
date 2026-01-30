import Banner from "@/components/shared/Banner";
import NewsCard from "@/components/shared/NewsCard";


export default function Home() {
  return (
    <div >
      <h1 className="text-2xl py-4">All news</h1>
      <Banner></Banner>
      <div>
        <h1 className="text-3xl font-semibold py-4">just header</h1>
        <NewsCard></NewsCard>
      </div>
    </div>
  );
}
