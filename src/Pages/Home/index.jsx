//import { Navbar } from '../../Components/NavBar'
import './style.css'



import Ragnarok from '../../assets/Ragnarok.jpeg'
import Caramelo from '../../assets/Caramelo.jpeg'
import Avatar from '../../assets/Avatar.jpeg'
import Damsel from '../../assets/Damsel.jpeg'
import Underground from '../../assets/6Underground.jpeg'
import Dark from '../../assets/Dark.jpeg'
import LacasadePapel from '../../assets/LacasadePapel.jpeg'
import Panico from '../../assets/vAI TOMANDO jOAO.png'
import Glaskuran from '../../assets/Glaskuran.jpeg'
import You from '../../assets/You.jpeg'
import MeaCulpa from '../../assets/MeaCulpa.jpeg'
import Sintonia from '../../assets/Sintonia.png'
import { MovieCard } from '../../Components/Cards/index.jsx';
import { Navegacao } from '../../Components/Navegacao/index.jsx';

export function Home(){
const userName = 'VaiTomando';
    return (
<>  
        <Navegacao/>
      <div className='titles'>
        <h1>Seja Bem-vindo!! {userName}</h1>
        <h2>Series Assista agora!</h2>
      </div>
      
    <div >
      <div className= 'container-card'>
        <MovieCard
          image = {Ragnarok}
          title = "Ragnarok"
        />
          <MovieCard
          image = {Caramelo}
          title = "Caramelo"
        />
        <MovieCard
          image = {Avatar}
          title = "Avatar"
        />
        <MovieCard
          image = {Damsel}
          title = "Damsel"
        />
        <MovieCard
          image = {Underground}
          title = "Underground"
        />
        <MovieCard
          image = {Sintonia}
          title = "Sintonia"
        />
      </div>

      <div className= 'container-card2'>
      
        <MovieCard
          image = {Dark}
          title = "Dark"
        />
        <MovieCard
          image = {LacasadePapel}
          title = "LacasadePapel"
        />
        <MovieCard
          image = {Panico}
          title = "Panico"
        />
        <MovieCard
          image = {Glaskuran}
          title = "Glaskuran"
        />
        <MovieCard
          image = {You}
          title = "You"
        />
        <MovieCard
          image = {MeaCulpa}
          title = "MeaCulpa"
        />
        </div>

      {/* <main className={styles.main}>
        <h2 className={styles.welcome}>Seja Bem-vindo, {userName}!</h2>
        <section className={styles.row}>
          <h3>Séries</h3>
          <div className={styles.grid}>
            {filmes.map((f, i) => (
              <MovieCard key={i} title={f.title} image={f.image} />
            ))}
          </div>
        </section>
      </main> */}
    </div>
    
  </>
  );
}