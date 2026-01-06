import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Nav from "../Component/Nav";
import Rating from "../Component/Rating"
import { Pagination, Navigation, } from "swiper/modules";

let shops = [
    { image1: "https://media.takealot.com/b/2/cms/p/1292x300/smart/filters:format(jpeg):background_color(white):focal(395x0:887x300)/original_images/370bc9fe87c7acb134dfc3c6331e5d8f29f25878.png" },
    { image2: "https://media.takealot.com/b/2/cms/p/1292x300/smart/filters:format(jpeg):background_color(white):focal(395x0:989x300)/original_images/33ee535501366d4db98a7b7caeac08938806ad18.png" },
    { image3: "https://media.takealot.com/b/2/cms/p/1292x300/smart/filters:format(jpeg):background_color(white):focal(410x0:855x300)/original_images/b2aaab8845e5fffeb949fc95ec76c83871660421.png" },
    { image4: "https://osx-tal.gumlet.io/onlinesales/image/upload/v1765429521/s21syk5oa4snzktwqpag.png" },
]
import image2 from "../assets/smail.webp";
import image3 from "../assets/chenshia.webp";
import image4 from "../assets/vivere.webp";
import image5 from "../assets/bowi.jpg";
import image6 from "../assets/samsung.webp";
import image7 from "../assets/mac.webp";
import image8 from "../assets/ordin.webp";
import image9 from "../assets/new.webp";
import image10 from "../assets/e7471c0aed3071714323a2b85eb9da319e7f2ae2.webp";
let product = [
    { id: 1, image: "https://media.takealot.com/covers_images/bb9749d10e474b95b8c92f1f551f44cb/s-xlpreview.file", description: "jsdfghj", price: "R225", discountPrice: 189, rate: 3},
    { id: 2, image: "https://media.takealot.com/covers_images/1eae9760d441407eb452be6f837e617e/s-xlpreview.file", description: "jsdfghjklp;oi", price: "R225", discountPrice: 189, rate: 4 },
    { id: 3, image: "https://media.takealot.com/covers_images/0c071319338b491597e5eb6bbb81a754/s-xlpreview.file", description: "jsdf", price: "R225", discountPrice: 189, rate: 4 },
    { id: 4, image: "https://media.takealot.com/covers_images/35f834a652f2426eb23ee016c5ac1a26/s-xlpreview.file", description: "jsd", price: "R225", discountPrice: 189, rate: 3 },
    { id: 5, image: "https://media.takealot.com/covers_images/92f80ebc7de2403ebc2a7917d3d9e573/s-xlpreview.file", description: "jsdfg", price: "R225", discountPrice: 189, rate: 2 },
    { id: 6, image: "https://media.takealot.com/covers_images/5fa620c6e33c497785dca031cd98208e/s-xlpreview.file", description: "jsdfghjkl", price: "R225", discountPrice: 189, rate: 5 },
    { id: 7, image: "https://media.takealot.com/covers_images/35f834a652f2426eb23ee016c5ac1a26/s-pdpxl.file", description: "jsdfghj", price: "R225", discountPrice: 189, rate: 4 },
    { id: 8, image: "https://media.takealot.com/covers_images/0c071319338b491597e5eb6bbb81a754/s-xlpreview.file", description: "jsdfghjklp;oi", price: "R225", discountPrice: 189, rate: 3 },
    { id: 9, image: "https://media.takealot.com/covers_images/d7117135c05e45939ef7d8d026c2ceea/s-xlpreview.file", description: "jsdf", price: "R225", discountPrice: 189, rate: 1 },
    { id: 10, image: "https://media.takealot.com/covers_images/92f80ebc7de2403ebc2a7917d3d9e573/s-xlpreview.file", description: "jsd", price: "R225", discountPrice: 189, rate: 3 },
    { id: 11, image: "https://media.takealot.com/covers_images/a87000178a6545779c59dcd44e60f80f/s-xlpreview.file", description: "jsdfg", price: "R225", discountPrice: 189, rate: 4 },
]
function Home() {
    return (
        <div>
            <div>
                <Nav />
            </div>
            <div className="w-4/5 py-2 pl-50 w-full">
                <Swiper modules={[Pagination, Navigation]} spaceBetween={20} slidesPerView={1} loop={true} navigation
                >
                    <SwiperSlide>
                        <img className="w-[100%] h-[250px]" src={shops[0].image1} alt="slide 1" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="w-[100%] h-[250px]" src={shops[1].image2} alt="slide 2" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="w-[100%] h-[250px]" src={shops[2].image3} alt="slide 3" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img className="w-[100%] h-[250px]" src={shops[3].image4} alt="slide 4" />
                    </SwiperSlide>
                </Swiper>
                <div className="h-[20px]">
                    <h2 className="font-medium text-md text-black justify-start">Featured Brands</h2>
                    <Swiper modules={[Pagination, Navigation]} spaceBetween={15} slidesPerView={4} loop={true} navigation
                    >
                        <SwiperSlide>
                            <img src={image2} alt="slide 2" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image3} alt="slide 3" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image4} alt="slide 4" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image5} alt="slide 5" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image6} alt="slide 6" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image7} alt="slide 7" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image8} alt="slide 8" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image9} alt="slide 9" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image10} alt="slide 10" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <img src={image6} alt="slide 6" />
                        </SwiperSlide>
                    </Swiper>
                </div>

            </div>

            <div>
                <div className="bg-gray-100 mt-30">
                    <h2>TakealotMORE Deals</h2>
                    <div className=" shadow-sm flex gap-5 mt-5  item-center justify-center  mt-auto">
                        <Swiper modules={[Pagination, Navigation]} spaceBetween={20} slidesPerView={6} loop={true} navigation
                        >
                            {product.map((item, id) => (
                                <SwiperSlide key={product.id}>
                                    <div className=" bg-white text-center ">
                                        <div className="shadow-lg ">
                                            <img src={item.image} alt="image" className="w-100%"/>
                                            <p className=" text-left justify-center text-xl font-bold">{item.description}</p>
                                            <p className="text-sm">{item.price}</p>
                                            <p className="font-medium">{item.discountPrice}</p>
                                            <p className="font-medium bg-yellow-200">{<Rating value={item.rate} />}</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                    </div>
                </div>
            </div>

        </div >

    )
}
export default Home;