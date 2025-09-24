import React, { useState } from 'react'
import FaceExpressionDetect from './components/FaceExpressionDetect';

const App = () => {
  const [songs,setSongs] = useState([]);
  const [isPlaying,setIsPlaying] = useState(null);

  return (
    <div>
        <FaceExpressionDetect setSongs={setSongs} setIsPlaying={setIsPlaying}/>
    </div>
  )
}

export default App