import logo from "../assets/logo.png"
import "../style/header.scss"

//Sempre começam com letra maiúscula.
//Se tiverem mais de uma palavra, use PascalCase
function Header(){
return (
  <header>
    <img src={logo} alt="logo marca" />
    <ul>
      <li>LOOKS</li>
      <li>LANÇAMENTOS</li>
      <li>NOVIDADE</li>
    </ul>
  </header>
);
}

export default Header