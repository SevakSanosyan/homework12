import './Header.css';
import { Nav } from './Nav/Nav';

import { Headerinfo } from './HeaderInfo/Headerinfo';
function HeaderThree({navLinks, errord, scrollRef}) {
  return (
    <header ref={errord}>
      <Nav navLinks={navLinks}/>
      <Headerinfo />
    </header>
  );
}

export default HeaderThree;
