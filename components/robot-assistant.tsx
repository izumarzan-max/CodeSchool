"use client"

import { useState, useEffect, useRef } from "react"
import { X, Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// Extended knowledge base for Q&A
const knowledgeBase: Record<string, string> = {
  // Greetings - many variations
  "сәлем": "Сәлем! Мен CodeBot - сіздің бағдарламалау көмекшіңіз! Қандай сұрағыңыз бар?",
  "салем": "Сәлем! Қош келдіңіз! Мен сізге Python, C++ немесе C# туралы көмектесе аламын!",
  "привет": "Сәлем! Қалай көмектесе аламын?",
  "хай": "Хай! CodeSchool-ға қош келдіңіз! Сұрағыңызды қойыңыз!",
  "hello": "Hello! Welcome to CodeSchool! Қазақша немесе орысша сөйлесе аламыз!",
  "hi": "Hi! Мен CodeBot. Сізге қалай көмектесейін?",
  "сәлеметсіз": "Сәлеметсіз бе! CodeSchool-ға қош келдіңіз. Сұрағыңыз болса, сұраңыз!",
  "қалайсың": "Өте жақсы, рахмет! Сіз қалайсыз? Бағдарламалауды үйренуге дайынсыз ба?",
  "қалайсыз": "Керемет! Сіздің сұрақтарыңызға жауап беруге дайынмын!",
  "қайырлы таң": "Қайырлы таң! Бүгін қандай тілді үйренеміз?",
  "қайырлы кеш": "Қайырлы кеш! Кешкі оқу - өте жақсы әдет!",
  "кеш жарық": "Кеш жарық! Қандай сұрағыңыз бар?",
  
  // Python questions
  "python": "Python - бастаушылар үшін ең қолайлы тіл! Оны AI, веб-әзірлеу, деректер талдау үшін қолданады. Біздің курста 25 тапсырма бар.",
  "пайтон": "Python - қарапайым синтаксисі бар қуатты тіл. Google, Netflix, Instagram оны қолданады! Үйренуге кірісейік пе?",
  "питон": "Python - әлемдегі ең танымал тілдердің бірі! Жасанды интеллект, веб-сайттар жасау үшін керемет.",
  "python не үшін": "Python-ды машиналық оқыту, веб-сайт жасау, автоматтандыру, деректер ғылымы үшін қолданады.",
  "python қиын": "Жоқ, Python ең оңай тілдердің бірі! Синтаксисі ағылшын тіліне ұқсас, түсіну оңай.",
  "python жұмыс": "Python бағдарламашылар өте сұранысқа ие! Data Scientist, ML Engineer, Backend Developer болуға болады.",
  "python қанша": "Python курсы толығымен тегін! 25 тапсырманы орындап, білімді меңгеріңіз.",
  "пайтон оңай": "Иә! Python синтаксисі өте қарапайым. print('Сәлем, әлем!') - міне сіздің бірінші кодыңыз!",
  
  // C++ questions  
  "c++": "C++ - жоғары өнімділік қажет бағдарламалар үшін: ойындар, операциялық жүйелер, браузерлер жасалады.",
  "си плюс": "C++ өте жылдам тіл! Unreal Engine, Chrome браузері, Windows - бәрі C++ тілінде!",
  "cpp": "C++ - қуатты тіл! Ойын әзірлеушілер мен жүйелік бағдарламашылар үшін керемет таңдау.",
  "c++ қиын": "C++ Python-ға қарағанда қиынырақ, бірақ біздің курс қадамдап үйретеді. Қорықпаңыз!",
  "c++ ойын": "Иә! C++ ойын жасау үшін өте жақсы. Unreal Engine толығымен C++ қолданады.",
  "c++ жұмыс": "C++ бағдарламашылар ойын студияларында, банктерде, автокөлік компанияларында жұмыс істейді.",
  
  // C# questions
  "c#": "C# - Microsoft жасаған тіл. Unity ойын қозғалтқышында қолданылады. Ойын жасағыңыз келсе - C# таңдаңыз!",
  "си шарп": "C# арқылы Windows қосымшалар, веб-қызметтер және ойындар жасауға болады!",
  "csharp": "C# - заманауи, қауіпсіз тіл. .NET платформасында жұмыс істейді.",
  "unity": "Unity ойын қозғалтқышы C# тілін қолданады. Minecraft Dungeons, Pokemon Go - Unity-де жасалған!",
  "ойын жасау": "Ойын жасағыңыз келсе - C# + Unity таңдаңыз! Біздің курста ойын жасау негіздерін үйренесіз.",
  "c# ойын": "C# мен Unity арқылы 2D және 3D ойындар жасауға болады. Курсымызда негіздерін үйретеміз!",
  
  // Course questions
  "курс": "Бізде 3 курс бар: Python, C++ және C#. Әрқайсысында 25 тапсырма бар - оңайдан қиынға қарай.",
  "курстар": "Python (AI үшін), C++ (ойындар мен жүйелер үшін), C# (Unity ойындар үшін) - таңдаңыз!",
  "тапсырма": "Әр курста 25 тапсырма бар. Тапсырмалар 3 деңгейге бөлінген: оңай, орташа және қиын.",
  "қанша тапсырма": "Әр тілде 25 тапсырма бар. Барлығын орындасаңыз - кәсіпқой боласыз!",
  "қанша уақыт": "Бір курсты аяқтау шамамен 2-3 ай алады, күніне 1 сағат оқысаңыз.",
  "баға": "Барлық курстар толығымен ТЕГІН! Тіркеліп, бүгіннен бастаңыз!",
  "тегін": "Иә, барлық курстар мен тапсырмалар толығымен тегін! Ешқандай төлем жоқ.",
  "ақылы": "Жоқ, біздің курстар ақысыз! Барлығы тегін қол жетімді.",
  "сертификат": "Курсты аяқтағаннан кейін сертификат аласыз! Оны резюмеге қосуға болады.",
  
  // Registration
  "тіркелу": "Тіркелу үшін жоғарғы оң жақтағы 'Тіркелу' батырмасын басыңыз! Өте қарапайым.",
  "регистрация": "Тіркелу өте оңай - аты-жөніңіз, email және құпия сөз керек. 1 минуттан аз уақыт алады!",
  "кіру": "Аккаунтыңыз бар болса, 'Кіру' батырмасын басыңыз. Email мен құпия сөзді енгізіңіз.",
  "логин": "Жоғарғы оң жақтағы 'Кіру' батырмасын басып, аккаунтқа кіріңіз.",
  "аккаунт": "Аккаунт ашу үшін тіркеліңіз. Прогресс сақталады, тапсырмалар белгіленеді!",
  "пароль": "Құпия сөзді ұмытсаңыз - 'Құпия сөзді қалпына келтіру' сілтемесін басыңыз.",
  
  // Learning tips
  "қалай үйренемін": "1) Курс таңдаңыз 2) Тапсырмаларды ретімен орындаңыз 3) Код жазып машықтаныңыз 4) Қателесуден қорықпаңыз!",
  "кеңес": "Күн сайын код жазыңыз, тіпті 30 минут болса да. Үздіксіз машықтану - табыстың кілті!",
  "қиын болса": "Қиын болса - тоқтап демалыңыз, содан кейін қайта оралыңыз. Кеңестерді оқыңыз!",
  "түсінбедім": "Түсінбесеңіз - тапсырмадағы 'Кеңес' батырмасын басыңыз. Немесе видео сабақтарды қараңыз.",
  "қате": "Қате - үйренудің бір бөлігі! Қателік консолін оқыңыз, ол көмектеседі.",
  "неден бастау": "Егер жаңадан бастасаңыз - Python таңдаңыз. Ол ең оңай және танымал тіл!",
  "қай тілді": "Бастаушыларға - Python, ойын жасағысы келсе - C#, жылдамдық керек болса - C++.",
  "алғашқы тіл": "Бірінші тіл ретінде Python таңдауды ұсынамын - оңай және көп жерде қолданылады!",
  
  // About
  "кім жасады": "CodeSchool-ды Серікбай Ақбота және Өскенбай Інжумаржан жасады!",
  "авторлар": "Біздің платформаны Серікбай Ақбота мен Өскенбай Інжумаржан құрды.",
  "байланыс": "Бізбен WhatsApp арқылы байланысуға болады. Бетінің төменгі жағында батырма бар.",
  "whatsapp": "WhatsApp арқылы сұрақ қоюға болады - төменгі оң жақтағы жасыл батырманы басыңыз.",
  "телефон": "Бізге WhatsApp арқылы жазыңыз - көмектесуге қуаныштымыз!",
  
  // Programming basics
  "бағдарламалау": "Бағдарламалау - компьютерге тапсырмалар беру өнері. Код арқылы кез-келген идеяны жүзеге асыруға болады!",
  "программирование": "Бағдарламалау - болашақтың мамандығы! IT саласында жалақы жоғары, жұмыс қызықты.",
  "код": "Код - компьютер түсінетін нұсқаулар. Бағдарламашылар код арқылы қосымшалар, ойындар, сайттар жасайды.",
  "кодтау": "Кодтау - бағдарламалаудың басқаша атауы. Код жазу = бағдарламалау.",
  "ит": "IT саласы - болашақ! Бағдарламашылар, дизайнерлер, аналитиктер сұранысқа ие.",
  "жұмыс": "Бағдарламашылар әлемнің кез-келген жерінде жұмыс істей алады, тіпті үйден!",
  "жалақы": "Қазақстанда junior бағдарламашы 300-500 мың теңге, senior - 1-2 миллион теңге алады!",
  
  // Encouragement
  "қорқамын": "Қорықпаңыз! Барлық бағдарламашылар бір кезде бастаушы болған. Біз сізге көмектесеміз!",
  "үйрене аламын ба": "Әрине үйренесіз! Бағдарламалау - кез-келген адам меңгере алатын дағды.",
  "қиын ба": "Бастапқыда қиын көрінуі мүмкін, бірақ күн сайын оқысаңыз - оңайлай түседі!",
  "рахмет": "Рахмет сізге де! Сұрақтарыңыз болса, кез-келген уақытта жазыңыз!",
  "сау бол": "Сау болыңыз! Оқуда сәттілік! Қайта келіңіз!",
  "көрісемін": "Көрісемін! Оқуыңызға сәттілік тілеймін!",
  "жақсы": "Керемет! Тағы сұрағыңыз болса - жазыңыз!",
  "түсіндім": "Өте жақсы! Енді курсқа өтіп, тапсырмаларды орындауға болады!",
  
  // Specific questions
  "ai": "AI (жасанды интеллект) үшін Python - ең жақсы таңдау! TensorFlow, PyTorch кітапханалары бар.",
  "машиналық оқыту": "Machine Learning үшін Python үйреніңіз. Деректер талдау, нейрондық желілер - бәрін үйренесіз!",
  "веб": "Веб-сайт жасау үшін Python (Django, Flask) немесе JavaScript үйреніңіз.",
  "мобильді": "Мобильді қосымша жасау үшін - React Native, Flutter немесе Swift (iOS) / Kotlin (Android).",
  "жас": "Бағдарламалауды кез-келген жаста үйренуге болады! 10 жастан 60 жасқа дейін - барлығы үйренеді.",
  "уақыт": "Күніне 1-2 сағат жеткілікті. Ең бастысы - үздіксіз оқу!",
  
  // Fun responses
  "сен кімсің": "Мен CodeBot - сіздің достық робот көмекшіңіз! Бағдарламалау туралы бәрін білемін!",
  "робот": "Иә, мен робот! Бірақ достық және көмекшіл робот! Сұрақ қойыңыз!",
  "бот": "Мен CodeBot - бағдарламалау туралы сұрақтарға жауап беретін чат-бот!",
  "жасанды интеллект": "Иә, мен AI-мен жұмыс істеймін! AI үйренгіңіз келсе - Python курсын таңдаңыз!",
}

const defaultResponses = [
  "Қызық сұрақ! Нақтырақ сұрасаңыз - жақсырақ жауап берер едім. Python, C++ немесе курстар туралы сұраңыз!",
  "Мен бұл туралы әлі білмеймін, бірақ бағдарламалау туралы сұрасаңыз - көмектесемін!",
  "Түсінбедім. 'Python', 'курс', 'тіркелу', 'қалай үйренемін' сияқты сөздерді қолданып көріңіз!",
  "Бұл менің білімімнен тыс. Бағдарламалау тілдері немесе курстар туралы сұраңыз!",
]

const greetings = [
  "Сәлем! Мен CodeBot - сіздің достық көмекшіңіз! Не білгіңіз келеді?",
]

function CuteRobotIcon({ isHappy, isWaving }: { isHappy?: boolean; isWaving?: boolean }) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-lg"
    >
      {/* Background */}
      <circle cx="50" cy="50" r="48" className="fill-primary/5" />
      
      {/* Antenna */}
      <line
        x1="50"
        y1="14"
        x2="50"
        y2="24"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-primary"
      />
      <circle cx="50" cy="11" r="5" className="fill-accent" />
      
      {/* Head - very rounded and cute */}
      <rect
        x="20"
        y="24"
        width="60"
        height="42"
        rx="18"
        className="fill-primary"
      />
      
      {/* Face plate - cream/light colored */}
      <rect
        x="26"
        y="30"
        width="48"
        height="32"
        rx="14"
        className="fill-secondary"
      />
      
      {/* Rosy cheeks */}
      <ellipse cx="32" cy="52" rx="6" ry="3" className="fill-accent/30" />
      <ellipse cx="68" cy="52" rx="6" ry="3" className="fill-accent/30" />
      
      {/* Eyes - big, round, kawaii style */}
      <ellipse cx="38" cy="44" rx="8" ry="9" className="fill-foreground" />
      <ellipse cx="62" cy="44" rx="8" ry="9" className="fill-foreground" />
      
      {/* Eye whites/highlights */}
      <circle cx="35" cy="41" r="4" fill="white" />
      <circle cx="59" cy="41" r="4" fill="white" />
      <circle cx="40" cy="45" r="2" fill="white" opacity="0.5" />
      <circle cx="64" cy="45" r="2" fill="white" opacity="0.5" />
      
      {/* Eyebrows - friendly */}
      <path
        d="M30 36 Q38 33, 44 36"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="stroke-primary"
      />
      <path
        d="M56 36 Q62 33, 70 36"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="stroke-primary"
      />
      
      {/* Mouth */}
      {isHappy ? (
        // Big happy smile
        <path
          d="M40 56 Q50 66, 60 56"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          className="stroke-foreground"
        />
      ) : (
        // Small friendly smile
        <path
          d="M42 56 Q50 62, 58 56"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          className="stroke-foreground"
        />
      )}
      
      {/* Ears - round and cute */}
      <circle cx="14" cy="45" r="8" className="fill-primary" />
      <circle cx="14" cy="45" r="4" className="fill-accent/50" />
      <circle cx="86" cy="45" r="8" className="fill-primary" />
      <circle cx="86" cy="45" r="4" className="fill-accent/50" />
      
      {/* Body */}
      <rect
        x="30"
        y="66"
        width="40"
        height="24"
        rx="10"
        className="fill-primary"
      />
      
      {/* Heart on chest */}
      <path
        d="M50 73 C47 70, 42 71, 42 75 C42 79, 50 84, 50 84 C50 84, 58 79, 58 75 C58 71, 53 70, 50 73"
        className="fill-accent"
      />
      
      {/* Arms */}
      {isWaving ? (
        // Waving arm
        <>
          <ellipse cx="22" cy="72" rx="8" ry="5" className="fill-primary" />
          <ellipse 
            cx="82" 
            cy="65" 
            rx="8" 
            ry="5" 
            className="fill-primary"
            transform="rotate(-30 82 65)"
          />
        </>
      ) : (
        // Normal arms
        <>
          <ellipse cx="22" cy="75" rx="8" ry="5" className="fill-primary" />
          <ellipse cx="78" cy="75" rx="8" ry="5" className="fill-primary" />
        </>
      )}
    </svg>
  )
}

