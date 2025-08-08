export const searchTracks = async (query: string) => {
  const res = await fetch(`https://striveschool-api.herokuapp.com/api/deezer/search?q=${query}`);
  if (!res.ok) throw new Error('Errore nel recupero dati');
  const data = await res.json();
  return data.data;
};
