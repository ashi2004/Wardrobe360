import { HomeOffer } from "./HomePage/HomeOffer"
import { HomeBody } from "./HomePage/HomeBody"
import Navbar from "./Navbar"


export const HomePage =()=>{
    return (
        <div>
          <Navbar/>
          <HomeOffer></HomeOffer>
          <HomeBody></HomeBody>

      
        </div>
    )
}