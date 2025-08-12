import './Header.css';
import { Nav } from './Nav/Nav';

import { Headerinfo } from './HeaderInfo/Headerinfo';
function Header({navLinks, arajin, scrollRef}) {
  return (
    <header ref={arajin}>
      <Nav navLinks={navLinks}/>
      <Headerinfo />
    </header>
  );
}

export default Header;
