import Image from 'next/image'
import banner_image from "../../../public/Sivabalan-Paintings.jpg"
import { Button } from '../ui/button';

const Banner = () => {
    return (
      
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className='relative w-full h-[300px] md:h-[400px]'>
                    <Image src={banner_image} alt='this is banner image!' placeholder="blur"
                        fill
                        priority
                        className="object-cover rounded-lg"
                        sizes="(max-width: 768px) 100vw, 50vw" />
                </div>
                <div className=''>
                    <h1 className='text-3xl font-bold mb-4'>this news is good for any one</h1>
                    <p className='text-gray-600 leading-relaxed'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere facilis sed repudiandae, dolor, labore debitis, tempora assumenda dolore delectus nam qui ea? Cum ullam unde corrupti error eveniet magnam quod.</p>
                    <Button>see more</Button>
                </div>
            </div>
        
    );
};

export default Banner;