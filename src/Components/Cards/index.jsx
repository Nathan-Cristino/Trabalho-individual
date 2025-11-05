
import styles from './style.module.css';

export const MovieCard = ({ title, image }) =>{
  return (
    <div className={styles.card}>
      <img src={image ? image : ""} className={styles.image} />
      <h4 className={styles.title}>{title ? title : "Titulo inválido"}</h4>
    </div>
  );
}






