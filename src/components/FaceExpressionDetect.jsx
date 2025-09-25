import React, { useEffect } from 'react'
import * as faceapi from 'face-api.js';
import axios from 'axios';
import { useRef } from 'react';
import './faceExpDet.css'
const FaceExpressionDetect = ({setSongs,setIsPlaying}) => {
    const videoRef = useRef(null);

    const loadModels = async()=>{
        const MODEL_URL = '/models';
        await  Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ])
         console.log('Models loaded');
    }
    const videoStart = () =>{
        navigator.mediaDevices.getUserMedia({video:true})
        .then((stream)=>{
            videoRef.current.srcObject = stream;
        })
        .catch((err)=>{
            console.log('Webcam error',err);
        });
    }

    const detectMood = async()=>{
        if(!videoRef.current) return; 

        const detects = await faceapi.detectAllFaces(videoRef.current,new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();
        let probableExpressionValue = 0;
        let _expression = '';

        if(!detects || detects.length==0){
            console.log('no face detected')
            return;
        }

        for(const expression of Object.keys(detects[0].expressions)){
            if(detects[0].expressions[expression] > probableExpressionValue){
                probableExpressionValue = detects[0].expressions[expression];
                _expression = expression;
            }
        }
        
        axios.get(`http://localhost:3000/song/myMoodSong?moodName=${_expression}`)
        .then((response)=>{
            console.log(response.data);
            console.log(_expression)
            setSongs(response.data.songs);
        })
        setIsPlaying(null);
      
    
    }
    useEffect(()=>{
        const initialize = async ()=>{
            await loadModels();
            videoStart();
        }
        initialize();
    },[])
  return (
    <div className='main-container'>
        <div className='video-container '>
            <video ref={videoRef} autoPlay muted className='webCam '/>
            <button className='detectBtn' onClick={detectMood}>Detect Mood</button>
        </div>
    </div>
  )
}

export default FaceExpressionDetect