// import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react'

function App() {
  const [file, setFile] = useState({
    video: null,
    subtitles: null,
  })
  useEffect(() => {
    return () => {
      URL.revokeObjectURL(file.video?.url)
      if (file.subtitles?.url) URL.revokeObjectURL(file.subtitles?.url)
    }
  }, [file.video?.url, file.subtitles?.url])
  const handleUpload = (e) => {
    e.preventDefault();
    const { video: { files: { 0: video } }, subtitle: { files: { 0: subtitles } } } = e.target
    let file = {
      video: {
        url: URL.createObjectURL(video),
        name: video.name,
        type: video.type,
        fileType: video.name.slice(video.name.lastIndexOf('.'))
      }
    }
    if (subtitles)
      file.subtitles = {
        url: URL.createObjectURL(subtitles),
        name: subtitles.name,
        fileType: subtitles.name.slice(subtitles.name.lastIndexOf('.'))
      }
    setFile(file)
  //   console.log({
  //     video: {
  //       url: URL.createObjectURL(video),
  //       name: video.name,
  //       type: video.type,
  //       fileType: video.name.slice(video.name.lastIndexOf('.'))
  //     },
  //     subtitles: {
  //       url: URL.createObjectURL(subtitles),
  //       name: subtitles.name,
  //       fileType: subtitles.name.slice(subtitles.name.lastIndexOf('.'))
  //     }
  //   })
  }
  return (<div className='h-full w-full flex flex-col justify-center items-center bg-gradient-to-br from-violet-900 to-purple-400'>
    <form className='flex flex-col items-center justify-center gap-2 min-w-[300px] w-[500px] max-w-full p-4 rounded-md text-white bg-purple-700' onSubmit={handleUpload}>
      <label className='font-semibold' htmlFor='video'>Video</label>
      <input className='' type='file' title='video' name='video' />
      <label className='font-semibold' htmlFor='subtitle'>Subtitles</label>
      <input type='file' title='subtitle' name='subtitle' />
      <button className='bg-purple-900 py-2 px-4 rounded-md' type='submit'>Submit</button>
      {file.video &&
        <video controls={true} volume="1" muted={false}>
          <source src={file.video.url} type="video/mp4" />
          {file?.subtitles?.url && <track label="English" kind="subtitles" src={file.subtitles.url} srcLang="en" default />}
        </video>}
    </form>ī
  </div>

  );
}

export default App;
