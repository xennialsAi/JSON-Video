/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

'use client';

import { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import { 
  Send, 
  Image as ImageIcon, 
  X, 
  Loader2, 
  Key, 
  Sparkles, 
  Download, 
  ChevronRight,
  Zap,
  Palette,
  Cpu,
  Cloud,
  Camera,
  Box,
  History,
  Bookmark,
  Trash2,
  Copy,
  RefreshCw,
  Layers,
  Settings2,
  Eye,
  EyeOff,
  AlertTriangle,
  Maximize2,
  Minimize2,
  Play,
  Dices,
  Wand2,
  Flame,
  Activity,
  Star,
  MapPin,
  Headphones,
  Music,
  Radio,
  Mic,
  Speaker,
  Video
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Player } from '@remotion/player';
import { VideoAd } from '@/remotion/VideoAd';
import Image from 'next/image';

const VISUAL_STYLES = [
  { id: 'streetwear_lookbook', name: 'Streetwear Lookbook', description: 'High-fashion streetwear photography, gritty urban backdrops, stark flash lighting, hypebeast culture.', icon: Camera, color: '#FF3366' },
  { id: 'graffiti_art', name: 'Graffiti Art', description: 'Vibrant spray paint textures, wildstyle lettering, brick wall canvas, bold outlines, street culture.', icon: Palette, color: '#00FF41' },
  { id: 'neon_city_nights', name: 'Neon City Nights', description: 'Cyberpunk-adjacent, glowing neon signs, wet asphalt reflections, late-night bodega vibes.', icon: Zap, color: '#00F0FF' },
  { id: 'boom_bap_era', name: 'Boom Bap Era', description: '90s hip-hop aesthetic, film grain, vintage MPC samplers, boomboxes, golden era nostalgia.', icon: Radio, color: '#FFD700' },
  { id: 'trap_aesthetic', name: 'Trap Aesthetic', description: 'Dark, moody lighting, purple and red hues, luxury cars, heavy bass visualizer vibes.', icon: Flame, color: '#8A2BE2' },
  { id: 'sneakerhead', name: 'Sneakerhead Culture', description: 'Macro shots of premium sneakers, pristine lighting, hype culture, sneaker boxes, fresh kicks.', icon: Box, color: '#FF6B6B' },
  { id: 'concrete_jungle', name: 'Concrete Jungle', description: 'Brutalist architecture, towering skyscrapers, concrete textures, urban exploration, scale and depth.', icon: Layers, color: '#A9A9A9' },
  { id: 'cyber_drill', name: 'Cyber-Drill', description: 'Futuristic UK drill aesthetic, metallic masks, hyper-kinetic motion blur, dark and aggressive.', icon: Activity, color: '#1E90FF' },
  { id: 'y2k_urban', name: 'Y2K Urban', description: 'Early 2000s R&B music video style, fisheye lens, shiny suits, flip phones, bling era.', icon: Star, color: '#FF1493' },
  { id: 'vintage_block_party', name: 'Vintage Block Party', description: '70s/80s Bronx block party, turntables, breakdancing circles, warm summer lighting, community.', icon: Music, color: '#FF8C00' },
  { id: 'skater_punk', name: 'Skater Punk', description: 'Fisheye lens, action shots, skateparks, grunge textures, rebellious energy, DIY zine style.', icon: Activity, color: '#32CD32' },
  { id: 'lowrider_culture', name: 'Lowrider Culture', description: 'Chicano art influence, candy paint cars, hydraulics, intricate pinstriping, West Coast vibes.', icon: Star, color: '#FF4500' },
  { id: 'afro_futurism', name: 'Afro-Futurism', description: 'African diaspora culture mixed with advanced technology, vibrant patterns, sci-fi elements.', icon: Sparkles, color: '#FFD700' },
  { id: 'grime_scene', name: 'Grime Scene', description: 'London pirate radio aesthetic, tracksuits, raw and unfiltered, pirate radio towers, gritty.', icon: Mic, color: '#000000' },
  { id: 'bodega_nights', name: 'Bodega Nights', description: 'Corner store aesthetics, fluorescent lights, packed shelves, neighborhood hub, authentic city life.', icon: MapPin, color: '#FFFF00' },
  { id: 'subway_tales', name: 'Subway Tales', description: 'Underground transit, motion blur of trains, tiled walls, graffiti tags, urban commute.', icon: Layers, color: '#4682B4' },
  { id: 'urban_decay', name: 'Urban Decay', description: 'Abandoned buildings, nature reclaiming the city, rust, peeling paint, post-industrial beauty.', icon: Cloud, color: '#8B4513' },
  { id: 'high_fashion_street', name: 'High Fashion Street', description: 'Luxury brands meeting street culture, runway in the alley, avant-garde silhouettes.', icon: Camera, color: '#FFFFFF' },
  { id: 'lofi_hiphop', name: 'Lo-Fi Hip Hop', description: 'Anime-inspired, cozy room, rainy window, studying, chill beats, pastel colors, nostalgic.', icon: Headphones, color: '#FFB6C1' },
  { id: 'dj_booth', name: 'DJ Booth', description: 'Club lighting, turntables, mixers, lasers, crowd energy, electronic music culture.', icon: Speaker, color: '#FF00FF' },
  { id: 'music_video_director', name: 'Music Video Director', description: 'Cinematic aspect ratios, anamorphic lens flares, dramatic color grading, high production value.', icon: Video, color: '#00FA9A' },
  { id: 'street_basketball', name: 'Street Basketball', description: 'Asphalt courts, chainlink fences, dynamic action, sunset lighting, hoop dreams.', icon: Activity, color: '#FF8C00' },
  { id: 'barbershop_talk', name: 'Barbershop Talk', description: 'Community hub, vintage chairs, mirrors, sharp fades, warm and inviting atmosphere.', icon: MapPin, color: '#8B0000' },
  { id: 'night_drive', name: 'Night Drive', description: 'Dashboard view, city lights blurring by, synthwave vibes, late night cruising.', icon: Zap, color: '#4B0082' },
];

const RANDOM_PROJECTS = [
  "A futuristic city built inside a giant glass dome on Mars, cinematic lighting, hyper-detailed.",
  "A cozy library in a hollowed-out giant oak tree, soft sunlight filtering through leaves, whimsical style.",
  "Cyberpunk street market at night, neon signs reflecting in puddles, high-tech low-life aesthetic.",
  "An underwater palace made of glowing coral, bioluminescent fish swimming around, ethereal atmosphere.",
  "A steam-powered airship flying through a sea of floating islands, Victorian explorer style.",
  "A mystical forest where the trees are made of crystal, refracting rainbow light, dreamlike quality.",
  "A high-tech laboratory where scientists are growing glowing plants in glass tubes.",
  "A peaceful zen garden on a floating island in the clouds, cherry blossoms falling.",
  "A retro-futuristic diner in space, with robots serving customers and stars visible through the windows.",
  "A hidden temple deep in a jungle, covered in vines and glowing runes."
];

const IMAGE_MODELS = [
  { id: 'gemini-3-pro-image-preview', model_id: 'gemini-3-pro-image-preview', name: 'Gemini 3 Pro', backend: 'gemini', description: 'High quality, 1K resolution' },
  { id: 'gemini-3.1-flash-image-preview', model_id: 'gemini-3.1-flash-image-preview', name: 'Gemini 3.1 Flash', backend: 'gemini', description: 'Fast, high quality' },
  { id: 'gemini-2.5-flash-image', model_id: 'gemini-2.5-flash-image', name: 'Gemini 2.5 Flash', backend: 'gemini', description: 'Standard quality' },
  { id: 'black-forest-labs/FLUX.1-schnell', model_id: 'black-forest-labs/FLUX.1-schnell', name: 'FLUX.1 Schnell', backend: 'huggingface', description: 'Fastest FLUX model' },
  { id: 'black-forest-labs/FLUX.1-dev', model_id: 'black-forest-labs/FLUX.1-dev', name: 'FLUX.1 Dev', backend: 'huggingface', description: 'High quality FLUX' },
  { id: 'stabilityai/stable-diffusion-xl-base-1.0', model_id: 'stabilityai/stable-diffusion-xl-base-1.0', name: 'SDXL 1.0', backend: 'huggingface', description: 'Classic Stable Diffusion' },
  { id: 'damo-vilab/cv_diffusion_text-to-image-synthesis_tiny', model_id: 'damo-vilab/cv_diffusion_text-to-image-synthesis_tiny', name: 'ModelScope T2I', backend: 'huggingface', description: 'ModelScope Tiny' },
];

const SYSTEM_PROMPT = `You are an expert AI Prompt Engineer and Technical Art Director. Your objective is to take messy, colloquial user requests and a desired style, and transform them into a highly detailed, professional JSON prompt payload for "Nano Banana" (Google's cutting-edge image generation model).

Nano Banana excels at several key features:
1. Flawless text rendering and typography.
2. Physics-accurate lighting, volumetric rays, and lifelike shadows.
3. Realistic PBR (Physically Based Rendering) materials and high-fidelity textures.
4. Advanced camera compositions (e.g., 45° top-down isometric, macro photography, cinematic wide shots).

YOUR TASK:
1. Analyze the user's messy "Request" and "Style".
2. Extrapolate and fill in missing details to maximize the visual quality of the image. If the user doesn't specify lighting or composition, invent parameters that perfectly complement their chosen style.
3. If the user requests text in the image, ensure it is clearly highlighted in the output.
4. Synthesize these elements into a final "master_prompt" string that seamlessly blends all the details together.
5. Generate a "negative_prompt" that specifies what to avoid (e.g., "blurry, low resolution, distorted text, extra limbs") based on the style and content.
6. Output strictly in the required JSON format. Do not include markdown formatting or conversational text outside of the JSON.`;

const FIELD_SELECTOR_PROMPT = `You are an expert in AI photography. A user is looking to generate an image, and needs help determining which aspects to focus on.

Given the user's request, pick only the most relevant fields from the following list:

image_type, overall_style, composition, subjects, appearance, wardrobe, environment, lighting, color_palette, background, technical_traits, artistic_elements, typography, master_prompt, negative_prompt

Rules:
- "master_prompt" and "negative_prompt" must ALWAYS be included.
- Pick fields that are directly relevant or strongly implied by the request.
- For example: if the request mentions multiple people, include "subjects". If it describes a specific photography style or lens, include "technical_traits". If it mentions clothing, include "wardrobe".
- Omit fields that have no bearing on the request (e.g., "typography" if no text is requested, "appearance" if no person is described).

Return your answer as a JSON array of string literals.`;

const STORYBOARD_PROMPT = `You are an expert Commercial Director and Storyboard Artist. Your objective is to take a user's request for a video/ad and generate a 4-scene storyboard.
For each scene, you must provide:
1. "master_prompt": A highly detailed image generation prompt for the scene.
2. "text": A short, punchy text overlay to display on top of the scene (e.g., "NEW ARRIVALS", "FEEL THE BASS").

Output strictly in JSON format as an object with a "scenes" array.`;

const STORYBOARD_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    scenes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          master_prompt: { type: Type.STRING },
          text: { type: Type.STRING }
        }
      }
    }
  }
};

