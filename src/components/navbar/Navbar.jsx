import "./navbar.scss"
//as always this could not be less difficult if i put ./images.. that'd be the logic thing it did not work instead the alternative way i used
//import net from "../../images/netflix.png"
// ./actual folder ../goes up to previous folder
import { ArrowDropDown, Notifications, Search } from "@mui/icons-material"
import images from "../../images/index.js"
import { useState } from "react"

const Navbar = () => {
    const [isScrolled, SetIsScrolled] = useState(false)
    window.onscroll = () => {
        SetIsScrolled(window.pageYOffset === 0 ? false : true)
        return () => (window.onscroll = null)
    }
    return (
        <div className={isScrolled ? "navbar scrolled" : "navbar"}>
            <div className="container">
                <div className="left">
                    <img src={images.netflix} alt="" />
                    <span>Homepage</span>
                    <span>Series</span>
                    <span>Movies</span>
                    <span>New and Popular</span>
                    <span>My Favorites</span>
                </div>
                <div className="right">
                    <Search className="icon" />
                    <span>KID</span>
                    <Notifications className="icon" />
                    <img src={images.woman} alt="" />
                    <div className="profile">
                        <ArrowDropDown className="icon" />
                        <div className="options">
                            <span>Settings</span>
                            <span>Logout</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar

