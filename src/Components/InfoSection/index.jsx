import styles from './sytle.module.css';

export function InfoSection() {
  return (
    <div className={styles.info}>
      <div className={styles.infoCheckbox}>
        <input type="checkbox" id="remember" />
        <label htmlFor="remember">Lembre-se de mim</label>
      </div>

      <a href="#">Precisa de ajuda?</a>

      <div className={styles.infoAssinar}>
        <p>
          Novo por aqui? <span>Assine agora</span>
        </p>
      </div>
    </div>
  );
}