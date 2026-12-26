import { generateId } from '../utils/storage'

const TEMPLATES = {
  Ice: {
    Inspired: [
      (ctx) => `No shortcuts. No excuses. Just the work — ${ctx ? `especially when it's ${ctx.toLowerCase()}` : 'every single day'}. #Icyflamze`,
      (ctx) => `Built in silence. ${ctx ? `The ${ctx.toLowerCase()} energy hits different when you stop explaining yourself` : 'Most moves are made quietly'}. Ice cold, always. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}The only competition is who I was yesterday. Stay locked. #Icyflamze`,
    ],
    Gritty: [
      (ctx) => `They sleep. I stack. ${ctx ? `Even during ${ctx.toLowerCase()}` : 'No days off'}. #Icyflamze`,
      (ctx) => `Pain is just data. ${ctx ? `What ${ctx.toLowerCase()} taught me was priceless` : 'Process it. Build with it'}. Never stopped. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Ice doesn't melt under pressure — it gets colder. #Icyflamze`,
    ],
    Reflective: [
      (ctx) => `Every closed chapter had a reason. ${ctx ? `${ctx} reminded me of that` : "I stopped fighting the timing"}. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}Looking back only to confirm how far forward I've moved. #Icyflamze`,
      (ctx) => `Quiet is where I do my best thinking. ${ctx ? `${ctx} gave me that space` : 'Always returns me to clarity'}. #Icyflamze`,
    ],
    Hyped: [
      (ctx) => `${ctx ? `${ctx} and I'm ` : ''}LOCKED IN. No cap. The output is different now. #Icyflamze`,
      (ctx) => `Different level unlocked. ${ctx ? `${ctx} confirmed it` : 'Watch the moves'}. Ice era. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}the energy is undeniable today. Running with it. #Icyflamze`,
    ],
    Cold: [
      (ctx) => `Let the work speak. ${ctx ? `${ctx} — ` : ''}I said what I said with the music. #Icyflamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Everybody's talking. I'm building. Ice, always. #Icyflamze`,
      (ctx) => `Unbothered. Focused. ${ctx ? `${ctx} energy only` : 'Zero distractions'}. #Icyflamze`,
    ],
  },
  Flamze: {
    Inspired: [
      (ctx) => `Every flame starts small — I'm watching mine grow into something they can't ignore. ${ctx ? `${ctx} is the fuel` : 'Keep adding fuel'}.\n\nFlamze up. 🔥 #Icyflamze #Flamze #NigerianHipHop`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}This is the version of me I've been building toward. The Flamze era is real.\n\n#Icyflamze #Flamze #Inspired`,
      (ctx) => `Creativity hits different when your purpose is aligned. ${ctx ? `${ctx} — ` : ''}I feel it today. 🔥\n\n#Icyflamze #Flamze #NigerianHipHop`,
    ],
    Gritty: [
      (ctx) => `Real ones know the grind never stops. ${ctx ? `${ctx} and I'm still here` : 'Still moving, still building'}. 🔥\n\nFlamze doesn't cool down. #Icyflamze #NigerianHipHop`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}turned every setback into stage time. That's the Flamze way.\n\n#Icyflamze #Grit #NigerianHipHop`,
      (ctx) => `The fire in me doesn't need validation to keep burning. ${ctx ? `${ctx} only added oxygen` : 'Pure fuel'}. 🔥 #Icyflamze #Flamze`,
    ],
    Reflective: [
      (ctx) => `I had to lose who I was pretending to be to find who Flamze actually is. ${ctx ? `${ctx} showed me the difference` : 'That clarity is irreplaceable'}.\n\n#Icyflamze #Flamze #Growth`,
      (ctx) => `${ctx ? `${ctx} reminded me — ` : ''}every version of yourself you outgrow was necessary. Trust the process. 🔥\n\n#Icyflamze #Reflective #NigerianHipHop`,
      (ctx) => `Looking back, every flame I carried forward made me who I am. ${ctx ? `${ctx} was one of them` : 'Grateful for all of it'}.\n\n#Icyflamze #Flamze`,
    ],
    Hyped: [
      (ctx) => `${ctx ? `${ctx} and ` : ''}THE FLAMZE ERA IS NOW. New music. New moves. Full power. 🔥🔥🔥\n\n#Icyflamze #Flamze #NewMusic #NigerianHipHop`,
      (ctx) => `Not even close to my final form. ${ctx ? `${ctx} unlocked something new` : 'Watch what comes next'}. 🔥\n\n#Icyflamze #Flamze #Hyped`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}the vibe today is UNTOUCHABLE. Flamze mode: activated. 🔥 #Icyflamze #NigerianHipHop`,
    ],
    Cold: [
      (ctx) => `The Flamze doesn't need to announce itself — you feel it when it enters the room. ${ctx ? `${ctx}` : 'Always'} 🔥\n\n#Icyflamze #Flamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Let them catch up. The music is already ahead. #Icyflamze #Flamze #NigerianHipHop`,
      (ctx) => `Quiet confidence. Loud results. ${ctx ? `${ctx} confirmed that` : 'Flamze knows the difference'}. 🔥 #Icyflamze`,
    ],
  },
  Both: {
    Inspired: [
      (ctx) => `POV: Ice builds the foundation. Flamze sets it on fire. ${ctx ? `${ctx} is where they meet` : 'Both are me — always'}. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}some days I'm the calculation, some days I'm the energy. Today I'm both. #Icyflamze 🧊🔥`,
      (ctx) => `Ice says: build in silence. Flamze says: let it burn bright. ${ctx ? `${ctx}` : 'Both win'}. #Icyflamze 🧊🔥`,
    ],
    Gritty: [
      (ctx) => `Ice keeps the plan. Flamze keeps the fire. ${ctx ? `${ctx} — ` : ''}together they're unstoppable. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Cold mind, hot heart. That's the Icyflamze formula. No slowing down. #Icyflamze 🧊🔥`,
      (ctx) => `The grind is both calculated and passionate. ${ctx ? `${ctx} proved that` : 'Ice + Flamze = different breed'}. #Icyflamze`,
    ],
    Reflective: [
      (ctx) => `Ice analyzes the journey. Flamze celebrates how far we've come. ${ctx ? `${ctx} brought both out` : 'Grateful for both'}. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}you need the cold clarity AND the fire to survive this. That's the Icyflamze way. #Icyflamze`,
      (ctx) => `Every reflection is a blueprint for what Flamze ignites next. ${ctx ? `${ctx}` : 'Ice and Flamze'}. 🧊🔥 #Icyflamze`,
    ],
    Hyped: [
      (ctx) => `${ctx ? `${ctx} and ` : ''}ICE. FLAMZE. BOTH. ACTIVATED. New era. No ceiling. 🧊🔥 #Icyflamze`,
      (ctx) => `When Ice and Flamze agree — it's over for everyone else. ${ctx ? `${ctx} is the moment` : 'This is that moment'}. 🧊🔥 #Icyflamze`,
      (ctx) => `${ctx ? `${ctx} — ` : ''}full duality mode. Ice cold precision. Flamze energy. Unstoppable. #Icyflamze 🧊🔥`,
    ],
    Cold: [
      (ctx) => `They wanted one. They got both. Ice + Flamze = Icyflamze. ${ctx ? `${ctx}` : 'Do the math'}. 🧊🔥`,
      (ctx) => `${ctx ? `${ctx}. ` : ''}Calculated and passionate. Quiet and loud. That's the brand. #Icyflamze 🧊🔥`,
      (ctx) => `Ice waits. Flamze watches. ${ctx ? `${ctx}` : 'Both are always ready'}. #Icyflamze 🧊🔥`,
    ],
  },
}

