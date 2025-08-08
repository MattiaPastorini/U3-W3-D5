// import Card from 'react-bootstrap/Card';

// function CartaNew() {
//    return (
//     <>
//     <div style={{ display: 'flex', gap: '1rem' }}>

//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>
        
//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>

//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>

//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>

//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>

      

//     </div>
//     <div style={{ display: 'flex', gap: '1rem' }}>
//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px', marginTop:'15px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>
//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px', marginTop:'15px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>
//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px', marginTop:'15px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>
//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px', marginTop:'15px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>
//         <div className='ContCardNew'>
//       <Card className='CardNew' style={{ width: '215px', height: '215px', marginTop:'15px' }}>
//         <i className="Nota bi bi-music-note-beamed"></i>
//       </Card>
//       <h6 className=' text-secondary link-light d-flex justify-content-between'>Song Placeholder <i className="bi bi-explicit-fill"></i></h6>
//       <h6 className=' text-secondary link-light'> Artist Placeholder</h6>
//         </div>
      
//     </div>
    
//     </>
//   );
// }
// export default CartaNew;
import { useState, useEffect } from 'react';
import Card from 'react-bootstrap/Card';

interface Artist {
  id: number;
  name: string;
  picture?: string;
}

interface Album {
  id: number;
  title: string;
  cover_medium: string;
}

interface Track {
  id: number;
  title: string;
  explicit_lyrics: boolean;
  artist: Artist;
  album: Album;
}

function CartaNew() {
  const [tracks, setTracks] = useState<Track[]>([]);

  useEffect(() => {
    const url = 'https://api.deezer.com/playlist/908622995/tracks';
const proxyUrl = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(url);

    fetch(proxyUrl)
      .then(res => res.json())
      .then(data => {
        // 'data' è già il JSON decodificato da Deezer
        if (data && data.data) {
          setTracks(data.data);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {tracks.slice(0, 5).map((track) => (
          <div key={track.id} className="ContCardNew">
            <Card className="CardNew" style={{ width: '215px', height: '215px' }}>
              <Card.Img
                variant="top"
                src={track.album.cover_medium}
                alt={track.title}
                style={{ borderRadius: '6px', height: '100%', objectFit: 'cover' }}
              />
            </Card>
            <h6 className="text-secondary link-light d-flex justify-content-between">
              {track.title}
              {track.explicit_lyrics && <i className="bi bi-explicit-fill"></i>}
            </h6>
            <h6 className="text-secondary link-light">{track.artist.name}</h6>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '15px' }}>
        {tracks.slice(5, 10).map((track) => (
          <div key={track.id} className="ContCardNew">
            <Card className="CardNew" style={{ width: '215px', height: '215px' }}>
              <Card.Img
                variant="top"
                src={track.album.cover_medium}
                alt={track.title}
                style={{ borderRadius: '6px', height: '100%', objectFit: 'cover' }}
              />
            </Card>
            <h6 className="text-secondary link-light d-flex justify-content-between">
              {track.title}
              {track.explicit_lyrics && <i className="bi bi-explicit-fill"></i>}
            </h6>
            <h6 className="text-secondary link-light">{track.artist.name}</h6>
          </div>
        ))}
      </div>
    </>
  );
}

export default CartaNew;
