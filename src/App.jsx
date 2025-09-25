import React, { useState } from 'react'
import FaceExpressionDetect from './components/FaceExpressionDetect';
import SongList from './components/SongList';

const App = () => {
  const [songs,setSongs] = useState([]);
  const [isPlaying,setIsPlaying] = useState(null);

  return (
    <div>
        <FaceExpressionDetect setSongs={setSongs} setIsPlaying={setIsPlaying}/>
        <SongList songs = {songs} isPlaying = {isPlaying} setIsPlaying = {setIsPlaying}/>
    </div>
  )
}

export default App