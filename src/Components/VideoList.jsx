import React, { useEffect, useState } from 'react'
import VideoCard from './VideoCard'
import { getVideos } from '../Services/allApi'

function VideoList({addres}) {

  const [videoData,setVideoData] = useState([])
  const [deleteResponse,setDeleteResponse] = useState("")

  useEffect(() => {
    getData()
  },[addres,deleteResponse])

  const getData = async() => {
    const videos = await getVideos()
    // console.log(videos.data)
    setVideoData(videos.data)
  }

  return (
    <>
    {
      videoData.length>0 ?
      <div className='p-4 border rounded shadow row gap-3 '>
        {
          videoData.map((item) => (
            <VideoCard key={item.id} video={item} setdel={setDeleteResponse}/>
          ))
        }
        
      </div>
      :
      <h3 className='text-center'>No Data Found!!!</h3>
    }
    </>
  )
}

export default VideoList
