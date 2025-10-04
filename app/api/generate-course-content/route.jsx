import { NextResponse } from 'next/server';
import { ai } from '../generate-course-layout/route';
import axios from 'axios';
import { db } from '@/config/db';
import { courseTable } from '@/config/schema';
import { eq } from 'drizzle-orm';

const PROMPT = `depends on Chapter name and Topic Generate content for each topic in HTML and give response in JSON format.
Schema:{
chapterName:<>,
{
topic:<>,
content:<>
}
}
: User Input`;

export async function POST(req) {
  const { courseJson, courseTitle, courseId } = await req.json();

  const promises = courseJson?.chapters?.map(async (chapter) => {
    const model = 'gemini-2.0-flash';
    const contents = [
      {
        role: 'user',
        parts: [{ text: PROMPT + JSON.stringify(chapter) }],
      },
    ];

    const stream = await ai.models.generateContentStream({
      model,
      contents,
    });

    let RawResp = '';
    for await (const event of stream) {
      if (event.candidates && event.candidates[0]?.content?.parts?.[0]?.text) {
        const response = event;
        console.log(response.candidates[0].content.parts[0].text); // logs stream chunks
        RawResp += response.candidates[0].content.parts[0].text;
      }
    }

    const RawJson = RawResp.replace(/```json/g, '').replace(/```/g, '');

    let parsed;
    try {
      parsed = JSON.parse(RawJson);
    } catch (e) {
      console.error('Failed to parse AI JSON:', RawResp);
      parsed = { chapterName: chapter.name || 'Unknown', topics: [] };
    }

    // Get YouTube videos for this chapter
    const youtubeData = await GetYoutubeVideo(chapter?.chaptersName || chapter?.name);

    console.log({
      youtubeVideo: youtubeData,
      courseData: parsed,
    });

    return {
      youtubeVideo: youtubeData,
      courseData: parsed,
    };
  }) || [];

  const CourseContent = await Promise.all(promises);

  //save to Database

  const dbResp = await db.update(courseTable).set({
    courseContent: CourseContent
  }).where(eq(courseTable.cid,courseId));

  return NextResponse.json({
    courseName: courseTitle,
    CourseContent,
  });
}


const YOUTUBE_BASE_URL = 'https://www.googleapis.com/youtube/v3/search';

const GetYoutubeVideo = async (topic) => {
  try {
    const params = {
      part: 'snippet',
      q: topic,
      maxResults: 4,
      type: 'video',
      key: process.env.YOUTUBE_API_KEY,
    };

    const resp = await axios.get(YOUTUBE_BASE_URL, { params });
    const youtubeVideoListResp = resp.data.items;

    const youtubeVideoList = youtubeVideoListResp.map((item) => ({
      videoId: item.id?.videoId,
      title: item?.snippet?.title,
    }));

    console.log('youtubeVideoList', youtubeVideoList);
    return youtubeVideoList;
  } catch (error) {
    console.error('YouTube API error:', error.response?.data || error.message);
    return [];
  }
};
