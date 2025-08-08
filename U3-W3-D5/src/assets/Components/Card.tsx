import Card from 'react-bootstrap/Card';

function Carta() {
   return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Card className='bg-black' style={{ width: '35rem', height: '15rem' }}>
        <img src="./src/images/1a.png" alt="Immagine 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Card>

      <Card className='bg-black' style={{ width: '35rem', height: '15rem' }}>
        <img src="./src/images/1b.png" alt="Immagine 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Card>
    </div>
  );
}
export default Carta;