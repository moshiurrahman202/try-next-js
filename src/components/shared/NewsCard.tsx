import Image from "next/image";
import { Button } from "../ui/button";
import { NewsAsProps } from "@/types/news_card_type";
import Link from "next/link";

const NewsCard = ({news} : NewsAsProps) => {
    const {_id, url, title, snippet, source, published_at, imageUrl, description, categories} = news;

    console.log(title);
    
    return (
        <div className="border p-4 rounded-lg shadow-md">
            
            <Link href={`/news/${_id}`}><Image src={imageUrl}width={500} height={500} alt="This is news card image" className="rounded-2xl p-1"/></Link>
            <h3 className="text-2xl">{title.slice(0, 50)}...</h3>
            <p>{description}</p>
            <Link href={`/news/${_id}`}><Button>See more</Button></Link>
        </div>
    );
};

export default NewsCard;