
import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Loader2Icon, Sparkle } from 'lucide-react'
import axios from 'axios'
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'


function AddNewCourseDialog({children}) {

    const router = useRouter();
    const [loading,setLoading]= useState(false);
    const [formData,SetFormData] = useState({
         name: '',
    description: '',    
    includeVideo: false,
    noOfChapters: 1,  
    level: '',
    category: ''
    });
    

    const onHandleInputChange = (field,value)=>{
        SetFormData (prev=>({
            ...prev,
            [field]:value
        }));
        console.log(formData);
    }

    const OnGenerate= async()=>{
        console.log(formData);
        const courseId = uuidv4();
        try{
        setLoading(true);
        const result = await axios.post('api/generate-course-layout',{
            ...formData,
            courseId:courseId
        });
      
        if(result.data.resp=='limit exceed')
        {
            toast.warning('please subscribe to plan!');
            router.push('/workspace/billing');
        }
        setLoading(false)
        router.push('/workspace/edit-course/'+result.data?.courseId);
    }
    catch(e)
    {
        setLoading(false)
        console.log(e)
    }
    }
  return (
   <Dialog>
  <DialogTrigger asChild>{children}</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create New Course Using Ai</DialogTitle>
      <DialogDescription asChild>
       <div className='flex flex-col gap-4 mt-5 '>
        <div>
            <label>Course Name</label>
            <Input placeholder='Course Name' onChange={(event)=>onHandleInputChange('name',event?.target.value)}/>
        </div>
        <div>
            <label>Course Description (Optional)</label>
            <Textarea placeholder='Course Description' onChange={(event)=>onHandleInputChange('Description',event?.target.value)}/>
        </div>
        <div>
            <label>No. of Chapters</label>
            <Input placeholder='No of Chapters' type='number' onChange={(event)=>onHandleInputChange('noOfChapters',event?.target.value)}/>
        </div>
        <div className='flex gap-3 items-center'>
            <label>Include Video</label>
            <Switch onCheckedChange={()=>onHandleInputChange('includeVideo',!formData?.includeVideo)}/>
        </div>
        <div>
            <label  className='mb-3'>Difficulty Level</label>
            <Select className='mt-1' onValueChange={(value)=>onHandleInputChange('level',value)}>
            <SelectTrigger className="w-full">
                <SelectValue placeholder="Difficulty Level" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="Beginner">Beginner </SelectItem>
                <SelectItem value="Moderate">Moderate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
            </Select>
        </div>
        <div>
            <label>Category</label>
            <Input placeholder='Category (Sperated by Comma)' onChange={(event)=>onHandleInputChange('category',event?.target.value)}/>
        </div>
        <div className='mt-5'>
            <Button className={'w-full'} onClick={OnGenerate} disabled={loading}>
                {loading?<Loader2Icon className='animate-spin'/>:
                <Sparkle/>}Generate Course</Button>
        </div>
       </div>
      </DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>
  )
}

export default AddNewCourseDialog