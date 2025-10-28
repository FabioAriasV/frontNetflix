import { ArrowBackOutlined } from "@mui/icons-material"
import "./watch.scss"
import images from "../../images"

export const Watch = () => {
  return (
    <div className="watch">
      <div className="back">
        <ArrowBackOutlined />
        home
      </div>
      <video className="video" autoPlay progress controls src={images.video} />
    </div>
  )
}

export default Watch