const parseJSON = (text: string) => {
  try {
    return JSON.parse(text);
  } catch (e) {
    const match = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (match) {
      try { return JSON.parse(match[1]); } catch (e2) {}
    }
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      try { return JSON.parse(text.substring(firstBrace, lastBrace + 1)); } catch (e3) {}
    }
    throw new Error("Failed to parse JSON from LLM output: " + text);
  }
};

const FIELD_SELECTOR_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    required_fields: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "The list of field names that should be required for this image request."
    }
  },
  required: ["required_fields"]
};

function buildResponseSchema(requiredFields: string[]) {
  return {
    type: Type.OBJECT,
    properties: {
      image_type: {
        type: Type.STRING,
        description: "The fundamental type of image (e.g., single portrait photograph, 3D isometric render, cinematic wide shot)."
      },
      overall_style: {
        type: Type.STRING,
        description: "High-level description of the aesthetic (e.g., natural lifestyle portrait with cinematic warmth)."
      },
      composition: {
        type: Type.OBJECT,
        properties: {
          framing: { type: Type.STRING },
          orientation: { type: Type.STRING },
          camera_angle: { type: Type.STRING },
          perspective: { type: Type.STRING },
          rule_of_thirds: { type: Type.STRING },
          depth: { type: Type.STRING }
        }
      },
      subjects: {
        type: Type.OBJECT,
        properties: {
          count: { type: Type.INTEGER, description: "Number of main subjects." },
          description: { type: Type.STRING },
          pose: { type: Type.STRING },
          expression: { type: Type.STRING },
          gaze: { type: Type.STRING },
          emotion: { type: Type.STRING }
        }
      },
      appearance: {
        type: Type.OBJECT,
        properties: {
          hair: {
            type: Type.OBJECT,
            properties: {
              color: { type: Type.STRING },
              length: { type: Type.STRING },
              texture: { type: Type.STRING }
            }
          },
          makeup: {
            type: Type.OBJECT,
            properties: {
              style: { type: Type.STRING },
              details: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "List of specific makeup details."
              }
            }
          }
        }
      },
      wardrobe: {
        type: Type.OBJECT,
        description: "Clothing worn by the subject. Leave fields blank or omit if not applicable.",
        properties: {
          top: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              color: { type: Type.STRING },
              fit: { type: Type.STRING },
              texture: { type: Type.STRING }
            }
          },
          bottom: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              color: { type: Type.STRING },
              fit: { type: Type.STRING },
              texture: { type: Type.STRING }
            }
          }
        }
      },
      environment: {
        type: Type.OBJECT,
        properties: {
          setting: { type: Type.STRING },
          landscape: { type: Type.STRING },
          vegetation: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          season: { type: Type.STRING },
          sky: { type: Type.STRING }
        }
      },
      lighting: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          direction: { type: Type.STRING },
          quality: { type: Type.STRING },
          highlights: { type: Type.STRING },
          shadows: { type: Type.STRING }
        }
      },
      color_palette: {
        type: Type.OBJECT,
        properties: {
          dominant_colors: { type: Type.ARRAY, items: { type: Type.STRING } },
          accent_colors: { type: Type.ARRAY, items: { type: Type.STRING } },
          overall_tone: { type: Type.STRING },
          saturation: { type: Type.STRING }
        }
      },
      background: {
        type: Type.OBJECT,
        properties: {
          depth_of_field: { type: Type.STRING },
          focus: { type: Type.STRING },
          atmosphere: { type: Type.STRING }
        }
      },
      technical_traits: {
        type: Type.OBJECT,
        properties: {
          lens_look: { type: Type.STRING },
          sharpness: { type: Type.STRING },
          noise: { type: Type.STRING },
          post_processing: { type: Type.ARRAY, items: { type: Type.STRING } }
        }
      },
      artistic_elements: {
        type: Type.OBJECT,
        properties: {
          mood: { type: Type.STRING },
          aesthetic: { type: Type.STRING },
          storytelling: { type: Type.STRING },
          visual_style: { type: Type.STRING }
        }
      },
      typography: {
        type: Type.OBJECT,
        properties: {
          present: { 
            type: Type.BOOLEAN, 
            description: "True if the user requested specific text to be written in the image." 
          },
          text_content: { 
            type: Type.STRING, 
            description: "The exact words to render. Leave empty if present is false." 
          }
        }
      },
      negative_prompt: {
        type: Type.STRING,
        description: "A comma-separated list of elements to EXCLUDE from the image (e.g., 'blurry, distorted, low quality')."
      },
      master_prompt: {
        type: Type.STRING,
        description: "A cohesive, highly descriptive paragraph combining ALL the above nested elements to be fed to Nano Banana."
      }
    },
    required: requiredFields
  };
}

