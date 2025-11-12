import { Logger } from './logger';
import { exec } from 'child_process';
import { promisify } from 'util';
import path from 'path';
import fs from 'fs';

const execAsync = promisify(exec);
const logger = new Logger('VideoService');

export class VideoService {
  // Merge multiple videos into one
  static async mergeVideos(videoPaths: string[], outputPath: string): Promise<string> {
    try {
      logger.info(`Merging ${videoPaths.length} videos...`);

      // Create temp file list for FFmpeg
      const listPath = path.join(path.dirname(outputPath), 'merge_list.txt');
      const fileList = videoPaths.map((p) => `file '${p}'`).join('\n');
      fs.writeFileSync(listPath, fileList);

      // FFmpeg command to merge videos
      const command = `ffmpeg -f concat -safe 0 -i "${listPath}" -c copy "${outputPath}"`;

      await execAsync(command);

      // Clean up temp file
      fs.unlinkSync(listPath);

      logger.success(`Videos merged: ${outputPath}`);
      return outputPath;
    } catch (error) {
      logger.error('Failed to merge videos', error);
      throw error;
    }
  }

  // Add watermark to video
  static async addWatermark(
    videoPath: string,
    watermarkPath: string,
    outputPath: string,
    ratio: '16:9' | '9:16'
  ): Promise<string> {
    try {
      logger.info('Adding watermark to video...');

      // Position watermark based on video ratio
      const position = ratio === '16:9' ? 'overlay=W-w-10:H-h-10' : 'overlay=W-w-10:10';

      // FFmpeg command to add watermark
      const command = `ffmpeg -i "${videoPath}" -i "${watermarkPath}" -filter_complex "${position}" "${outputPath}"`;

      await execAsync(command);

      logger.success(`Watermark added: ${outputPath}`);
      return outputPath;
    } catch (error) {
      logger.error('Failed to add watermark', error);
      throw error;
    }
  }

  // Add frame to video
  static async addFrame(
    videoPath: string,
    framePath: string,
    outputPath: string,
    ratio: '16:9' | '9:16'
  ): Promise<string> {
    try {
      logger.info('Adding frame to video...');

      // Scale video to fit inside frame
      const scale = ratio === '16:9' ? 'scale=1920:1080' : 'scale=1080:1920';

      // FFmpeg command to add frame
      const command = `ffmpeg -i "${framePath}" -i "${videoPath}" -filter_complex "[1:v]${scale}[v];[0:v][v]overlay=(W-w)/2:(H-h)/2" "${outputPath}"`;

      await execAsync(command);

      logger.success(`Frame added: ${outputPath}`);
      return outputPath;
    } catch (error) {
      logger.error('Failed to add frame', error);
      throw error;
    }
  }

  // Detect video ratio
  static async detectRatio(videoPath: string): Promise<'16:9' | '9:16' | 'unknown'> {
    try {
      logger.info('Detecting video ratio...');

      // FFprobe command to get video dimensions
      const command = `ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "${videoPath}"`;

      const { stdout } = await execAsync(command);
      const [width, height] = stdout.trim().split(',').map(Number);

      if (!width || !height) {
        return 'unknown';
      }

      // Calculate ratio
      const ratio = width / height;

      if (Math.abs(ratio - 16 / 9) < 0.1) {
        return '16:9';
      } else if (Math.abs(ratio - 9 / 16) < 0.1) {
        return '9:16';
      }

      return 'unknown';
    } catch (error) {
      logger.error('Failed to detect ratio', error);
      return 'unknown';
    }
  }

  // Get video duration
  static async getDuration(videoPath: string): Promise<number> {
    try {
      const command = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${videoPath}"`;

      const { stdout } = await execAsync(command);
      return parseFloat(stdout.trim());
    } catch (error) {
      logger.error('Failed to get video duration', error);
      return 0;
    }
  }

  // Add audio to video
  static async addAudio(
    videoPath: string,
    audioPath: string,
    outputPath: string
  ): Promise<string> {
    try {
      logger.info('Adding audio to video...');

      // FFmpeg command to replace audio
      const command = `ffmpeg -i "${videoPath}" -i "${audioPath}" -c:v copy -map 0:v:0 -map 1:a:0 -shortest "${outputPath}"`;

      await execAsync(command);

      logger.success(`Audio added: ${outputPath}`);
      return outputPath;
    } catch (error) {
      logger.error('Failed to add audio', error);
      throw error;
    }
  }

  // Extract audio from video
  static async extractAudio(videoPath: string, outputPath: string): Promise<string> {
    try {
      logger.info('Extracting audio from video...');

      // FFmpeg command to extract audio
      const command = `ffmpeg -i "${videoPath}" -vn -acodec copy "${outputPath}"`;

      await execAsync(command);

      logger.success(`Audio extracted: ${outputPath}`);
      return outputPath;
    } catch (error) {
      logger.error('Failed to extract audio', error);
      throw error;
    }
  }
}
