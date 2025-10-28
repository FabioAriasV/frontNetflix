import "./listItem.scss"
import images from "../../images"
import { Add, PlayArrow, ThumbDownAltOutlined, ThumbUpAltOutlined } from "@mui/icons-material"
import { useState } from "react"

const ListItem = ({ index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="listItem"
      style={{ left: isHovered && index * 225 - 50 + index * 2.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      <img src={images.goodb} alt="" />
      {isHovered && (
        <>
          <iframe src="https://www.youtube.com/embed/VFqG99KuPV8?autoplay=1" title="Good Boy - Official Trailer (2025) Shane Jensen, Arielle Friedman, Larry Fessenden" allow = "autoplay"></iframe>
          <div className="itemInfo">
            <div className="icons">
              <PlayArrow className="icon" />
              <Add className="icon" />
              <ThumbUpAltOutlined className="icon" />
              <ThumbDownAltOutlined className="icon" />
            </div>
            <div className="itemInfoTop">
              <span>1 hour 14 mins</span>
              <span className="limit">+16</span>
              <span>1999</span>
            </div>
            <div className="desc">
              A loyal dog moves to a rural family home with his owner Todd,
              only to discover supernatural forces lurking in the shadows.
              As dark entities threaten his human companion,
              the brave pup must fight to protect the one he loves most
            </div>
            <div className="genre">Action</div>
          </div>
        </>
      )}
    </div>
  )
}

export default ListItem