const PLATFORM_FORMATS = {
  X: (content) => content.length > 280 ? content.slice(0, 277) + '...' : content,
  Instagram: (content) => content,
  TikTok: (content) => {
    const firstSentence = content.split('.')[0]
    return `POV: ${firstSentence.trim()}\n\n${content}`
  },
}

function buildPost({ mood, voice, platform, context, templateFn }) {
  const raw = templateFn(context)
  const formatter = PLATFORM_FORMATS[platform] || ((c) => c)
  return {
    id: generateId(),
    mood,
    voice,
    platform,
    context,
    content: formatter(raw),
    timestamp: new Date().toISOString(),
    status: 'Draft',
  }
}

export function regenerateSinglePost(post) {
  const options = generatePosts(post)
  const current = options.findIndex(option => option.content === post.content)
  return options[(current + 1) % options.length]
}

export function generatePosts({ mood, voice, platform, context }) {
  const voiceKey = voice in TEMPLATES ? voice : 'Ice'
  const moodKey = mood in TEMPLATES[voiceKey] ? mood : 'Inspired'
  const templates = TEMPLATES[voiceKey][moodKey]

  if (platform === 'All') {
    const platforms = ['X', 'Instagram', 'TikTok']
    return platforms.map((p, i) =>
      buildPost({ mood, voice, platform: p, context, templateFn: templates[i % templates.length] })
    )
  }

  return templates.map((templateFn) =>
    buildPost({ mood, voice, platform, context, templateFn })
  )
}
