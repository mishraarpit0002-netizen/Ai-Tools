// TEXT AI
import chatgpt from "../assets/tools/chatgpt.JPG";
import jasper from "../assets/tools/jasper.JPG";
import copyai from "../assets/tools/copyai.JPG";
import writesonic from "../assets/tools/writesonic.JPG";
import rytr from "../assets/tools/rytr.JPG";

// IMAGE AI
import firefly from "../assets/tools/firefly.JPG";
import canva from "../assets/tools/canva.JPG";
import fotor from "../assets/tools/fotor.JPG";
import photoshop from "../assets/tools/photoshop.JPG";
import nanobanana from "../assets/tools/nanobanana.JPG";

// VIDEO AI
import sora from "../assets/tools/sora.PNG";
import ltx from "../assets/tools/ltx.JPG";
import pika from "../assets/tools/pika.PNG";
import invideo from "../assets/tools/invideo.PNG";
// import sora2 from "../assets/tools/sora2.JPG"


// VOICE AI
// import elevenlabs from "../assets/tools/elevenlabs.png";
// import murf from "../assets/tools/murf.png";
// import playht from "../assets/tools/playht.png";
// import speechify from "../assets/tools/speechify.png";
// import resemble from "../assets/tools/resemble.png";

// SCRIPT AI
import writepanda from "../assets/tools/writepanda.PNG";
import deepstory from "../assets/tools/deepstory.PNG";
import scriptbook from "../assets/tools/scriptbook.PNG";
// import sudowrite from "../assets/tools/sudowrite.png";

// import textBg from "../assets/features/text.jpg";
// import imageBg from "../assets/features/image.jpg";
import videoBg from "../assets/features/video-ai.jpeg";

export const features = [
  // 1️⃣ AI TEXT GENERATOR
  {
    id: "ai-text",
    title: "AI Text Generator",
    description: "Generate high-quality content, blogs, ads, and copies using AI.",
    bgImage: videoBg,
    tools: [
      { id: "chatgpt", name: "ChatGPT", price: 399, icon: chatgpt },
      { id: "jasper", name: "Jasper AI", price: 499, icon: jasper },
      { id: "copyai", name: "Copy.ai", price: 299, icon: copyai },
      { id: "writesonic", name: "Writesonic", price: 349, icon: writesonic },
      { id: "rytr", name: "Rytr", price: 249, icon: rytr },
    ],
  },

  // 2️⃣ AI IMAGE GENERATOR
  {
    id: "ai-image",
    title: "AI Image Generator",
    description: "Create stunning AI-generated images and designs.",
    bgImage: videoBg,
    tools: [
      { id: "firefly", name: "Adobe Firefly", price: 499, icon: firefly },
      { id: "nanobanana", name: "Nano Banana Pro", price: 399, icon: nanobanana },
      { id: "canva", name: "Canva AI Pro", price: 349, icon: canva },
      { id: "fotor", name: "Fotor AI", price: 299, icon: fotor },
      { id: "photoshop", name: "Photoshop AI", price: 599, icon: photoshop },
    ],
  },

  // 3️⃣ AI VIDEO GENERATOR
  {
    id: "ai-video",
    title: "AI Video Generator",
    description: "Create AI videos for reels, ads, and content marketing.",
    bgImage: videoBg,
    tools: [
      { id: "sora2", name: "Sora 2", price: 999, icon: sora },
      { id: "ltx", name: "LTX Studio", price: 799, icon: ltx },
      { id: "pika", name: "Pika Labs", price: 599, icon: pika },
      { id: "invideo", name: "InVideo AI", price: 499, icon: invideo },
      { id: "sora", name: "OpenAI Sora", price: 1299, icon: sora },
    ],
  },

  // 4️⃣ AI SCRIPT GENERATOR
  {
    id: "ai-script",
    title: "AI Script Generator",
    description: "Write scripts for YouTube, ads, and storytelling.",
    bgImage: videoBg,
    tools: [
      { id: "writepanda", name: "WritePanda AI", price: 299, icon: writepanda },
      { id: "deepstory", name: "DeepStory AI", price: 399, icon: deepstory },
      { id: "scriptbook", name: "ScriptBook AI", price: 349, icon: scriptbook },
      //{ id: "sudowrite", name: "Sudowrite", price: 449, icon: sudowrite },
      { id: "writesonic", name: "Writesonic", price: 349, icon: writesonic },
    ],
  },

  // 5️⃣ AI VOICE GENERATOR
  // {
  //   id: "ai-voice",
  //   title: "AI Voice Generator",
  //   description: "Convert text into natural and realistic AI voices.",
  //   tools: [
  //     { id: "elevenlabs", name: "ElevenLabs", price: 599, icon: elevenlabs },
  //     { id: "murf", name: "Murf AI", price: 499, icon: murf },
  //     { id: "playht", name: "Play.ht", price: 449, icon: playht },
  //     { id: "speechify", name: "Speechify Premium", price: 399, icon: speechify },
  //     { id: "resemble", name: "Resemble AI", price: 549, icon: resemble },
  //   ],
  // },

  // 6️⃣ COMBO TEXT + IMAGE
  {
    id: "combo-text-image",
    title: "Combo: Text + Image AI",
    description: "Create AI-written content with matching AI visuals.",
    bgImage: videoBg,
    isPremium: true,
    tools: [
      { id: "chatgpt", name: "ChatGPT", price: 399, icon: chatgpt },
      { id: "jasper", name: "Jasper AI", price: 499, icon: jasper },
      { id: "copyai", name: "Copy.ai", price: 299, icon: copyai },
      { id: "firefly", name: "Adobe Firefly", price: 499, icon: firefly },
      { id: "canva", name: "Canva AI Pro", price: 349, icon: canva },
    ],
  },

  // 7️⃣ COMBO VIDEO + VOICE
  {
    id: "combo-video-voice",
    title: "Combo: Video + Voice AI",
    description: "Create AI videos with professional AI voiceovers.",
    bgImage: videoBg,
    isPremium: true,
    tools: [
      { id: "sora", name: "OpenAI Sora", price: 1299, icon: sora },
      { id: "pika", name: "Pika Labs", price: 599, icon: pika },
      { id: "invideo", name: "InVideo AI", price: 499, icon: invideo },
     // { id: "elevenlabs", name: "ElevenLabs", price: 599, icon: elevenlabs },
      // { id: "murf", name: "Murf AI", price: 499, icon: murf },
    ],
  },
];
