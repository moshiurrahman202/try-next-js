import Image from 'next/image'
import banner_image from "../../../public/Sivabalan-Paintings.jpg"

const Banner = () => {
    return (
        <div>
            <div>
                <div>
                    <Image src={banner_image} alt='this is banner image!' />
                </div>
                <div></div>
            </div>
        </div>
    );
};

export default Banner;