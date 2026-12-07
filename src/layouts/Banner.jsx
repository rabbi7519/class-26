import Container from "../components/Container"
import { GoDotFill } from "react-icons/go";
import Flex from "../components/Flex";
import Image from "../components/Image";
import Hero2 from "../assets/Hero2.png";


const Banner = () => {
  return (
    <div className='py-27.5 bg-bgClr'>
        <Container>
           <Flex>
             <section className='justify-between flex '>
                <div className="w-[50%]">
                <h5 className="text-[#22C55E] flex items-center gap-x-2">
                    <GoDotFill />
                    Available for freelance & full-time roles
                </h5>
                <h1 className="font-bold text-[68px] text-white mt-7 mb-7">Hi, I'm RABBI.
                     I build full-stack
                     <span className="text-[#22C55E]"> MERN </span> web apps.</h1>
                <p>
                    Full-Stack Developer crafting fast, scalable and beautiful products with MongoDB, Express.js, React & Node.js — from pixel-perfect UI to secure REST/GraphQL APIs and cloud deployment.
                </p>
            </div>
            <div className="w-[50%] text-white  ">
            <Image className="w-125 h-95.5s object-contain  items-center ml-auto mt-[93.5px] " imgSrc={Hero2}/>
            </div>
             </section>
           </Flex>
        </Container>
    </div>
  )
}

export default Banner