import textAI from "../assets/features/text-ai.jpg";
import imageAI from "../assets/features/image-ai.jpg";
import videoAI from "../assets/features/video-ai.jpeg";
// import scriptAI from "../assets/features/script-ai.jpg";
// import voiceAI from "../assets/features/voice-ai.jpg";
// import comboTextImage from "../assets/features/combo-text-image.jpg";
// import comboVideoVoice from "../assets/features/combo-video-voice.jpg";

export const features = [
  {
    id: "ai-text",
    title: "AI Text Generator",
    description: "Generate blogs, captions, ads, and articles instantly using AI.",
    category: "text",
    price: 299,
    bgImage: videoAI,
  },
  {
    id: "ai-image",
    title: "AI Image Generator",
    description: "Create high-quality AI images from simple text prompts.",
    category: "image",
    price: 499,
    bgImage: videoAI,
  },
  {
    id: "ai-video",
    title: "AI Video Generator",
    description: "Generate engaging AI videos for reels, ads, and YouTube.",
    category: "video",
    price: 999,
    bgImage: videoAI,
  },
  {
    id: "ai-script",
    title: "AI Script Generator",
    description: "Create professional scripts for YouTube videos and ads.",
    category: "video",
    price: 399,
     bgImage: videoAI,
  },
  {
    id: "ai-voice",
    title: "AI Voice Generator",
    description: "Convert text into natural-sounding AI voices.",
    category: "video",
    price: 599,
    bgImage: videoAI,
  },
  {
    id: "combo-text-image",
    title: "Combo: Text + Image AI",
    description: "Generate AI-written content with matching AI images.",
    category: "combo",
    price: 699,
    bgImage: videoAI,
isPremium: true,

  },
  {
    id: "combo-video-voice",
    title: "Combo: Video + Voice AI",
    description: "Create AI videos with realistic AI voiceovers.",
    category: "combo",
    price: 1499,
    bgImage: videoAI,
    isPremium: true,

    // isPremium: true,
  },
];
