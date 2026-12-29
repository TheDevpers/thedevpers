/**
 * What Dev knows about branding, marketing, websites and software: short, honest advice for
 * business owners (used by data/dev.js). Edit freely, one entry per question.
 *
 * q: the question as a button under related answers.   when, not, price: as in data/devTalk.js.
 */
export const KNOW = {
  brand: [
    {
      q: "What types of logos are there?",
      when: ["type|types|kind|kinds|style|styles logo|logos", "wordmark|lettermark|monogram|emblem|mascot"],
      not: "best|need|which",
      text: "Six main types:\n• Wordmark: your name, drawn well\n• Letters: only your initials\n• Symbol: a small picture\n• Combined: symbol and name together\n• Emblem: the name inside a badge\n• Mascot: a character, like me!\nYou can see a drawing of each one on the Packages page.",
      links: [{ label: "See them on Packages", to: "packages" }],
    },
    {
      q: "Which logo type is best for me?",
      when: [
        "suggest|recommend logo|logos",
        "which|what|best|right logo|logos type|best|right|choose|pick|need|suits",
      ],
      not: "makes|make|good",
      text: "For a new business a combined logo is usually best: people learn your name, and later the symbol can stand alone on your profile picture or app. A short name works well as a wordmark, a long one as letters. Food, kids and sports brands do well with a mascot.",
    },
    {
      q: "What makes a good logo?",
      when: [
        "good|great|best|professional|perfect|better|improve|strong logo|logos makes|make|made|how|what|tips",
      ],
      not: "price|you",
      text: "It is simple, easy to remember, and still clear when it is very small or in one colour. It fits your business and does not look like your competitor's. A good test: can someone draw it from memory after one look?",
    },
    {
      q: "Is a logo the same as a brand?",
      when: [
        "difference|same|vs|versus|between logo brand|branding|identity",
        "what branding|brand is|mean|means|meaning",
        "what brand identity is|mean|means|in",
      ],
      not: "guide|guideline|guidelines|book|manual|voice|tone|name|slogan|important|why|good|should|makes",
      text: "Not quite. A logo is one mark. Your brand is everything people see and feel: logo, colours, fonts, photos, the way you speak and how you treat customers. The logo is the face, the brand is the whole person.",
    },
    {
      q: "Which colours should I choose?",
      when: [
        "colour|colours|color|colors|palette which|what|choose|pick|best|good|right|suggest|combination|brand",
      ],
      not: "logo-design",
      text: "Pick one main colour, one or two helpers, and a dark and a light one. Think about the feeling: blue is calm and trusted, red is energy and food, green is nature and health, black looks premium. Then check your competitors and choose something different.",
    },
    {
      q: "Which fonts should I use?",
      when: ["font|fonts|typography|typeface"],
      text: "Two fonts are enough: one with character for headings and an easy one for reading. Check that they work on phones and, if you need it, in Nepali. Then use the same two everywhere.",
    },
    {
      q: "How do I choose a brand name?",
      when: [
        "name|naming choose|pick|find|good|idea|ideas|suggest|need|best|help brand|business|company|shop|for",
      ],
      not: "your|you|who",
      text: "Keep it short, easy to say and easy to spell. Say it on the phone: does the other person get it right the first time? Then check that the web address, the social media names and the company name are free. The team can help you find one.",
    },
    {
      q: "What is a brand guide?",
      when: [
        "guide|guideline|guidelines|guidebook brand|branding|logo",
        "brand book|manual|guideline|guidelines",
      ],
      text: "A small book of rules for your brand: how to use the logo, the exact colours and fonts, the photo style and the tone of voice. With it, everyone who makes something for you keeps the same look.",
    },
    {
      q: "When should I rebrand?",
      when: ["rebrand|rebranding", "when|should change|refresh|redesign|new brand|logo"],
      not: "price|much",
      text: "When your look no longer fits: you grew, you sell something new, people mix you up with others, or you feel shy to share your page. If people already know your logo, a small refresh is safer than changing everything.",
    },
    {
      q: "How do I make my brand memorable?",
      when: [
        "compete|beat|against|win competitors|competitor|competition|brands|others|big|bigger|companies",
        "memorable|remember|remembered|recognise|recognize|recognised|recognition|awareness brand|business|company|us|me|people|logo",
        "stand|different out|competitors|competition|others",
      ],
      not: "devpers",
      text: "Say one clear thing about why you are different, and repeat it. Use the same colours, fonts and tone everywhere, for a long time. Add one thing that is only yours: a shape, a character, a phrase. People remember what they see again and again.",
    },
    {
      q: "What is brand voice?",
      when: ["voice|tone brand|business|company|speak|write|of|good", "slogan|tagline"],
      not: "assistant",
      text: "It is how your brand talks. Choose three words, for example friendly, clear, funny, and write everything that way: posts, website, even bills. A slogan should be short and say what people get from you.",
    },
    {
      q: "Can someone copy my logo?",
      when: ["trademark|copyright|copied|copy|register|protect|steal logo|brand|name|trademark"],
      not: "website",
      text: "Registering it as a trademark protects you best. In Nepal that is done at the Department of Industry; for the legal part, ask a lawyer. Every logo here is drawn from zero and you get the original files.",
    },
    {
      q: "What makes good packaging?",
      when: [
        "packaging|package|label|box good|design|tips|makes|important|better|for product|products|good|packaging",
      ],
      not: "services|your",
      text: "People should see in three seconds what it is, who made it and why it is good. Use one strong colour, big readable words, and make it look right on a shelf and in a small phone photo.",
    },
    {
      q: "Why does branding matter?",
      when: [
        "why branding|brand|logo|identity important|need|matter|matters|good|necessary|should",
        "importance|important|benefit|benefits branding|brand|logo",
      ],
      not: "price|you",
      text: "People choose what they know and trust. With a clear brand they remember you, you can ask a fair price, and every post, sign and package works for you together. Without one you start from zero every time.",
    },
    {
      q: "How do I build trust with customers?",
      when: [
        "build|gain|win|earn|get|make|more trust|trusted customer|customers|people|brand|business|my|clients",
      ],
      not: "devpers|you|your",
      text: "Show real people and real work, keep what you promise, answer fast, and put clear prices, an address and reviews where everyone sees them. Small things count too: the same logo everywhere and no spelling mistakes.",
    },
    {
      q: "I am starting a business. What comes first?",
      when: [
        "starting|new business how",
        "what|where|which|how should|do|come|comes|to first|start|begin",
        "starting|start|new|open|opening|launch business|shop|company|cafe|restaurant|startup first|how|what|starting|tips|need",
      ],
      not: "google|search|price|website|app|apps|software|marketing|ads|saas|store|project|you|post",
      text: "In this order: 1. a good name, 2. a simple logo and colours, 3. a Google Business Profile and one or two social pages, 4. a small website, 5. ads. Talk to real customers from day one, they tell you what to fix.",
    },
  ],

  marketing: [
    {
      q: "How do I get more customers?",
      when: [
        "grow|expand my|our|a business|shop|cafe|restaurant|hotel|company|store|salon|brand",
        "promote|advertise|market|marketing|promotion my|a|our how|promote|advertise|ways|tips business|shop|cafe|restaurant|hotel|product|products|company|brand|store|salon|page",
        "more|get|attract|find|bring|increase|gain customer|customers|client|clients|leads|buyers|orders",
        "increase|grow|more|boost|improve sales|sale|selling|business|revenue",
      ],
      not: "your|website|app|awareness",
      text: "Make three things strong, in this order:\n1. Be easy to find: Google Business Profile, a clear website, active social media\n2. Be easy to trust: real photos, reviews, clear prices\n3. Be easy to buy from: WhatsApp button, short form, fast replies\nAfter that, ads bring more people to something that already works.",
    },
    {
      q: "What is digital marketing?",
      when: ["what digital|online marketing is|mean|means|meaning", "what marketing is|mean|means"],
      not: "best|good",
      text: "Everything you do online so the right people find you, trust you and buy: social media, ads, Google search (SEO), videos, email and messages. The good part: you can measure what works.",
    },
    {
      q: "Which social media is best?",
      when: [
        "facebook|instagram|tiktok|linkedin|youtube good|worth|useful|enough business|shop|company|for|it",
        "which|what|best|better social|platform|platforms|media|facebook|instagram|tiktok|linkedin|youtube best|better|use|choose|for|or|should|platform|platforms",
        "facebook|instagram|tiktok|linkedin or|vs facebook|instagram|tiktok|linkedin|youtube",
      ],
      not: "ads|ad|post|posts|time|often|google",
      text: "Go where your customers are. Facebook is strong for local shops and families, Instagram for fashion, food and travel, TikTok for reaching new people fast, LinkedIn for selling to companies. Two done well are better than five done badly.",
    },
    {
      q: "What should I post?",
      when: [
        "what|which|idea|ideas|kind|type post|posts|posting|content should|post|idea|ideas|make|create|good|share|content|for",
      ],
      not: "website|time|often|blog",
      text: 'Mix four things: show your work, teach something useful, show the people behind it, and share happy customers. Only about one post in five should say "buy". Start every post with something that makes people stop.',
    },
    {
      q: "How often should I post?",
      when: ["how often|many|much post|posts|posting", "best|good|right|when time|post post|posting|upload"],
      not: "price",
      price: true,
      text: "Three or four good posts a week are better than one weak post every day. Choose days you can keep for months. For the best time, look at your page's own statistics; evenings are often a good start.",
    },
    {
      q: "How do I make good reels?",
      when: ["reel|reels|video|videos|viral|tiktok good|make|go|better|tips|improve|views|how|short"],
      not: "price|you|edit|editing|much",
      text: "Win the first two seconds: start with the result or a question. One idea per video, big captions because many people watch without sound, and keep it short. Finish with one clear thing to do.",
    },
    {
      q: "How do I get more followers?",
      when: [
        "follower|followers|likes|reach|engagement|audience more|get|grow|gain|increase|improve|buy|low|how",
      ],
      text: "Post regularly, use reels to reach new people, answer every comment, and work with other local pages. Please never buy followers: they do not buy from you, and your real posts reach fewer people.",
    },
    {
      q: "Facebook ads or Google ads?",
      when: [
        "facebook|meta|instagram google ads|ad|advertising|or|vs|better",
        "which ads|ad best|better|choose|use|should",
      ],
      text: 'Google ads catch people who are already looking for you, like "plumber near me". Facebook and Instagram ads show you to people who did not know you yet, so they need a good picture or video. For a new product start with Facebook, for a service people search for start with Google.',
    },
    {
      q: "What budget do I need for ads?",
      when: [
        "spend|spending|budget ads|ad|advertising|marketing|boost|boosting|facebook|instagram|google",
        "ads|ad|marketing budget",
      ],
      not: "your|charge",
      price: true,
      text: "Start small and test: two or three different ads for one or two weeks, then put more money only on the one that works. Work backwards too: if a new customer brings you Rs. 2,000, you can pay a part of that to get them. The ad money goes to Facebook or Google, our work is separate.",
    },
    {
      q: "Why are my ads not working?",
      when: [
        "ads|ad|boost|boosting|marketing not|isn|isnt|dont|doesn|doesnt|no|why working|work|sales|results|result|failing",
      ],
      text: "Usually it is one of these: shown to the wrong people, a picture nobody stops for, an offer that is not clear, or a slow page after the click. Change one thing at a time, so you know what helped.",
    },
    {
      q: "What is SEO?",
      when: [
        "what|explain|mean|means seo is|mean|means|explain|does|seo",
        "seo meaning|means|important|worth|need",
      ],
      not: "price|you|improve|better",
      text: "SEO means your website comes up when people search on Google, without paying for every click. It needs a fast, clear website, pages that answer what people search for, and other sites that mention you. It takes a few months, but it keeps working.",
    },
    {
      q: "How do I come up first on Google?",
      when: [
        "first|top|rank|ranking|higher|appear|show|up|found google|search",
        "improve|better|tips|increase|how seo improve|better|tips|increase|do",
        "google rank|ranking",
      ],
      not: "you|your|ads|price|long",
      text: 'Make one good page for each service, use the words your customers type, keep the site fast on phones, fill in your Google Business Profile and collect real reviews. Be careful with anyone who promises "number 1 in a week": nobody can promise that.',
    },
    {
      q: "What is a Google Business Profile?",
      when: ["google map|maps|business|profile|gmb|listing|location"],
      not: "ads",
      text: "It is the free box with your photos, phone, opening hours and reviews on Google Search and Maps. For a local business it is the best free marketing there is. Fill in everything, add new photos, and ask happy customers for a review.",
    },
    {
      q: "Is email marketing still good?",
      when: ["email|newsletter|sms|whatsapp marketing|newsletter|campaign|campaigns|campaigns|broadcast"],
      text: "Yes, for people who already know you: new offers, a reminder, a thank you. Write only to people who said yes, keep it short, one message with one button. The list is yours, no app can take it away.",
    },
    {
      q: "Should I work with influencers?",
      when: ["influencer|influencers|creator|creators|collab|collaboration"],
      not: "your|you",
      text: "It can work well. Choose a smaller creator whose followers live near you and really like the topic, instead of just a big number. Give them a code or link, so you can see how many people came.",
    },
    {
      q: "How do I know if marketing works?",
      when: [
        "measure|track|tracking|analytics|roi|results|know marketing|ads|website|visitors|seo|works|working|see",
      ],
      not: "you|your|everything",
      text: "Count what matters: messages, calls and sales, not only likes. Ask every new customer how they found you, and put analytics on the website. If you know what one customer costs, you know what to do more of.",
    },
    {
      q: "What can I do with a small budget?",
      when: [
        "small|low|tight|limited|little|less|zero|no budget|money",
        "free marketing|ways|tools|advertising",
      ],
      price: true,
      text: "Start with what is free: Google Business Profile, regular posts, reviews and quick replies. Then a good logo and a small website of a few pages. Add ads and more pages when money comes in. You do not have to do everything at once.",
    },
    {
      q: "Who is my target audience?",
      when: [
        "target|ideal|right audience|customer|customers|market|people",
        "marketing|content strategy|plan",
      ],
      text: 'Write down one real person who would love your product: age, place, what they need, what stops them from buying, and which apps they use. Then make every post and page for that person. A plan for "everyone" reaches no one.',
    },
    {
      q: "Why does marketing matter?",
      when: [
        "why marketing|advertising important|need|matter|matters|necessary|should",
        "importance|important|benefit|benefits marketing|advertising",
      ],
      not: "price|you",
      text: "The best product does not sell if nobody knows it. Marketing brings new people, reminds old customers you are there, and shows you with numbers what they really want.",
    },
    {
      q: "How do I get good reviews?",
      when: [
        "get|collect|ask|more|good google|good|more|get|customer|customers|for review|reviews|rating|ratings",
      ],
      not: "bad|negative|your|you|see|show",
      text: "Ask right after a happy moment, and make it easy: send the direct link or put a QR code on the bill. Answer every review, also the short ones. Never buy or write fake ones, Google removes them and people notice.",
    },
    {
      q: "How do I answer a bad review?",
      when: ["bad|negative|fake|angry review|reviews|comment|comments|customer|customers"],
      not: "you|your",
      text: "Answer calmly and quickly, say thank you, say sorry if it was your mistake, and offer to fix it by phone or message. Never fight in public. A good answer to a bad review often wins more trust than ten good ones.",
    },
    {
      q: "How do I keep my customers?",
      when: ["keep|retain|loyal|loyalty|repeat|return|returning|back customer|customers|clients|buyers"],
      not: "price|you|your",
      text: "Do what you promised, then a little more. Say thank you, remember what they bought, and write to them now and then with something useful. Keeping a customer costs much less than finding a new one.",
    },
    {
      q: "How do I write good posts?",
      when: [
        "write|writing|caption|captions|copywriting how|good|better|tips|great|help content|caption|captions|post|posts|text|copy|copywriting|ad",
      ],
      not: "price|you|website",
      text: 'Write like you talk. First line: why should they care? Then one idea in short sentences, and at the end one thing to do, like "send us a message". Read it aloud: if you stumble, make it shorter.',
    },
  ],

  web: [
    {
      q: "Do I need a website?",
      when: [
        "do|why|should|is|really i|we|business|shop|company|needed|necessary|important need|have|needed|necessary|important website|site",
        "facebook|instagram|page enough|instead website|site|enough",
      ],
      not: "app|application|apps|price|first",
      text: "If people should find you on Google and trust you, yes. A Facebook page is rented: the rules and the reach can change any day. A website is yours, it is open day and night, and it answers the same questions so you don't have to.",
    },
    {
      q: "What makes a good website?",
      when: [
        "good|great|best|better|professional|perfect|successful|effective website|site|webpage|homepage makes|how|should|tips|features|improve|what",
        "improve|better website|site",
      ],
      not: "price|you|your|sales|ui|ux|brand",
      text: "In five seconds people should know what you do, why you are good and what to do next. It is fast, easy on a phone, uses real photos and simple words, and has one clear button on every screen. If something does not help the visitor, take it out.",
    },
    {
      q: "What is good UI design?",
      when: [
        "good|great|best|better|improve|tips|rules|clean|modern|nice ui|ux|uiux|interface|design ui|ux|uiux|interface|tips|rules|principles|how|makes",
      ],
      not: "price|you|your|brand|packaging|logo",
      text: "Good UI feels obvious. Clear order (the most important thing is the biggest), lots of space, few colours, readable text, and buttons that look like buttons. Keep the same style on every screen, and watch a real person use it: you see the problems at once.",
    },
    {
      q: "What is the difference between UI and UX?",
      when: ["ui ux difference|vs|versus|between|mean|means|what", "what ui|ux|uiux is|mean|means"],
      not: "price|good",
      text: "UI is how it looks: colours, buttons, text. UX is how it feels to use: is it easy, is it quick, do people find what they want? A door is a good example: UI is the handle, UX is knowing if you push or pull.",
    },
    {
      q: "Which pages does my website need?",
      when: [
        "which|what|many pages|page|sections need|have|should|needs|include|website",
        "what should|include|put|have|write website|homepage include|have|put|content|website|on|in",
      ],
      not: "price|you",
      text: "Most businesses need five: Home, About, Services or Products, Work or Reviews, and Contact. Shops add product pages, hotels add rooms and booking. Start small, more pages can come later.",
    },
    {
      q: "What do I need to give you?",
      when: [
        "what need|have|should|must give|prepare|provide|send|ready you|website|start|starting|prepare|project",
        "do|who|you write|writes|writing content|text|photos",
      ],
      not: "price",
      text: "Your logo if you have one, a few lines about what you do, real photos, your phone and address, and two or three websites you like. If something is missing, the team helps you make it.",
    },
    {
      q: "What are a domain and hosting?",
      when: [
        "what domain|hosting is|are|mean|means|difference",
        "need|buy|choose|get|which domain|hosting",
        "domain hosting difference|and",
      ],
      not: "price|you",
      text: "The domain is your address, like yourshop.com. Hosting is the land where the house stands: a computer that is always on and shows your website. You need both, and the team can set them up for you. Keep the domain in your own name.",
    },
    {
      q: "WordPress or custom made?",
      when: [
        "wordpress|wix|shopify|template|templates|squarespace",
        "custom vs|or|better|coded website|site|template",
      ],
      not: "price",
      text: "WordPress or a template is quick and fine for a simple site or blog, but it needs regular updates and can get slow. Custom made is faster, safer and looks like nobody else, and it fits when you want something special. Share your plan and you get an honest answer about which one is enough.",
    },
    {
      q: "Why is my website slow?",
      when: ["slow|speed|faster|loading|heavy website|site|page|app|speed|load|loading|make"],
      not: "deliver",
      text: "Mostly because of very big photos, too many plugins or weak hosting. Make the photos smaller, remove what you do not use, and move to better hosting. It matters: many people leave when a page needs more than three seconds.",
    },
    {
      q: "How can my website sell more?",
      when: [
        "website|site|store|shop|page sell|sales|convert|conversion|customers|leads|messages more|get|increase|improve|no|not|better|how|bring",
        "conversion|conversions",
      ],
      not: "price|you|open|build",
      text: "Put one clear offer at the top, show reviews and real photos, answer the usual worries (price, delivery, returns), and make buying short: few steps, eSewa, Khalti or cash on delivery, and a WhatsApp button for questions.",
    },
    {
      q: "Which payments can a website take?",
      when: [
        "esewa|khalti|fonepay|stripe|paypal",
        "payment|payments|pay website|store|shop|site|online|gateway|methods",
      ],
      not: "how|when|you|quote",
      text: "In Nepal: eSewa, Khalti, Fonepay, cards and cash on delivery. For customers in other countries it depends on where your company and bank are. You open the account in your name, and the team connects it.",
    },
    {
      q: "When should I redesign my website?",
      when: [
        "redesign|old|outdated|update|renew|refresh website|site when|redesign|old|outdated|should|need",
      ],
      not: "price|much|you",
      text: "When it is hard to use on a phone, slow, looks older than your business, or brings no messages. You do not always need a new one: sometimes a new home page and faster loading are enough. The team can look at yours and tell you.",
    },
    {
      q: "How do I keep my website safe?",
      when: [
        "keep|protect|safe|secure|security|prevent|stop|avoid website|site|account|hack|hacking|hackers|hacked|data how|tips|keep|protect|prevent|avoid|stop",
        "strong password|passwords",
        "what ssl|https",
      ],
      not: "price|you|your|my-data",
      text: "Four habits stop most problems: long and different passwords, a second step at login (2FA), updates as soon as they come out, and a backup in another place. SSL, the small lock in the browser, should be on every website.",
    },
    {
      q: "What is a landing page?",
      when: ["landing page|pages"],
      not: "price|make|you",
      text: "One page made for one goal, for example a new product or an ad. No long menu, just the offer, the proof and one button. If you pay for ads, send people to a landing page, not to your home page.",
    },
    {
      q: "How do I sell online?",
      when: [
        "sell|selling|start|open|launch|begin online|ecommerce|e-commerce store|shop|online|business|products|ecommerce|e-commerce how|start|tips|sell",
      ],
      not: "price|you|long|want",
      text: "Start with your ten best products. You need good photos, clear prices, delivery you can trust, and easy payment (cash on delivery, eSewa, Khalti). Begin with orders by message if you like, and move to an online store when it gets too much to do by hand.",
    },
    {
      q: "Which photos should I use?",
      when: [
        "photo|photos|picture|pictures|image|images|photography what|which|use|need|good|best|better|how|tips",
      ],
      not: "price|you",
      text: "Your own. Real photos of your people, place and products build more trust than perfect stock pictures. A phone is enough: daylight near a window, a clean background, and one style for all of them.",
    },
  ],

  software: [
    {
      q: "Do I need an app or a website?",
      when: [
        "app|application website|site or|vs|versus|better|difference|between|need",
        "do|should i|we|business need app|application",
      ],
      not: "price|you",
      text: "Start with a website: everyone can open it, Google finds it, and it costs less. Choose an app when people use it every week, or when it needs the camera, location, notifications or must work without internet.",
    },
    {
      q: "What is a CRM?",
      when: [
        "what|why|mean|means|explain|need|benefit|benefits|use|who crm is|mean|means|explain|need|for|does|benefit|benefits|help|use",
      ],
      not: "price",
      text: "A CRM keeps all your customers in one place: who they are, what they bought, who you must call today and who has not paid. It is worth it when notebooks and chats start losing customers for you.",
    },
    {
      q: "What is SaaS?",
      when: [
        "what|mean|means|explain|how saas|subscription is|mean|means|explain|work|works|does|start|build",
      ],
      not: "price",
      text: "Software that people use online and pay for every month, like Netflix but for a tool. You build it once and many customers use it. The hard part is not the code, it is solving a problem people really pay for.",
    },
    {
      q: "I have an app idea. How do I start?",
      when: [
        "app|software|saas|startup|product idea|ideas|start|launch|build|begin how|have|start|idea|first|launch",
        "what mvp|prototype",
        "mvp",
      ],
      not: "price|much|long|you|can",
      text: "First talk to ten people who have the problem. Then build only the one thing they need most (this is called an MVP), let real people use it, and add the rest after that. Before any code comes a clickable design, so mistakes are cheap.",
    },
    {
      q: "Ready-made or custom software?",
      when: [
        "ready|readymade|ready-made|custom|excel software|system|app|crm|or|vs|better|instead",
        "why|when custom software|system",
      ],
      not: "price",
      text: "Ready-made is good when your work is like everyone else's: you start today and pay every month. Custom is better when you change your work to fit the tool, use three tools for one job, or pay for many users. Then your own system fits you and belongs to you.",
    },
    {
      q: "What can software do for my business?",
      when: [
        "automate|automation|digitalize|digitize|digital|manual my|business|work|works|tasks|shop|office|automation|system",
        "software|system|crm|app help|benefit|benefits|do|useful my|business|shop|company|restaurant|hotel|clinic|school",
      ],
      not: "price|marketing|you",
      text: "It takes away work you repeat every day: bills, stock, bookings, attendance, reminders and reports. Write down what takes your team the most time each week. That is the first thing to make automatic.",
    },
    {
      q: "Android or iPhone first?",
      when: ["android iphone|ios first|or|better|both|which|and"],
      not: "price|much|you|make|build",
      text: "In Nepal most people use Android, so Android first is a good start. If your customers are in Europe, America or Australia, think of iPhone too. Both can be built from one code, which saves money.",
    },
    {
      q: "Can AI help my business?",
      when: [
        "ai|chatbot|chatgpt|bot help|use|add|business|website|app|put|have business|website|app|shop|company|my|customers",
      ],
      not: "price|are|dev",
      text: "Yes, for clear jobs: answering usual questions day and night, sorting messages, writing first drafts, reading bills. Keep a person for the important answers. Start with one job, check that it saves time, then add more.",
    },
    {
      q: "How is software made?",
      when: [
        "how|steps software|app|application|apps|system made|built|develop|developed|created|development|process",
      ],
      not: "price|long|you|dev|much",
      text: "First comes a talk about the problem, then a drawing of every screen, then the app is built in small parts you can try every week, then test, launch and look after it. The more questions you answer at the start, the fewer surprises later.",
    },
    {
      q: "Which technology is best?",
      when: [
        "which|what|best technology|technologies|tech|framework|programming|stack|react|flutter|laravel|node",
      ],
      not: "price|culture|devpers",
      text: "The one that fits the job and that many developers know, so you are never stuck with one person. For websites, modern tools such as React work well. As an owner, look at three things instead: is it fast, is it safe, and does the code belong to you?",
    },
    {
      q: "What are ERP and POS?",
      when: ["erp", "pos what|is|need|mean|means|system"],
      not: "price",
      text: "A POS is the till: it takes the order, prints the bill and counts the stock. An ERP is bigger: it joins sales, stock, staff and accounts in one system. A shop or restaurant usually starts with a POS or a CRM, an ERP comes when you have several branches.",
    },
  ],
};

/** For wide questions: "how can we make our brand and website better?" One piece of advice per topic. */
export const TOPICS = {
  brand: {
    name: "Brand",
    words: "brand brands branding logo logos identity rebrand".split(" "),
    text: "say one clear thing that makes you different, get a simple logo, and use the same few colours and fonts everywhere.",
  },
  web: {
    name: "Website and UI",
    words: "website websites site web webpage ui ux uiux interface".split(" "),
    text: "in five seconds people should see what you do and what to click. Make it fast, easy on phones, with real photos and lots of space.",
  },
  marketing: {
    name: "Marketing",
    words: "marketing ads advertising social seo promotion promote".split(" "),
    text: "show up often on the one or two places your customers use, teach and show more than you sell, and answer fast.",
  },
  software: {
    name: "Software",
    words: "software softwares app apps application crm saas system".split(" "),
    text: "start with the one job that wastes the most time, keep the screens simple, and add more when people really use it.",
  },
};
for (const list of Object.values(KNOW)) {
  for (const k of list) {
    k.when = k.when.map((line) => line.split(" ").map((w) => w.split("|")));
    k.not = k.not?.split("|") ?? [];
  }
}
