import Image from "next/image";
import newscardimg from "../../../public/Sivabalan-Paintings.jpg"
import { Button } from "../ui/button";

const NewsCard = () => {
    return (
        <div>
            <Image src={newscardimg} alt="This is news card image" className="rounded-2xl p-1"/>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quae repellendus nisi, unde sunt architecto temporibus. Obcaecati dolorem nulla ducimus officiis libero quidem? Facere quae maxime, eius adipisci voluptatum reprehenderit voluptas?</p>
            <Button>See more</Button>
        </div>
    );
};

export default NewsCard;