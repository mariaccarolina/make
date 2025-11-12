import banner from "../assets/banner.png";
import "../style/banner.scss"

function Banner(){
    return(
        <figure>
            <img className="imagem" src={banner} alt="banner" />
        </figure>
    )
}

export default Banner