import './Header.css';
import { Nav } from './Nav/Nav';

import { Headerinfo } from './HeaderInfo/Headerinfo';
function HeaderTwo({navLinks, erkrord, scrollRef}) {
  return (
    <header ref={erkrord}>
      <Nav navLinks={navLinks}/>
      <Headerinfo />
    </header>
  );
}

export default HeaderTwo;
