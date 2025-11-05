//import { Link } from 'react-router-dom';
import text from './style.module.css'

export const ButtonComponent = (props) => {
  return (
    <button className={text.text}>


      <a href={props.Link}> {props.botao ? props.botao : 'Clique aqui'} </a>

    </button>
  );
};
