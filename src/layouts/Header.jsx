import Container from "../components/Container"
import Flex from "../components/Flex"
import Image from "../components/Image"
import Logo from "../assets/Logo.png"
import { Link } from "react-router-dom"
import Button from "../components/Button"

const Header = () => {
  return (
    <div className="py-10 bg-bgClr border-b border-b-[rgb(148,163,184)]">
        <Container>
            <Flex className={"justify-between"}>
            <div className="">
                <Image imgSrc={Logo}/>
            </div>
            <div className="">
                <ul className="flex text-[rgb(148,163,184)] gap-10 items-center">
                    <li className="hover:text-white"><Link to={"/"}>Home</Link></li>
                    <li className="hover:text-white"><Link to={"/About"}>About</Link></li>
                    <li className="hover:text-white">Skills</li>
                    <li className="hover:text-white">Projects</li>
                    <li className="hover:text-white">Experience</li>
                    <li className="hover:text-white">Contact</li>
                </ul>
            </div>
            <div className="text-white">
                <Button btnName={"Dawnload CV"}/>
            </div>
        </Flex>
        </Container>
    </div>
  )
}


export default Header