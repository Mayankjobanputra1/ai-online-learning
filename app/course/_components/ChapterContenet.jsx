import { Button } from '@/components/ui/button';
import { SelectedChptersIndexContext } from '@/context/SelectedChaptersIndexContext';
import axios from 'axios';
import { CheckCircle, Cross, LoaderIcon, X } from 'lucide-react';
import { useParams } from 'next/navigation';
import React, { useContext, useState } from 'react'
import YouTube from 'react-youtube';
import { toast } from 'sonner';

function ChapterContenet({courseInfo,refreshData}) {
  const {courseId} = useParams();
 const {course,enrollCourse } = courseInfo ?? '';
      const courseContent = courseInfo?.courses?.courseContent
     const {SelectedChaptersIndex,setSelectedChapterIndex}= useContext(SelectedChptersIndexContext)
  const videoData=courseContent?.[SelectedChaptersIndex]?.youtubeVideo
  const topics = courseContent?.[SelectedChaptersIndex]?.courseData?.topics
  let completedChapter = enrollCourse?.completedChapters ?? [];
  const [loading,setLoading] = useState(false);

  const markChapterCompleted= async()=>{
    setLoading(true)
    completedChapter.push(SelectedChaptersIndex);
    const result = await axios.put('/api/enroll-course',{
        courseId:courseId,
        completedChapter:completedChapter
      });
      console.log(result);
      refreshData()
      toast.success("chapter Marked completed!");
      setLoading(false)
  }

  const markInCompleteChapter= async()=>{
    setLoading(false)
      const completedChap = completedChapter.filter(item=>item!=SelectedChaptersIndex)
      const result = await axios.put('/api/enroll-course',{
        courseId:courseId,
        completedChapter:completedChap
      });
      console.log(result);
      refreshData()
      toast.success("chapter Marked Icompleted!");
      setLoading(false);
  }


  return (
    <div className='flex-1 p-5 overflow-y-auto'>
      <div className='flex justify-between items-center'>
      <h2 className='font-bold text-2xl'>{SelectedChaptersIndex+1}.{courseContent?.[SelectedChaptersIndex]?.courseData?.chapterName}</h2>
      {!completedChapter?.includes(SelectedChaptersIndex)?<Button onClick={()=>markChapterCompleted()}
        disabled={loading}
        >{loading?<LoaderIcon className='animate-spin'/>:
          <CheckCircle/>}Mark as Completed</Button>:
      <Button variant={'outline'}  onClick={markInCompleteChapter}
      disabled={loading}
      >
        {loading?<LoaderIcon className='animate-spin'/>:<X/>} Mark Incompleted</Button>}
      </div>
      <h2 className='my-2 font-bold text-lg'>Related Videos</h2>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8'>
    {videoData?.map((video,index)=> index<2 &&(
      <div key={index} className="w-full">
        <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
          <YouTube
          videoId={video?.videoId}
          opts={{
            height:'100%',
            width:'100%',
            playerVars: {
              autoplay: 0,
            },
          }}
          className="absolute top-0 left-0 w-full h-full"
          />
        </div>
      </div>
    ))}
      </div>
      <div className='mt-8'>
    {topics?.map((topic,index)=>(
      <div className='mt-10 p-5 bg-secondary rounded-2xl' key={index}>
        <h2 className='font-bold text-lg text-primary '>{index+1}. {topic?.topic}</h2>
        <div dangerouslySetInnerHTML={{__html:topic?.content}}
         style={{
          lineHeight:'2.5'
         }}
         ></div>
      </div>
    ))}
      </div>
    </div>
  )
}

export default ChapterContenet