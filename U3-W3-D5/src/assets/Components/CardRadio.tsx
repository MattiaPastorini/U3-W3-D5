import Card from 'react-bootstrap/Card';

function CartaRadio() {
   return (
    <div style={{ display: 'flex', gap: '1rem' }}>
        <div>
      <Card className='bg-black ' style={{ width: '215px', height: '215px' }}>
        <img src="./src/images/2e.png" alt="Immagine 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Card>
      <p className=' text-secondary link-light d-flex justify-content-between'>Chart Spotlight: Julia Michaels </p>
        </div>
        <div>
      <Card className='bg-black' style={{ width: '215px', height: '215px' }}>
        <img src="./src/images/2a.png" alt="Immagine 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Card>
        <p className=' text-secondary link-light d-flex justify-content-between'>Prologo con Abuelo<i className="bi bi-explicit-fill"></i></p>
        </div>
        <div>
      <Card className='bg-black' style={{ width: '215px', height: '215px' }}>
        <img src="./src/images/2b.png" alt="Immagine 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Card>
      <p className=' text-secondary link-light d-flex justify-content-between'>The Wanderer </p>
        </div>
        <div>
      <Card className='bg-black' style={{ width: '215px', height: '215px' }}>
        <img src="./src/images/2c.png" alt="Immagine 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Card>
        <p className=' text-secondary link-light d-flex justify-content-between'>Michael Bublé & Carly Pearce </p>
        </div>
        <div>
      <Card className='bg-black' style={{ width: '215px', height: '215px' }}>
        <img src="./src/images/2d.png" alt="Immagine 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Card>
      <p className=' text-secondary link-light d-flex justify-content-between'>Stephan Moccio: The Zane Lowe Interview </p>
        </div>

    </div>
  );
}
export default CartaRadio;