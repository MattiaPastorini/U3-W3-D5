import Card from '../Components/Card';
import CartaRadio from '../Components/CardRadio';
import CartaNew from '../Components/CardNew';

const Home = () => {
  return (
    <div className="main-content ">
      
      <div className="container-lg">
        <h2 className="section-title text-white ">Novità</h2>
        <div className=' d-flex justify-content-between'>
        <Card></Card>
        </div>
        <h3 className="section-title text-white mt-5 "> <a className=' text-decoration-none text-secondary link-light' href="#">Nuovi episodi radio {">"}</a></h3>
        <CartaRadio></CartaRadio>
        <h3 className="section-title text-white mt-5 "> <a className=' text-decoration-none text-secondary link-light' href="#">Nuove Uscite {">"}</a></h3>
        
        <CartaNew></CartaNew>

        <h3 className="section-title text-white mt-5 "> <a className=' text-decoration-none text-white' href="#">Altro da esplorare</a></h3>
        <div className="explore-grid ">
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Esplora per genere</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Decenni</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Attività e stati d'animo</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Worldwide</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Classifiche</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Audio spaziale</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Video musicali</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Nuovi artisti</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>
          <button className='btnEXP d-flex justify-content-between border-0 rounded-2'>
            <p className='mb-3 pt-3 text-danger'>Hit del passatoi</p> 
            <p className='mb-3 pt-3 text-danger'>{">"}</p>
          </button>

        </div>
      </div>
    </div>
  );
};

export default Home;