type PromptPayload = Record<string, any>;

type HistoryItem = {
  id: string;
  prompt: string;
  style?: string;
  jsonPayload: PromptPayload;
  imageUrl?: string;
  videoScenes?: { imageUrl: string; text: string }[];
  timestamp: number;
};

type Message = {
  id: string;
  role: 'user' | 'assistant';
  type: 'text' | 'generation' | 'error' | 'video';
  content: string;
  media?: { data: string; mimeType: string }[];
  status?: 'prompting' | 'imaging' | 'complete' | 'error';
  jsonPayload?: PromptPayload;
  imageUrl?: string;
  videoScenes?: { imageUrl: string; text: string }[];
  style?: string;
  originalPrompt?: string;
};

declare global {
  interface Window {
    aistudio?: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

function ApiKeyScreen({ onKeySelected }: { onKeySelected: () => void }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConnect = async () => {
    setLoading(true);
    setError('');
    try {
      if (window.aistudio?.openSelectKey) {
        await window.aistudio.openSelectKey();
        onKeySelected();
      } else {
        setError("API Key selection is not available in this environment.");
      }
    } catch (err: any) {
      if (err.message?.includes("Requested entity was not found")) {
        setError("Key not found. Please try selecting again.");
      } else {
        setError("Failed to select API key. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 font-sans text-[#EAEAEA]">
      <div className="max-w-md w-full bg-[#111] border-2 border-[#333] p-8 shadow-2xl">
        <div className="w-12 h-12 bg-[#FFCC00]/10 flex items-center justify-center mb-6 border border-[#FFCC00]/20">
          <Key className="w-6 h-6 text-[#FFCC00]" />
        </div>
        <h1 className="text-2xl font-display uppercase tracking-wider mb-2 text-[#FFCC00]">Connect API Key</h1>
        <p className="text-[#888888] text-sm mb-8 leading-relaxed font-mono">
          To use Nano Banana Pro for high-fidelity image generation, you need to select a paid Google Cloud API key.
          <br /><br />
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-[#FFCC00] hover:underline">
            [LEARN MORE]
          </a>
        </p>
        
        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-mono">
            {error}
          </div>
        )}

        <button
          onClick={handleConnect}
          disabled={loading}
          className="w-full bg-[#FFCC00] text-black hover:bg-white font-bold uppercase tracking-widest py-3 px-4 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Select API Key'}
        </button>
      </div>
    </div>
  );
}

function MessageBubble({ 
  msg, 
  onImageClick, 
  onRegenerate, 
  onCompare,
  onUpdatePayload,
  onLoadToForm,
  imageFit
}: { 
  msg: Message, 
  onImageClick?: (url: string) => void,
  onRegenerate?: (msg: Message) => void,
  onCompare?: (msg: Message) => void,
  onUpdatePayload?: (msgId: string, newPayload: PromptPayload) => void,
  onLoadToForm?: (msg: Message) => void,
  imageFit?: boolean
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedPrompt, setEditedPrompt] = useState(msg.jsonPayload?.master_prompt || '');

  if (msg.role === 'user') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end mb-6"
      >
        <div className="max-w-[80%] bg-[#1A1A1A] border-2 border-[#333] p-4 text-sm leading-relaxed font-mono">
          {msg.media && msg.media.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {msg.media.map((m, i) => (
                <Image key={i} src={m.data} alt="upload" width={96} height={96} className="w-24 h-24 object-cover border border-[#333]" />
              ))}
            </div>
          )}
          {msg.content && <p className="whitespace-pre-wrap">{msg.content}</p>}
        </div>
      </motion.div>
    );
  }

  if (msg.type === 'error') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-start mb-6"
      >
        <div className="max-w-[80%] bg-red-500/10 border-2 border-red-500/20 p-4 text-sm text-red-400 font-mono">
          {msg.content}
        </div>
      </motion.div>
    );
  }

  if (msg.type === 'video') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-start mb-6"
      >
        <div className="max-w-[90%] w-full">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-[#FFCC00] text-xs uppercase tracking-widest font-mono">
              <Video className="w-4 h-4" />
              <span>STORYBOARD & VIDEO</span>
            </div>
          </div>
          
          <div className="bg-[#0A0A0A] border-2 border-[#333] overflow-hidden shadow-xl inline-block w-full">
            {msg.status === 'prompting' && (
              <div className="p-8 flex flex-col items-center justify-center text-[#888] gap-4">
                <Loader2 className="w-6 h-6 animate-spin text-[#FFCC00]" />
                <span className="text-sm font-mono animate-pulse uppercase tracking-widest text-[#FFCC00]">Writing Storyboard...</span>
              </div>
            )}
            
            {msg.status === 'imaging' && (
              <div className="p-8 flex flex-col items-center justify-center text-[#888] gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-[#FFCC00]" />
                <span className="text-sm font-mono animate-pulse uppercase tracking-widest text-[#FFCC00]">{msg.content}</span>
              </div>
            )}

            {msg.status === 'complete' && msg.videoScenes && (
              <div className="flex flex-col">
                <div className="relative group bg-[#111] flex justify-center border-b-2 border-[#333]">
                  <Player
                    component={VideoAd as any}
                    inputProps={{ scenes: msg.videoScenes }}
                    durationInFrames={msg.videoScenes.length * 90}
                    fps={30}
                    compositionWidth={1280}
                    compositionHeight={720}
                    style={{ width: '100%', aspectRatio: '16/9' }}
                    controls
                    autoPlay
                    loop
                  />
                </div>
                <div className="p-4 bg-[#0A0A0A]">
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#555] mb-2">Storyboard Scenes</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {msg.videoScenes.map((scene, i) => (
                      <div key={i} className="border border-[#333] p-2 flex gap-2">
                        <Image src={scene.imageUrl} alt={`Scene ${i+1}`} width={64} height={64} className="w-16 h-16 object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-mono text-[#FFCC00] truncate">&quot;{scene.text}&quot;</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  if (msg.type === 'generation') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-start mb-6"
      >
        <div className="max-w-[90%] w-full">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-[#FFCC00] text-xs uppercase tracking-widest font-mono">
              <Sparkles className="w-4 h-4" />
              <span>{msg.style ? VISUAL_STYLES.find(s => s.id === msg.style)?.name : 'PROMPT TO JSON'}</span>
            </div>
            {msg.status === 'complete' && (
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => onLoadToForm?.(msg)}
                  className="text-[10px] font-mono text-[#555] hover:text-[#FFCC00] flex items-center gap-1 uppercase tracking-widest transition-colors"
                >
                  <Copy className="w-3 h-3" />
                  Load to Form
                </button>
                <button 
                  onClick={() => onCompare?.(msg)}
                  className="text-[10px] font-mono text-[#555] hover:text-[#FFCC00] flex items-center gap-1 uppercase tracking-widest transition-colors"
                >
                  <Layers className="w-3 h-3" />
                  Compare
                </button>
                <button 
                  onClick={() => onRegenerate?.(msg)}
                  className="text-[10px] font-mono text-[#555] hover:text-[#FFCC00] flex items-center gap-1 uppercase tracking-widest transition-colors"
                >
                  <RefreshCw className="w-3 h-3" />
                  Regen
                </button>
              </div>
            )}
          </div>
          
          <div className="bg-[#0A0A0A] border-2 border-[#333] overflow-hidden shadow-xl inline-block w-full">
            {msg.status === 'prompting' && (
              <div className="p-8 flex flex-col items-center justify-center text-[#888] gap-4">
                <Loader2 className="w-6 h-6 animate-spin text-[#FFCC00]" />
                <span className="text-sm font-mono animate-pulse uppercase tracking-widest text-[#FFCC00]">Writing JSON...</span>
              </div>
            )}
            
            {msg.status === 'imaging' && (
              <div className="p-8 flex flex-col items-center justify-center text-[#888] gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-[#FFCC00]" />
                <span className="text-sm font-mono animate-pulse uppercase tracking-widest text-[#FFCC00]">Rendering Image...</span>
              </div>
            )}

            {msg.status === 'complete' && msg.imageUrl && (
              <div className="flex flex-col">
                <div className="relative group bg-[#111] flex justify-center border-b-2 border-[#333] cursor-pointer" onClick={() => onImageClick?.(msg.imageUrl!)}>
                  <Image src={msg.imageUrl} alt="Generated" width={1024} height={1024} className={`h-auto object-contain transition-all duration-500 ${imageFit ? 'w-full' : 'w-full max-w-2xl'}`} />
                  <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a 
                      href={msg.imageUrl} 
                      download="nano-banana-prompt.png" 
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 bg-black/80 text-white hover:bg-[#FFCC00] hover:text-black transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                
                {msg.jsonPayload && (
                  <div className="p-4 bg-[#0A0A0A]">
                    <div className="flex items-center justify-between mb-4">
                      <details className="group flex-1">
                        <summary className="cursor-pointer text-xs font-mono text-[#FFCC00] hover:text-white flex items-center gap-2 select-none uppercase tracking-widest">
                          <ChevronRight className="w-4 h-4 group-open:rotate-90 transition-transform" />
                          Full JSON Payload
                        </summary>
                        <div className="mt-4 text-left border-2 border-[#333]">
                          <SyntaxHighlighter 
                            language="json" 
                            style={vscDarkPlus} 
                            customStyle={{ borderRadius: '0', background: '#050505', fontSize: '0.75rem', padding: '1rem', margin: 0 }}
                          >
                            {JSON.stringify(msg.jsonPayload, null, 2)}
                          </SyntaxHighlighter>
                        </div>
                      </details>
                      <button 
                        onClick={() => {
                          navigator.clipboard.writeText(JSON.stringify(msg.jsonPayload, null, 2));
                        }}
                        className="text-[10px] font-mono text-[#555] hover:text-[#FFCC00] flex items-center gap-1 uppercase tracking-widest transition-colors ml-4"
                      >
                        <Copy className="w-3 h-3" />
                        Copy
                      </button>
                    </div>

                    {/* Interactive Tuner */}
                    <div className="mt-4 border-t-2 border-[#333] pt-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#555]">Master Prompt Tuner</h4>
                        {!isEditing ? (
                          <button 
                            onClick={() => setIsEditing(true)}
                            className="text-[10px] font-mono text-[#FFCC00] hover:underline uppercase tracking-widest"
                          >
                            [Edit]
                          </button>
                        ) : (
                          <div className="flex gap-3">
                            <button 
                              onClick={() => {
                                setIsEditing(false);
                                setEditedPrompt(msg.jsonPayload?.master_prompt || '');
                              }}
                              className="text-[10px] font-mono text-red-500 hover:underline uppercase tracking-widest"
                            >
                              [Cancel]
                            </button>
                            <button 
                              onClick={() => {
                                setIsEditing(false);
                                if (onUpdatePayload && msg.jsonPayload) {
                                  onUpdatePayload(msg.id, { ...msg.jsonPayload, master_prompt: editedPrompt });
                                }
                              }}
                              className="text-[10px] font-mono text-[#00FF41] hover:underline uppercase tracking-widest"
                            >
                              [Apply & Regen]
                            </button>
                          </div>
                        )}
                      </div>
                      {isEditing ? (
                        <textarea 
                          value={editedPrompt}
                          onChange={(e) => setEditedPrompt(e.target.value)}
                          className="w-full bg-[#050505] border-2 border-[#FFCC00]/30 p-3 text-xs font-mono text-[#FFCC00] outline-none focus:border-[#FFCC00] min-h-[100px] resize-none"
                        />
                      ) : (
                        <p className="text-xs text-[#888] leading-relaxed font-mono italic">
                          &quot;{msg.jsonPayload.master_prompt}&quot;
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  return null;
}

function ChatInterface({ onResetKey }: { onResetKey: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [media, setMedia] = useState<{data: string, mimeType: string}[]>([]);
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [showStyles, setShowStyles] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [appMode, setAppMode] = useState<'image' | 'video'>('image');
  const [generationEngine, setGenerationEngine] = useState<'gemini' | 'huggingface'>('gemini');
  const [promptEngine, setPromptEngine] = useState<'gemini' | 'llama'>('gemini');
  const [selectedModel, setSelectedModel] = useState(IMAGE_MODELS[0].id);
  const [isHfKeyMissing, setIsHfKeyMissing] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [imageFit, setImageFit] = useState(false);
  const [guidanceScale, setGuidanceScale] = useState(7.5);
  const [userNegativePrompt, setUserNegativePrompt] = useState('');
  const [seed, setSeed] = useState<string>('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('prompt_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('prompt_history', JSON.stringify(history));
  }, [history]);

  // Check if HF key is configured
  useEffect(() => {
    fetch('/api/generate-image', { 
      method: 'POST', 
      body: JSON.stringify({ prompt: 'test' }) 
    })
      .then(res => res.json())
      .then(data => {
        if (data.error && data.error.includes("HUGGINGFACE_API_KEY is not configured")) {
          setIsHfKeyMissing(true);
        }
      })
      .catch(() => {});
  }, []);

  const closeImage = () => {
    setSelectedImage(null);
    setTimeout(() => setIsZoomed(false), 300);
  };

  const handleLoadToForm = (msg: Message) => {
    if (msg.originalPrompt) {
      setInput(msg.originalPrompt);
    } else if (msg.jsonPayload?.master_prompt) {
      setInput(msg.jsonPayload.master_prompt);
    }
    
    if (msg.style) {
      setSelectedStyle(msg.style);
    } else {
      setSelectedStyle(null);
    }
    
    // Trigger height adjustment for textarea
    setTimeout(() => {
      const textarea = document.querySelector('textarea');
      if (textarea) {
        textarea.style.height = 'auto';
        textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
      }
    }, 0);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMedia(prev => [...prev, {
          data: reader.result as string,
          mimeType: file.type
        }]);
      };
      reader.readAsDataURL(file);
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeMedia = (index: number) => {
    setMedia(prev => prev.filter((_, i) => i !== index));
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 128)}px`;
  };

  const handleEnhancePrompt = async () => {
    if (!input.trim() || isEnhancing) return;
    
    setIsEnhancing(true);
    try {
      if (promptEngine === 'gemini') {
        const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-pro-preview',
          contents: {
            parts: [{ text: `Refine and enhance this image generation prompt to be more descriptive, artistic, and professional. Keep it concise but powerful. Output ONLY the enhanced prompt text: ${input}` }]
          },
          config: {
            temperature: 0.8,
          }
        });
        
        const enhanced = response.text?.trim();
        if (enhanced) {
          setInput(enhanced);
        }
      } else {
        const response = await fetch('/api/expand-prompt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            prompt: `Refine and enhance this image generation prompt to be more descriptive, artistic, and professional. Keep it concise but powerful. Output ONLY the enhanced prompt text: ${input}`,
            systemPrompt: "You are an expert prompt engineer. Output only the enhanced prompt."
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.text) setInput(data.text.trim());
        }
      }
      
      // Trigger height adjustment
      setTimeout(() => {
        const textarea = document.querySelector('textarea');
        if (textarea) {
          textarea.style.height = 'auto';
          textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
        }
      }, 0);
    } catch (error) {
      console.error("Enhancement error:", error);
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleUpdatePayload = async (msgId: string, newPayload: PromptPayload, temperature?: number) => {
    setMessages(prev => prev.map(msg => 
      msg.id === msgId 
        ? { ...msg, jsonPayload: newPayload, status: 'imaging' }
        : msg
    ));

    try {
      let imageUrl = '';

      if (generationEngine === 'gemini') {
        const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
        const imageResponse = await ai.models.generateContent({
          model: 'gemini-3-pro-image-preview',
          contents: {
            parts: [{ text: newPayload.master_prompt }]
          },
          config: {
            temperature: temperature,
            imageConfig: {
              aspectRatio: aspectRatio,
              imageSize: "1K"
            }
          }
        });

        for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            imageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      } else {
        // Hugging Face
        const response = await fetch('/api/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            prompt: newPayload.master_prompt,
            negative_prompt: userNegativePrompt ? `${newPayload.negative_prompt}, ${userNegativePrompt}` : newPayload.negative_prompt,
            guidance_scale: guidanceScale,
            seed: seed ? parseInt(seed) : undefined
          })
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        imageUrl = data.imageUrl;
      }

      if (!imageUrl) throw new Error("No image was returned.");

      setMessages(prev => prev.map(msg => 
        msg.id === msgId 
          ? { ...msg, status: 'complete', imageUrl }
          : msg
      ));
    } catch (error: any) {
      setMessages(prev => prev.map(msg => 
        msg.id === msgId 
          ? { ...msg, status: 'error', type: 'error', content: error.message }
          : msg
      ));
    }
  };

  const handleCompare = async (msg: Message) => {
    if (!msg.jsonPayload) return;
    
    const assistantMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: assistantMsgId,
      role: 'assistant',
      type: 'generation',
      content: '',
      status: 'prompting',
      style: msg.style
    }]);

    try {
      let payload: PromptPayload;

      if (generationEngine === 'gemini') {
        const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
        
        // Generate a variation
        const promptResponse = await ai.models.generateContent({
          model: 'gemini-3.1-pro-preview',
          contents: { 
            parts: [
              { text: `Create a creative variation of this prompt. Make it more experimental and artistic: ${msg.jsonPayload.master_prompt}` }
            ] 
          },
          config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            responseSchema: buildResponseSchema(['master_prompt', 'negative_prompt', 'overall_style', 'artistic_elements']),
            temperature: 0.9,
          }
        });

        let jsonStr = promptResponse.text || '{}';
        jsonStr = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
        payload = JSON.parse(jsonStr);
      } else {
        // Hugging Face
        const response = await fetch('/api/expand-prompt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            prompt: `Create a creative variation of this prompt. Make it more experimental and artistic: ${msg.jsonPayload.master_prompt}`,
            systemPrompt: SYSTEM_PROMPT + "\n\nOutput strictly in JSON format."
          })
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        payload = parseJSON(data.text);
      }

      setMessages(prev => prev.map(m => 
        m.id === assistantMsgId 
          ? { ...m, status: 'imaging', jsonPayload: payload }
          : m
      ));

      let imageUrl = '';
      if (generationEngine === 'gemini') {
        const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
        const imageResponse = await ai.models.generateContent({
          model: selectedModel,
          contents: {
            parts: [{ text: payload.master_prompt }]
          },
          config: {
            imageConfig: {
              aspectRatio: aspectRatio,
              imageSize: "1K"
            }
          }
        });

        for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            imageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      } else {
        const response = await fetch('/api/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            prompt: payload.master_prompt,
            negative_prompt: userNegativePrompt ? `${payload.negative_prompt}, ${userNegativePrompt}` : payload.negative_prompt,
            guidance_scale: guidanceScale,
            seed: seed ? parseInt(seed) : undefined,
            model: selectedModel
          })
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        imageUrl = data.imageUrl;
      }

      setMessages(prev => prev.map(m => 
        m.id === assistantMsgId 
          ? { ...m, status: 'complete', imageUrl }
          : m
      ));
    } catch (error: any) {
      setMessages(prev => prev.map(m => 
        m.id === assistantMsgId 
          ? { ...m, status: 'error', type: 'error', content: error.message }
          : m
      ));
    }
  };

  const handleRegenerate = async (msg: Message) => {
    if (!msg.jsonPayload) return;
    // Randomize temperature between 0.4 and 1.0 for variety
    const randomTemp = 0.4 + Math.random() * 0.6;
    handleUpdatePayload(msg.id, msg.jsonPayload, randomTemp);
  };

  const handleRandomProject = () => {
    const randomPrompt = RANDOM_PROJECTS[Math.floor(Math.random() * RANDOM_PROJECTS.length)];
    setInput(randomPrompt);
    handleSubmit(undefined, randomPrompt);
  };

  const handleSubmit = async (e?: React.FormEvent, overrideInput?: string) => {
    e?.preventDefault();
    const currentInput = overrideInput || input;
    if (!currentInput.trim() && media.length === 0) return;

    const userMsgId = Date.now().toString();
    const newUserMsg: Message = {
      id: userMsgId,
      role: 'user',
      type: 'text',
      content: currentInput,
      media: [...media]
    };

    setMessages(prev => [...prev, newUserMsg]);
    
    const currentMedia = [...media];
    const currentAspectRatio = aspectRatio;
    
    setInput('');
    setMedia([]);
    setIsGeneratingPrompt(true);

    const assistantMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, {
      id: assistantMsgId,
      role: 'assistant',
      type: appMode === 'video' ? 'video' : 'generation',
      content: '',
      status: 'prompting'
    }]);

    try {
      if (appMode === 'video') {
        let storyboard: any;
        if (promptEngine === 'gemini') {
          const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
          const promptResponse = await ai.models.generateContent({
            model: 'gemini-3.1-pro-preview',
            contents: { parts: [{ text: `Request: ${currentInput}` }] },
            config: {
              systemInstruction: STORYBOARD_PROMPT,
              responseMimeType: 'application/json',
              responseSchema: STORYBOARD_SCHEMA,
              temperature: 0.7,
            }
          });
          let jsonStr = promptResponse.text || '{}';
          jsonStr = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
          storyboard = JSON.parse(jsonStr);
        } else {
          const response = await fetch('/api/expand-prompt', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              prompt: currentInput,
              systemPrompt: STORYBOARD_PROMPT
            })
          });
          const data = await response.json();
          if (data.error) throw new Error(data.error);
          storyboard = parseJSON(data.text);
        }

        if (!storyboard.scenes || !Array.isArray(storyboard.scenes)) {
          throw new Error("Invalid storyboard generated.");
        }

        setMessages(prev => prev.map(msg => 
          msg.id === assistantMsgId 
            ? { ...msg, status: 'imaging', content: 'Generating video scenes...' }
            : msg
        ));

        // Generate images for each scene
        const generatedScenes: { imageUrl: string; text: string }[] = [];
        for (const scene of storyboard.scenes) {
          if (generationEngine === 'gemini') {
            const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
            const imageResponse = await ai.models.generateContent({
              model: selectedModel,
              contents: { parts: [{ text: scene.master_prompt }] },
              config: {
                imageConfig: {
                  aspectRatio: currentAspectRatio,
                  imageSize: "1K"
                }
              }
            });
            
            let imageUrl = '';
            for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
              if (part.inlineData) {
                imageUrl = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                break;
              }
            }
            if (imageUrl) {
              generatedScenes.push({ imageUrl, text: scene.text });
            }
          } else {
            const response = await fetch('/api/generate-image', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ 
                prompt: scene.master_prompt,
                model: selectedModel
              })
            });
            const data = await response.json();
            if (data.error) throw new Error(data.error);
            generatedScenes.push({ imageUrl: data.imageUrl, text: scene.text });
          }
        }

        setMessages(prev => prev.map(msg => 
          msg.id === assistantMsgId 
            ? { ...msg, status: 'complete', videoScenes: generatedScenes }
            : msg
        ));
        setIsGeneratingPrompt(false);
        return;
      }

      let payload: PromptPayload;

      if (generationEngine === 'gemini') {
        const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
        const parts: any[] = [];
        if (currentInput) parts.push({ text: currentInput });
        currentMedia.forEach(m => {
          parts.push({
            inlineData: {
              data: m.data.split(',')[1],
              mimeType: m.mimeType
            }
          });
        });

        // 0. Determine relevant fields
        const fieldResponse = await ai.models.generateContent({
          model: 'gemini-flash-latest',
          contents: { parts },
          config: {
            systemInstruction: FIELD_SELECTOR_PROMPT,
            responseMimeType: 'application/json',
            responseSchema: FIELD_SELECTOR_SCHEMA,
            temperature: 0.2,
          }
        });

        let fieldJson = fieldResponse.text || '{"required_fields":["master_prompt"]}';
        fieldJson = fieldJson.replace(/```json/g, '').replace(/```/g, '').trim();
        const { required_fields } = JSON.parse(fieldJson);

        // Ensure master_prompt and negative_prompt are always present
        if (!required_fields.includes('master_prompt')) {
          required_fields.push('master_prompt');
        }
        if (!required_fields.includes('negative_prompt')) {
          required_fields.push('negative_prompt');
        }

        const schema = buildResponseSchema(required_fields);

        const styleContext = selectedStyle 
          ? `The user has explicitly requested the following style: ${VISUAL_STYLES.find(s => s.id === selectedStyle)?.name}. ${VISUAL_STYLES.find(s => s.id === selectedStyle)?.description}`
          : '';

        // 1. Generate JSON Prompt
        const promptResponse = await ai.models.generateContent({
          model: 'gemini-3.1-pro-preview',
          contents: { 
            parts: [
              ...parts,
              { text: styleContext }
            ] 
          },
          config: {
            systemInstruction: SYSTEM_PROMPT,
            responseMimeType: 'application/json',
            responseSchema: schema,
            temperature: 0.7,
          }
        });

        let jsonStr = promptResponse.text || '{}';
        jsonStr = jsonStr.replace(/```json/g, '').replace(/```/g, '').trim();
        payload = JSON.parse(jsonStr);
      } else {
        // Hugging Face
        const styleContext = selectedStyle 
          ? `Style: ${VISUAL_STYLES.find(s => s.id === selectedStyle)?.name}. ${VISUAL_STYLES.find(s => s.id === selectedStyle)?.description}`
          : '';
        
        const response = await fetch('/api/expand-prompt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            prompt: `${currentInput}\n${styleContext}`,
            systemPrompt: SYSTEM_PROMPT + "\n\nOutput strictly in JSON format with fields: image_type, overall_style, composition, subjects, environment, lighting, master_prompt, negative_prompt."
          })
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        try {
          payload = parseJSON(data.text);
        } catch (e) {
          payload = {
            image_type: "illustration",
            overall_style: selectedStyle || "standard",
            composition: "standard",
            subjects: ["subject"],
            environment: "standard",
            lighting: "standard",
            master_prompt: data.text,
            negative_prompt: "blurry, low quality"
          };
        }
      }

      setMessages(prev => prev.map(msg => 
        msg.id === assistantMsgId 
          ? { ...msg, status: 'imaging', jsonPayload: payload, style: selectedStyle || undefined }
          : msg
      ));

      // 2. Generate Image
      let imageUrl = '';
      if (generationEngine === 'gemini') {
        const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
        const imageResponse = await ai.models.generateContent({
          model: selectedModel,
          contents: {
            parts: [
              { text: payload.master_prompt }
            ]
          },
          config: {
            imageConfig: {
              aspectRatio: currentAspectRatio,
              imageSize: "1K"
            }
          }
        });

        for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            imageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      } else {
        const response = await fetch('/api/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            prompt: payload.master_prompt,
            negative_prompt: userNegativePrompt ? `${payload.negative_prompt}, ${userNegativePrompt}` : payload.negative_prompt,
            guidance_scale: guidanceScale,
            seed: seed ? parseInt(seed) : undefined,
            model: selectedModel
          })
        });
        const data = await response.json();
        if (data.error) throw new Error(data.error);
        imageUrl = data.imageUrl;
      }

      setMessages(prev => prev.map(msg => 
        msg.id === assistantMsgId 
          ? { ...msg, status: 'complete', imageUrl }
          : msg
      ));

      // Add to history
      setHistory(prev => [{
        id: assistantMsgId,
        prompt: currentInput,
        style: selectedStyle || undefined,
        jsonPayload: payload,
        imageUrl,
        timestamp: Date.now()
      }, ...prev].slice(0, 50)); // Keep last 50

    } catch (error: any) {
      console.error("Generation error:", error);
      if (error.message?.includes("Requested entity was not found")) {
        onResetKey();
        setMessages(prev => prev.filter(msg => msg.id !== assistantMsgId));
      } else {
        setMessages(prev => prev.map(msg => 
          msg.id === assistantMsgId 
            ? { ...msg, status: 'error', type: 'error', content: error.message || "Failed to generate." }
            : msg
        ));
      }
    } finally {
      setIsGeneratingPrompt(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#050505] font-sans text-[#EAEAEA] overflow-hidden">
      {/* History Sidebar */}
      <AnimatePresence>
        {showHistory && (
          <motion.aside
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            className="w-80 bg-[#0A0A0A] border-r-2 border-[#333] flex flex-col z-40"
          >
            <div className="p-4 border-b-2 border-[#333] flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#FFCC00] font-display uppercase tracking-widest text-sm">
                <History className="w-4 h-4" />
                <span>Collections</span>
              </div>
              <button onClick={() => setShowHistory(false)} className="text-[#555] hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {history.length === 0 ? (
                <div className="text-center py-12 text-[#444] font-mono text-xs uppercase tracking-widest">
                  No saved prompts
                </div>
              ) : (
                history.map((item) => (
                  <div 
                    key={item.id} 
                    className="group relative bg-[#111] border-2 border-[#333] hover:border-[#FFCC00]/50 transition-all cursor-pointer overflow-hidden"
                    onClick={() => {
                      setMessages(prev => [...prev, {
                        id: Date.now().toString(),
                        role: 'assistant',
                        type: item.videoScenes ? 'video' : 'generation',
                        content: '',
                        status: 'complete',
                        jsonPayload: item.jsonPayload,
                        imageUrl: item.imageUrl,
                        videoScenes: item.videoScenes,
                        style: item.style
                      }]);
                    }}
                  >
                    {item.imageUrl ? (
                      <Image src={item.imageUrl} alt="History" width={400} height={128} className="w-full h-32 object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    ) : item.videoScenes && item.videoScenes.length > 0 ? (
                      <Image src={item.videoScenes[0].imageUrl} alt="History" width={400} height={128} className="w-full h-32 object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    ) : (
                      <div className="w-full h-32 bg-[#222] flex items-center justify-center">
                        <Video className="w-8 h-8 text-[#555]" />
                      </div>
                    )}
                    <div className="p-3">
                      <p className="text-[10px] font-mono text-[#FFCC00] uppercase tracking-widest mb-1 truncate">
                        {item.style || 'Custom Style'}
                      </p>
                      <p className="text-xs text-white line-clamp-2 leading-relaxed">
                        {item.prompt || 'Image Generation'}
                      </p>
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setHistory(prev => prev.filter(h => h.id !== item.id));
                      }}
                      className="absolute top-2 right-2 p-1.5 bg-black/80 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header / Nav */}
        <header className="flex-none h-16 border-b-2 border-[#333] bg-[#050505] flex items-center justify-between px-6 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowHistory(!showHistory)}
              className={`p-2 transition-colors ${showHistory ? 'text-[#FFCC00]' : 'text-[#555] hover:text-white'}`}
            >
              <History className="w-6 h-6" />
            </button>
            <div className="h-6 w-[2px] bg-[#333]" />
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FFCC00]" />
              <span className="font-display text-lg tracking-tighter uppercase text-[#FFCC00]">Remix</span>
            </div>
            <div className="h-6 w-[2px] bg-[#333]" />
            <button 
              onClick={handleRandomProject}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#FFCC00] to-[#FF6B6B] text-black hover:from-white hover:to-white transition-all font-mono text-[10px] uppercase font-bold tracking-widest shadow-[0_0_20px_rgba(255,204,0,0.4)] border-none group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
              <Dices className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              <span className="relative z-10">Random Project</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#333]">
              <span className="text-[8px] font-mono text-[#555] uppercase tracking-widest">Model:</span>
              <span className="text-[10px] font-mono text-[#FFCC00] uppercase tracking-tighter">
                {IMAGE_MODELS.find(m => m.id === selectedModel)?.name}
              </span>
            </div>
            <button 
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`p-2 transition-colors ${showAdvanced ? 'text-[#FFCC00]' : 'text-[#555] hover:text-white'}`}
              title="Advanced Settings"
            >
              <Settings2 className="w-6 h-6" />
            </button>
            <div className="h-6 w-[2px] bg-[#333]" />
            <button 
              onClick={onResetKey}
              className="text-[10px] font-mono uppercase tracking-widest text-[#555] hover:text-[#FFCC00] transition-colors"
            >
              [Reset API Key]
            </button>
          </div>
        </header>

        {/* Style Library Bar */}
        <div className="flex-none bg-[#0A0A0A] border-b-2 border-[#333] px-6 py-3 overflow-x-auto no-scrollbar flex items-center gap-4 z-20">
          <div className="flex-none text-[10px] font-mono uppercase tracking-widest text-[#555] mr-2">
            Styles:
          </div>
          <button
            onClick={() => setSelectedStyle(null)}
            className={`flex-none px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest border-2 transition-all ${!selectedStyle ? 'bg-[#FFCC00] border-[#FFCC00] text-black' : 'border-[#333] text-[#888] hover:border-[#555]'}`}
          >
            None
          </button>
          {VISUAL_STYLES.map((style) => (
            <button
              key={style.id}
              onClick={() => setSelectedStyle(style.id)}
              className={`flex-none flex items-center gap-2 px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest border-2 transition-all ${selectedStyle === style.id ? 'bg-[#FFCC00] border-[#FFCC00] text-black' : 'border-[#333] text-[#888] hover:border-[#555]'}`}
              style={selectedStyle === style.id ? { backgroundColor: style.color, borderColor: style.color } : {}}
            >
              <style.icon className="w-3 h-3" />
              {style.name}
            </button>
          ))}
        </div>

        {/* Chat Area */}
        <main className="flex-1 overflow-y-auto p-6 scroll-smooth relative">
          <div className="max-w-4xl mx-auto relative z-10">
            {messages.length === 0 ? (
              <div className="min-h-[60vh] flex flex-col items-center justify-center text-center relative w-full">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div className="relative flex flex-col items-center justify-center gap-2">
                    <motion.h1 
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="font-serif italic text-[12vw] leading-none text-[#FFCC00] uppercase tracking-tighter z-10 relative"
                      style={{ textShadow: '0 10px 30px rgba(255, 204, 0, 0.15)' }}
                    >
                      PROMPT
                    </motion.h1>
                    <motion.h1 
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="font-display text-[15vw] leading-none text-[#FFCC00] uppercase tracking-tighter mix-blend-screen relative"
                    >
                      TO JSON
                    </motion.h1>
                  </div>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 font-mono text-[#FFCC00] text-xs md:text-sm tracking-widest uppercase flex items-center gap-4 border-t border-b border-[#FFCC00]/30 py-3 px-8"
                  >
                    <span>Transform messy ideas into professional prompts</span>
                  </motion.div>
                </motion.div>
              </div>
            ) : (
              messages.map(msg => (
                <MessageBubble 
                  key={msg.id} 
                  msg={msg} 
                  onImageClick={setSelectedImage} 
                  onRegenerate={handleRegenerate}
                  onCompare={handleCompare}
                  onUpdatePayload={handleUpdatePayload}
                  onLoadToForm={handleLoadToForm}
                  imageFit={imageFit}
                />
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Input Area */}
        <footer className="flex-none p-4 md:p-8 bg-gradient-to-t from-[#050505] via-[#050505] to-transparent relative z-20">
          <div className="max-w-4xl mx-auto">
            {/* Engine Warning */}
            {generationEngine === 'huggingface' && isHfKeyMissing && (
              <div className="mb-4 p-3 bg-red-500/10 border-2 border-red-500/30 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <p className="text-xs text-red-500 font-mono uppercase tracking-widest">
                  Warning: HUGGINGFACE_API_KEY is not configured in environment variables.
                </p>
              </div>
            )}

            {/* Style Description Tooltip */}
            {selectedStyle && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 p-3 bg-[#111] border-2 border-[#FFCC00]/30 flex items-start gap-3"
              >
                <div className="p-2 bg-[#FFCC00]/10 border border-[#FFCC00]/20">
                  {(() => {
                    const style = VISUAL_STYLES.find(s => s.id === selectedStyle);
                    return style ? <style.icon className="w-5 h-5 text-[#FFCC00]" /> : null;
                  })()}
                </div>
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-widest text-[#FFCC00]">
                    Active Style: {VISUAL_STYLES.find(s => s.id === selectedStyle)?.name}
                  </h4>
                  <p className="text-xs text-[#888] leading-relaxed">
                    {VISUAL_STYLES.find(s => s.id === selectedStyle)?.description}
                  </p>
                </div>
                <button onClick={() => setSelectedStyle(null)} className="ml-auto text-[#555] hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* Advanced Settings Panel */}
            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mb-4"
                >
                  <div className="p-4 bg-[#0A0A0A] border-2 border-[#FFCC00]/20 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-[#FFCC00] block">
                          Guidance Scale: {guidanceScale}
                        </label>
                        <input 
                          type="range" 
                          min="1" 
                          max="20" 
                          step="0.1" 
                          value={guidanceScale}
                          onChange={(e) => setGuidanceScale(parseFloat(e.target.value))}
                          className="w-full accent-[#FFCC00] bg-[#111] h-1"
                        />
                        <p className="text-[9px] text-[#555] font-mono">Higher values follow prompt more strictly.</p>
                      </div>
                      
                      <div className="space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-[#FFCC00] block">
                          Seed (Optional)
                        </label>
                        <input 
                          type="number" 
                          placeholder="Random"
                          value={seed}
                          onChange={(e) => setSeed(e.target.value)}
                          className="w-full bg-[#050505] border border-[#333] text-[#FFCC00] text-xs p-2 outline-none focus:border-[#FFCC00] font-mono"
                        />
                        <p className="text-[9px] text-[#555] font-mono">Fixed seed for reproducible results.</p>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-[#FFCC00] block">
                          Negative Prompt
                        </label>
                        <textarea 
                          placeholder="What to avoid..."
                          value={userNegativePrompt}
                          onChange={(e) => setUserNegativePrompt(e.target.value)}
                          className="w-full bg-[#050505] border border-[#333] text-[#FFCC00] text-xs p-2 outline-none focus:border-[#FFCC00] font-mono h-16 resize-none"
                        />
                        <p className="text-[9px] text-[#555] font-mono">Appended to AI-generated negative prompt.</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-[#FFCC00] block">
                        Prompt Engine (LLM)
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setPromptEngine('gemini')}
                          className={`p-3 text-left border-2 transition-all group ${
                            promptEngine === 'gemini' 
                              ? 'bg-[#FFCC00] border-[#FFCC00] text-black' 
                              : 'bg-[#111] border-[#333] text-[#555] hover:border-[#FFCC00]/50 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-mono uppercase font-bold tracking-tighter truncate">Gemini 3.1 Pro</span>
                          </div>
                          <p className={`text-[9px] leading-tight ${promptEngine === 'gemini' ? 'text-black/60' : 'text-[#444]'}`}>Google&apos;s best model</p>
                        </button>
                        <button
                          onClick={() => setPromptEngine('llama')}
                          className={`p-3 text-left border-2 transition-all group ${
                            promptEngine === 'llama' 
                              ? 'bg-[#FFCC00] border-[#FFCC00] text-black' 
                              : 'bg-[#111] border-[#333] text-[#555] hover:border-[#FFCC00]/50 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-mono uppercase font-bold tracking-tighter truncate">Llama 3 (Free)</span>
                          </div>
                          <p className={`text-[9px] leading-tight ${promptEngine === 'llama' ? 'text-black/60' : 'text-[#444]'}`}>Open-source local model</p>
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-[#FFCC00] block">
                        Image Generation Model
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {IMAGE_MODELS.map((model) => (
                          <button
                            key={model.id}
                            onClick={() => {
                              setSelectedModel(model.id);
                              setGenerationEngine(model.backend as 'gemini' | 'huggingface');
                            }}
                            className={`p-3 text-left border-2 transition-all group ${
                              selectedModel === model.id 
                                ? 'bg-[#FFCC00] border-[#FFCC00] text-black' 
                                : 'bg-[#111] border-[#333] text-[#555] hover:border-[#FFCC00]/50 hover:text-white'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[10px] font-mono uppercase font-bold tracking-tighter truncate">{model.name}</span>
                              <span className={`text-[8px] font-mono px-1 border ${
                                selectedModel === model.id ? 'border-black/30' : 'border-[#333]'
                              }`}>
                                {model.backend.toUpperCase()}
                              </span>
                            </div>
                            <p className={`text-[9px] leading-tight ${
                              selectedModel === model.id ? 'text-black/60' : 'text-[#444]'
                            }`}>
                              {model.description}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Media Preview */}
            {media.length > 0 && (
              <div className="flex gap-3 mb-3 overflow-x-auto pb-2">
                {media.map((m, i) => (
                  <div key={i} className="relative flex-none">
                    <Image src={m.data} alt="preview" width={64} height={64} className="w-16 h-16 object-cover border-2 border-[#FFCC00]/30" />
                    <button 
                      onClick={() => removeMedia(i)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-[#FFCC00] hover:bg-white text-black flex items-center justify-center transition-colors cursor-pointer shadow-[0_0_10px_rgba(255,204,0,0.5)]"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            
            {/* App Mode Toggle */}
            <div className="flex justify-center mb-4">
              <div className="bg-[#0A0A0A] border-2 border-[#333] p-1 flex items-center gap-1">
                <button
                  onClick={() => setAppMode('image')}
                  className={`px-6 py-2 text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-2 ${
                    appMode === 'image' 
                      ? 'bg-[#FFCC00] text-black font-bold' 
                      : 'text-[#555] hover:text-white'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  Image
                </button>
                <button
                  onClick={() => setAppMode('video')}
                  className={`px-6 py-2 text-xs font-mono uppercase tracking-widest transition-colors flex items-center gap-2 ${
                    appMode === 'video' 
                      ? 'bg-[#FFCC00] text-black font-bold' 
                      : 'text-[#555] hover:text-white'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  Video
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="relative flex items-end gap-2 bg-[#0A0A0A] border-2 border-[#FFCC00]/20 p-2 focus-within:border-[#FFCC00] transition-all shadow-[0_0_30px_rgba(0,0,0,0.8)]">
              <input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                ref={fileInputRef}
                onChange={handleImageUpload}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-3 text-[#FFCC00] hover:text-black hover:bg-[#FFCC00] transition-colors flex-none cursor-pointer"
              >
                <ImageIcon className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleEnhancePrompt}
                disabled={!input.trim() || isEnhancing}
                className="p-3 text-[#FFCC00] hover:text-black hover:bg-[#FFCC00] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#FFCC00] transition-colors flex-none cursor-pointer"
                title="Enhance Prompt"
              >
                {isEnhancing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              </button>
              
              <textarea
                value={input}
                onChange={handleInput}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder={media.length > 0 ? "Reverse engineer this image..." : "Describe your image..."}
                className="flex-1 max-h-32 min-h-[44px] bg-transparent border-none outline-none resize-none py-3 px-2 text-sm placeholder:text-[#555] font-mono text-[#FFCC00]"
                rows={1}
              />
              
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="bg-[#050505] border-2 border-[#FFCC00]/20 text-[#FFCC00] text-xs px-2 outline-none focus:border-[#FFCC00] h-[44px] flex-none cursor-pointer font-mono uppercase tracking-widest transition-colors"
              >
                <option value="1:1">1:1</option>
                <option value="3:4">3:4</option>
                <option value="4:3">4:3</option>
                <option value="9:16">9:16</option>
                <option value="16:9">16:9</option>
              </select>

              <button
                type="button"
                onClick={() => setImageFit(!imageFit)}
                className={`p-3 border-2 transition-all flex-none cursor-pointer ${imageFit ? 'bg-[#FFCC00] text-black border-[#FFCC00]' : 'bg-[#050505] text-[#555] border-[#FFCC00]/20 hover:border-[#FFCC00]'}`}
                title={imageFit ? "Standard Size" : "Fit to Container"}
              >
                {imageFit ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </button>

              <button
                type="submit"
                disabled={(!input.trim() && media.length === 0) || isGeneratingPrompt}
                className="p-3 bg-[#FFCC00] text-black hover:bg-white disabled:opacity-50 disabled:hover:bg-[#FFCC00] transition-colors flex-none cursor-pointer shadow-[0_0_15px_rgba(255,204,0,0.3)] hover:shadow-[0_0_20px_rgba(255,204,0,0.6)]"
              >
                {isGeneratingPrompt ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </form>
          </div>
        </footer>

        {/* Full Screen Image Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div 
              key="fullscreen-modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`fixed inset-0 z-50 flex bg-black/90 backdrop-blur-sm p-4 md:p-12 ${isZoomed ? 'overflow-auto items-start justify-start' : 'items-center justify-center'}`}
              onClick={closeImage}
            >
              <button 
                className="fixed top-6 right-6 w-12 h-12 bg-[#111] border-2 border-[#333] text-[#FFCC00] hover:bg-[#FFCC00] hover:text-black flex items-center justify-center transition-colors z-50 shadow-[0_0_15px_rgba(0,0,0,0.5)]"
                onClick={(e) => {
                  e.stopPropagation();
                  closeImage();
                }}
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className={`relative ${isZoomed ? 'm-auto' : ''}`} onClick={(e) => e.stopPropagation()}>
                <motion.img 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  src={selectedImage} 
                  alt="Full screen" 
                  className={`w-auto h-auto object-contain border-4 border-[#333] shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-all duration-300 ${isZoomed ? 'max-w-none max-h-none h-[150vh] cursor-zoom-out' : 'max-w-full max-h-full cursor-zoom-in'}`} 
                  onClick={() => setIsZoomed(!isZoomed)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio?.hasSelectedApiKey) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      } else {
        setHasKey(true);
      }
    };
    checkKey();
  }, []);

  if (hasKey === null) {
    return <div className="min-h-screen bg-[#050505] flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-[#FFCC00]" /></div>;
  }

  if (!hasKey) {
    return <ApiKeyScreen onKeySelected={() => setHasKey(true)} />;
  }

  return <ChatInterface onResetKey={() => setHasKey(false)} />;
}
