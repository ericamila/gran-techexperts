import React from ‘react’;
import logoImg from ‘../../assets/images/logo.svg’;
import landingImg from ‘../../assets/images/landing.svg’;
import ‘./styles.css’;
function Landing() {
return(
<div id=”page-landing”>
<div id=”page-landing-content” className=”container”>
<div className=”logo-container”>
<img src={logoImg} alt=”Gran Techexpert” />
<h2>Sua plaforma de mentoria online.</h2>
</div>
<img src={landingImg} alt=”Plataforma de mentoria” className=”hero-image” />
<div className=”buttons-container”>
<a herf=”#” className=”to-schedule”>
Agendar
</a>
<a herf=”#” className=”give-mentoring”></a>
Dar mentoria
</a>
</div>
</div>
</div>
)
}
export default Landing;