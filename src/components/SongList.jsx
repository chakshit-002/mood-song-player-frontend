import React from 'react'
import './songList.css'
const SongList = ({ songs, isPlaying, setIsPlaying }) => {
    let userMood = null;
    const handlePlayPause = (index)=>{
        if(isPlaying === index){
            setIsPlaying(null);
        }
        else{
            setIsPlaying(index)
        }
    }
    console.log(songs)
    return (
        <div className='moods-songList'>
            <h2>Songs For You</h2>
            {songs.map((song, index) => (
                <div className='song' key={index}>
                    <div className='song-det'>
                        <h3>{song.songName}</h3>
                        <h2>{song.singerName}</h2>
                    </div>
                    <div className='pause-play-btn'>
                        {
                            isPlaying === index &&
                            <audio 
                                src={song.songFile}
                                style={{display:'none'}}
                                autoPlay={isPlaying===index}
                            ></audio>
                        }
                    </div>
                    <button onClick={()=> handlePlayPause(index)}>
                        {
                            isPlaying === index ? <i className="ri-pause-line"></i> :  <i className="ri-play-circle-line"></i>
                        }
                    </button>
                </div>

            ))}


        </div>
    )
}

export default SongList