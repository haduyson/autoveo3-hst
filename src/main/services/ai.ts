import { Logger } from './logger';
import { Character, Scene, Prompt, AIProvider } from '@shared/types';
import { nanoid } from 'nanoid';

const logger = new Logger('AIService');

interface GenerationOptions {
  provider: AIProvider;
  apiKeys: string[];
  language: string;
  style: string;
}

export class AIService {
  private static currentKeyIndex = 0;

  // Rotate API keys to distribute load
  private static getNextApiKey(keys: string[]): string {
    if (keys.length === 0) {
      throw new Error('No API keys available');
    }

    const key = keys[this.currentKeyIndex];
    this.currentKeyIndex = (this.currentKeyIndex + 1) % keys.length;
    return key;
  }

  // Generate characters using AI
  static async generateCharacters(
    content: string,
    options: GenerationOptions
  ): Promise<Character[]> {
    try {
      logger.info(`Generating characters with ${options.provider}...`);
      const apiKey = this.getNextApiKey(options.apiKeys);

      const prompt = `
Bạn là một chuyên gia sáng tạo nhân vật cho video ${options.style}.
Ngôn ngữ: ${options.language}

Dựa trên nội dung sau, hãy tạo ra 3-5 nhân vật chi tiết:
${content}

Yêu cầu:
- Mỗi nhân vật có tên, ngoại hình, tính cách cụ thể
- Phù hợp với phong cách ${options.style}
- Mô tả ngắn gọn, sinh động (3-5 dòng)

Trả về JSON array với format:
[
  {
    "name": "Tên nhân vật",
    "description": "Mô tả chi tiết về ngoại hình, tính cách, vai trò..."
  }
]
`;

      const response = await this.callAI(options.provider, apiKey, prompt);
      const characters = this.parseCharactersResponse(response);

      logger.success(`Generated ${characters.length} characters`);
      return characters;
    } catch (error) {
      logger.error('Failed to generate characters', error);
      throw error;
    }
  }

  // Generate scenes using AI
  static async generateScenes(
    content: string,
    characters: Character[],
    options: GenerationOptions
  ): Promise<Scene[]> {
    try {
      logger.info(`Generating scenes with ${options.provider}...`);
      const apiKey = this.getNextApiKey(options.apiKeys);

      const charactersInfo = characters.map((c) => `Character ${c.id}: ${c.detailedDescription}`).join('\n');

      const prompt = `
Bạn là một chuyên gia kịch bản video ${options.style}.
Ngôn ngữ: ${options.language}

Dựa trên nội dung và nhân vật sau, hãy tạo 5-10 cảnh quay:

Nội dung: ${content}

Nhân vật:
${charactersInfo}

Yêu cầu:
- Mỗi cảnh có tiêu đề và mô tả chi tiết
- Phù hợp với phong cách ${options.style}
- Mô tả cảnh quay cụ thể: bối cảnh, hành động, cảm xúc (3-5 dòng)

Trả về JSON array với format:
[
  {
    "title": "Tiêu đề cảnh",
    "description": "Mô tả chi tiết về bối cảnh, nhân vật, hành động..."
  }
]
`;

      const response = await this.callAI(options.provider, apiKey, prompt);
      const scenes = this.parseScenesResponse(response);

      logger.success(`Generated ${scenes.length} scenes`);
      return scenes;
    } catch (error) {
      logger.error('Failed to generate scenes', error);
      throw error;
    }
  }

  // Generate prompts for VEO3 using AI
  static async generatePrompts(
    content: string,
    characters: Character[],
    scenes: Scene[],
    count: number,
    options: GenerationOptions
  ): Promise<Prompt[]> {
    try {
      logger.info(`Generating ${count} prompts with ${options.provider}...`);
      const apiKey = this.getNextApiKey(options.apiKeys);

      const charactersInfo = characters.map((c) => `Character ${c.id}: ${c.detailedDescription}`).join('\n');
      const scenesInfo = scenes.map((s) => `Scene ${s.id}: ${s.detailedDescription}`).join('\n');

      const prompt = `
Bạn là một chuyên gia tạo prompt cho VEO3 (Google video generation AI).
Ngôn ngữ: ${options.language}
Phong cách: ${options.style}

Dựa trên thông tin sau, hãy tạo ${count} prompts cho VEO3:

Nội dung: ${content}

Nhân vật:
${charactersInfo}

Cảnh quay:
${scenesInfo}

Yêu cầu:
- Mỗi prompt dài 100-150 từ
- Mô tả cụ thể: camera angle, lighting, character actions, mood
- Phù hợp với phong cách ${options.style}
- Tối ưu cho VEO3 AI video generation

Trả về JSON array với format:
[
  {
    "text": "Prompt text cho VEO3...",
    "sceneId": "scene_id_nếu_có"
  }
]
`;

      const response = await this.callAI(options.provider, apiKey, prompt);
      const prompts = this.parsePromptsResponse(response, count);

      logger.success(`Generated ${prompts.length} prompts`);
      return prompts;
    } catch (error) {
      logger.error('Failed to generate prompts', error);
      throw error;
    }
  }

  // Call AI API (Gemini or OpenAI)
  private static async callAI(provider: AIProvider, apiKey: string, prompt: string): Promise<string> {
    if (provider === 'gemini') {
      return this.callGemini(apiKey, prompt);
    } else {
      return this.callOpenAI(apiKey, prompt);
    }
  }

  // Call Google Gemini API
  private static async callGemini(apiKey: string, prompt: string): Promise<string> {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }],
          }],
        }),
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      logger.error('Gemini API call failed', error);
      throw error;
    }
  }

  // Call OpenAI API
  private static async callOpenAI(apiKey: string, prompt: string): Promise<string> {
    try {
      const url = 'https://api.openai.com/v1/chat/completions';

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      logger.error('OpenAI API call failed', error);
      throw error;
    }
  }

  // Parse characters from AI response
  private static parseCharactersResponse(response: string): Character[] {
    try {
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('No JSON array found in response');
      }

      const data = JSON.parse(jsonMatch[0]);
      return data.map((item: any) => ({
        id: nanoid(),
        name: item.name,
        description: item.description,
        createdAt: new Date(),
      }));
    } catch (error) {
      logger.error('Failed to parse characters response', error);
      throw error;
    }
  }

  // Parse scenes from AI response
  private static parseScenesResponse(response: string): Scene[] {
    try {
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('No JSON array found in response');
      }

      const data = JSON.parse(jsonMatch[0]);
      return data.map((item: any) => ({
        id: nanoid(),
        title: item.title,
        description: item.description,
        createdAt: new Date(),
      }));
    } catch (error) {
      logger.error('Failed to parse scenes response', error);
      throw error;
    }
  }

  // Parse prompts from AI response
  private static parsePromptsResponse(response: string, expectedCount: number): Prompt[] {
    try {
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('No JSON array found in response');
      }

      const data = JSON.parse(jsonMatch[0]);
      return data.slice(0, expectedCount).map((item: any) => ({
        id: nanoid(),
        text: item.text,
        sceneId: item.sceneId,
        status: 'pending' as const,
        createdAt: new Date(),
      }));
    } catch (error) {
      logger.error('Failed to parse prompts response', error);
      throw error;
    }
  }
}
