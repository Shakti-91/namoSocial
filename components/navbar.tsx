import Link from "next/link"
import MobileMenu from "./MobileMenu"
export default function Navbar(){
    return (
        <div>

            {/*left*/}
            <div>
               <Link href="/">NAMOSOCIAL</Link> 
            </div>
            {/*centr*/}
            <div className="hidden">
            {/*right*/}
            </div>
            <div>
              <MobileMenu/>
            </div>

        </div>
    )
}