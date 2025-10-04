
import { db } from '@/config/db';
import { courseTable } from '@/config/schema';
import { auth, currentUser } from '@clerk/nextjs/server';
import {
  GoogleGenAI,
} from '@google/genai';
import axios from 'axios';
import { NextResponse } from 'next/server';


const PROMPT =`Generate Learning Course depends on follwing details.in which Make Sure to add Course Name,Description,Chapter Name Image Prompt(Create a modern,flat-style 2D digital illustration representing user Topic.include UI/UX elemnets such as mockup screens,text blocks,icons,buttons,and creative workspace tools.Add symbolic elements realted to user Courses,like sticky notes,design components,and visual aids. Use a vibrant color palette (blues,purples,oranges) with a clean,professional look.The illustration should feel creative,teach-savvy,and educational,ideal for visualizing concepts in user Course)for Course Banner in 3d format,Topic under each chapters,Duration for each chapters etc,in JSON format only
schema:
{
"course" :{
"name" : "string",
"description" : "string",
"category" : "string",
"level" : "string",
"includeVideo" : "boolean",
"noOfChapters" : "number",
"chapters":[
{
"chaptersName" : "string",
"duration" : "string",
"topics":[
"string"
],
"imagePrompt":"string"
}
]
}
}
,User input:`

export  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

export async function POST(req) {
    const {courseId,...formData} = await req.json();
    const user = await currentUser();
    const {has} = await auth()
    const hasPremiumAccess = has({plan:'starter'})

 
  const tools = [
    {
      googleSearch: {},
    },
  ];
 
  const model = 'gemini-2.0-flash';
  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: PROMPT+JSON.stringify(formData),
        },
      ],
    },
  ];

  // If User Alerady created any Course?

  if(!hasPremiumAccess){
    const result = await db.select().from(courseTable)
    .where(eq(courseTable.userEmail,user?.primaryEmailAddress?.emailAddress));

    if (result?.length>=1)
    {
      return NextResponse.json({'resp' : 'limit exceed'})
    }
  }
 const stream = await ai.models.generateContentStream({
  model,
  tools,
  contents,
});

let RawResp = '';
for await (const event of stream) {
  if (event.candidates) {
    RawResp += event.candidates[0]?.content?.parts?.[0]?.text || '';
  }
}

const RawJson = RawResp.replace('```json', '').replace('```', '');
const JSONResp = JSON.parse(RawJson);
const ImagePrompt = JSONResp.course?.chapters?.[0]?.imagePrompt;


//generate Image

const bannerImageUrl = await GeneratrImage(ImagePrompt)


//save the data is database

const result = await db.insert(courseTable).values({
    ...formData,
    courseJson:JSONResp,
    userEmail : user?.primaryEmailAddress?.emailAddress,
    cid:courseId,
    bannerImageUrl : bannerImageUrl


})

return NextResponse.json({courseId:courseId});

}

const GeneratrImage = async (imagePrompt) => {
  const BASE_URL = 'https://aigurulab.tech';
 const result = await axios.post(
  BASE_URL + '/api/generate-image',
  {
    width: 1024,
    height: 1024,
    input: imagePrompt,
    model: 'flux',
    aspectRatio: "16:9"
  },
  {
    headers: {
      'x-api-key': process.env.AI_GURU_LAB_API,
      'Content-Type': 'application/json',
    },
  }
);


  return result.data.image; // return Base64 or URL
};



    