interface Message {
  text: string
  isBot: boolean
}

export function RobotAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isWaving, setIsWaving] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
      // Wave on first appear
      setIsWaving(true)
      setTimeout(() => setIsWaving(false), 2000)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ text: greetings[0], isBot: true }])
    }
  }, [isOpen, messages.length])

  const findAnswer = (question: string): string => {
    // Normalize the question
    const normalized = question
      .toLowerCase()
      .trim()
      .replace(/[?!.,]/g, "")
      .replace(/\s+/g, " ")
    
    // Check exact matches first
    for (const [keyword, answer] of Object.entries(knowledgeBase)) {
      if (normalized === keyword) {
        return answer
      }
    }
    
    // Check if question contains any keyword
    for (const [keyword, answer] of Object.entries(knowledgeBase)) {
      if (normalized.includes(keyword)) {
        return answer
      }
    }
    
    // Check partial matches
    const words = normalized.split(" ")
    for (const word of words) {
      if (word.length > 2) {
        for (const [keyword, answer] of Object.entries(knowledgeBase)) {
          if (keyword.includes(word) || word.includes(keyword)) {
            return answer
          }
        }
      }
    }
    
    // Default response
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSend = () => {
    if (!inputValue.trim()) return
    
    const userMessage = inputValue.trim()
    setMessages(prev => [...prev, { text: userMessage, isBot: false }])
    setInputValue("")
    setIsTyping(true)
    
    // Simulate typing delay
    setTimeout(() => {
      const answer = findAnswer(userMessage)
      setMessages(prev => [...prev, { text: answer, isBot: true }])
      setIsTyping(false)
    }, 600 + Math.random() * 400)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend()
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat window */}
      <div
        className={cn(
          "transition-all duration-300",
          isOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        <Card className="relative w-[340px] overflow-hidden border-primary/20 bg-card shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b bg-primary/5 px-4 py-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <span className="font-semibold text-primary">CodeBot</span>
              <span className="rounded-full bg-green-500 px-2 py-0.5 text-xs text-white">online</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 rounded-full hover:bg-primary/10"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Messages */}
          <CardContent className="h-[320px] overflow-y-auto p-4">
            <div className="flex flex-col gap-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    msg.isBot
                      ? "self-start rounded-bl-md bg-secondary text-secondary-foreground"
                      : "self-end rounded-br-md bg-primary text-primary-foreground"
                  )}
                >
                  {msg.text}
                </div>
              ))}
              {isTyping && (
                <div className="self-start rounded-2xl rounded-bl-md bg-secondary px-4 py-3">
                  <span className="flex gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </CardContent>
          
          {/* Input */}
          <div className="border-t bg-card p-3">
            <div className="flex gap-2">
              <Input
                placeholder="Сұрағыңызды жазыңыз..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 rounded-full border-primary/20 bg-secondary/50 px-4"
              />
              <Button 
                size="icon" 
                onClick={handleSend} 
                disabled={!inputValue.trim()}
                className="rounded-full"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Robot character - no glow, just the cute robot */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "relative cursor-pointer rounded-full bg-card p-1 shadow-lg transition-transform duration-300",
          "hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          isWaving && "animate-bounce"
        )}
        aria-label="Робот ассистент"
      >
        <CuteRobotIcon isHappy={isOpen} isWaving={isWaving} />
      </button>
    </div>
  )
}
