import {ButtonComponent} from '../../Components/Button/index'
import { InfoSection } from '../../Components/InfoSection/index';
import './style.css'
import img from '../../assets/BLUEFLIX (1).png'
import { Link } from 'react-router-dom';


export function Login(){
    return(

    <div className="login-box">     
        <div className="container">
            <img src={img}  />
                    
            <input type="email" placeholder="Digite o seu Email" /><br />
            <input type="password" placeholder="Digite sua Senha" /><br />

            <ButtonComponent botao="Entrar" Link ='http://localhost:5173/' />
            <InfoSection/>
         </div>
    </div>
    )

}