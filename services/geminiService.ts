
import { GoogleGenAI, Type } from "@google/genai";
import { Post } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateMockFeed = async (): Promise<Post[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a realistic JSON array of 5 social media posts for a corporate social network. Users are professionals like 'Software Engineer', 'Product Manager', 'UX Designer'. Posts should be about tech, work-life balance, project milestones, or interesting articles. Each post should have an author with a name, title, and an avatarUrl from picsum.photos. Include a realistic `createdAt` timestamp. Also, generate 0 to 3 comments for each post, each with its own author. Include 0 to 10 reactions per post with random userIds and reaction types from the available enum. Occasionally include a mediaUrl from picsum.photos for some posts.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              author: { 
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING },
                  avatarUrl: { type: Type.STRING },
                  title: { type: Type.STRING },
                }
              },
              content: { type: Type.STRING },
              mediaUrl: { type: Type.STRING, nullable: true },
              createdAt: { type: Type.STRING },
              comments: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    author: { 
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        name: { type: Type.STRING },
                        avatarUrl: { type: Type.STRING },
                        title: { type: Type.STRING },
                      }
                    },
                    content: { type: Type.STRING },
                    createdAt: { type: Type.STRING },
                  }
                }
              },
              reactions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    userId: { type: Type.STRING },
                    type: { type: Type.STRING, enum: ['👍', '❤️', '🎉', '💡'] }
                  }
                }
              }
            }
          }
        },
      },
    });
    
    const jsonStr = response.text.trim();
    const posts = JSON.parse(jsonStr);
    return posts as Post[];

  } catch (error) {
    console.error("Error generating mock feed:", error);
    // Return some static fallback data in case of API error
    return [
      {
        id: '1',
        author: { id: 'user1', name: 'Jane Doe', avatarUrl: 'https://picsum.photos/200', title: 'Frontend Engineer' },
        content: 'Excited to share that our new feature has launched! Big thanks to the entire team for their hard work. #frontend #react #launchday',
        createdAt: new Date().toISOString(),
        comments: [],
        reactions: [],
      }
    ];
  }
};
