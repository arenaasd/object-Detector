'use client'
import React, { useEffect, useRef, useState } from 'react'
import Webcam from 'react-webcam'
import { load as COCOSSDLoad } from '@tensorflow-models/coco-ssd'
import * as tf from '@tensorflow/tfjs'
import { renderPrediction } from '@/utils/RenderPrediction'

const ObjectDetector = () => {
  const webcamref = useRef(null)
  const canvasref = useRef(null)
  const [loading, setLoading] = useState(true)

  let detectInterval

  useEffect(() => {
    runCoco()
    showMyVideo()
  }, [])

  const runCoco = async () => {
    setLoading(true)
    const net = await COCOSSDLoad()
    setLoading(false)

   detectInterval = setInterval(() => {
      objectDetection(net)
    }, 200);
  }

 async function objectDetection(net) {
  if(canvasref.current && webcamref.current !== null && webcamref.current.video.readyState === 4) {
    canvasref.current.width = webcamref.current.video.videoWidth
    canvasref.current.height = webcamref.current.video.videoHeight

    const detectedObjects = await net.detect(webcamref.current.video, undefined, 0.6)

    const context = canvasref.current.getContext('2d')
    renderPrediction(detectedObjects, context)
  }
 }

  const showMyVideo = () => {
    if (webcamref.current !== null && webcamref.current.video?.readyState === 4) {
      const myVideoHeight = webcamref.current.video.videoHeight
      const myVideoWidth = webcamref.current.video?.videoWidth

      webcamref.current.video.width = myVideoWidth
      webcamref.current.video.height = myVideoHeight
    }
  }


  return (
    <div className='mt-6'>
      {loading ? <>Loading...</> :
        <div className=" relative flex justify-center items-center rounded-md bg-gradient-to-b from-white via-gray-300 to-gray-700 text-transparent p-1.5 bg-clip-text ">
          <Webcam
            ref={webcamref}
            className='w-full h-[720px] rounded-md' muted alt='webcam'
          />
          <canvas ref={canvasref} className='w-full h-[720px] absolute top-0 left-0 z-9999' />
        </div>
      }
    </div>
  )
}

export default ObjectDetector