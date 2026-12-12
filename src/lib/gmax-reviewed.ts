import type { GmaxNote } from "./gmax-note";

export const gmaxReviewed: Record<string, GmaxNote> = {
  wishly: {
    summary: "Build a private birthday page with photos and music, then invite friends to contribute notes or short videos. You choose which wishes appear. The recipient opens a link in their browser and can blow out the candles using their phone’s microphone. Building and previewing are free, and publishing is a one-time purchase.",
    sources: [{ label: "Wishly", url: "https://usewishly.app/" }],
    screenshot: {
      path: "/gmax/wishly.webp",
      width: 960,
      height: 680,
      alt: "Wishly’s homepage shows previews of a birthday page and a group tribute.",
      source: { label: "Screenshot of Wishly’s homepage", url: "https://usewishly.app/" },
    },
    links: [
      { kind: "try", label: "Try the birthday page demo", url: "https://usewishly.app/demo" },
      { kind: "video", label: "Birthday page preview", url: "https://usewishly.app/landing/previews/birthday.mp4" },
      { kind: "screenshots", label: "See birthday page screenshots", url: "https://usewishly.app/examples" },
    ],
  },
  bouquet: {
    summary: "Bouquet lets you choose a monthly spending package and fill it with products from partner brands, including groceries and household supplies. You can change what’s in the package from month to month or skip a month from your account.",
    sources: [{ label: "Bouquet Africa FAQ", url: "https://www.bouquet.africa/app" }],
    screenshot: {
      path: "/gmax/bouquet.webp",
      width: 960,
      height: 680,
      alt: "Bouquet’s storefront shows monthly shopping bundles and their prices.",
      source: { label: "Screenshot of Bouquet’s storefront", url: "https://www.bouquet.africa/app" },
    },
    links: [
      { kind: "video", label: "Bouquet product walkthrough", url: "https://www.youtube.com/watch?v=VgbDBcKTjNE" },
      { kind: "screenshots", label: "See the iPhone app and screenshots", url: "https://apps.apple.com/gh/app/bouquet-africa/id6754708565" },
    ],
  },
  glearn: {
    summary: "GLearn lets junior and senior high school students practise for the BECE and WASSCE with past questions and worked explanations. For a written question, you can submit an answer and get feedback on what you missed. You can try practice questions before creating an account.",
    sources: [{ label: "GLearn", url: "https://glearn.now/" }],
    screenshot: {
      path: "/gmax/glearn.webp",
      width: 960,
      height: 680,
      alt: "GLearn’s BECE practice demo lets students choose between coaches Kevin and Anna.",
      source: { label: "Screenshot of GLearn’s practice demo", url: "https://glearn.now/try/jhs?theme=interface" },
    },
    links: [{ kind: "try", label: "Try BECE practice", url: "https://glearn.now/try/jhs?theme=interface" }],
  },
  "akuafo-journal": {
    summary: "Keep farm records by field or animal and see how income and costs add up in cedis. A farmer could log a sale in the field while offline, then export the records as a CSV or save a backup to share over WhatsApp or email.",
    sources: [{ label: "Akuafo Journal", url: "https://akuafo.merimeistudio.com/" }],
    screenshot: {
      path: "/gmax/akuafo-journal.webp",
      width: 960,
      height: 680,
      alt: "Akuafo Journal’s welcome screen opens over a farm dashboard with income, expenses and balance in cedis.",
      source: { label: "Screenshot of Akuafo Journal’s web app", url: "https://akuafo.merimeistudio.com/" },
    },
    links: [],
  },
  codedlife: {
    summary: "CodedLife builds a 3D version of Accra from real map data that you can explore in a browser. You can roam the city by taxi, bike or helicopter, or switch to a single-player battle royale set around Accra landmarks.",
    sources: [{ label: "CodedLife", url: "https://codedlife.app/" }],
    screenshot: {
      path: "/gmax/codedlife.webp",
      width: 960,
      height: 680,
      alt: "CodedLife’s start screen lists ways to roam Accra, enter a battle royale, and meet other players.",
      source: { label: "Screenshot of CodedLife’s start screen", url: "https://codedlife.app/" },
    },
    links: [],
  },
  muntua: {
    summary: "Muntua gives a seller a payment link for an item that they can share on WhatsApp. Buyers approve payment on mobile money, and the seller can see that it was paid. Service businesses can use a booking link to collect deposits, and suppliers can invoice customers.",
    sources: [
      {
        "label": "Muntua",
        "url": "https://muntua.com/"
      }
    ],
    screenshot: {
      "path": "/gmax/muntua.webp",
      "width": 960,
      "height": 680,
      "alt": "Muntua’s homepage introduces item links, bookings and invoices.",
      "source": {
        "label": "Screenshot from Muntua",
        "url": "https://muntua.com/"
      }
    },
    links: [
      {
        "kind": "video",
        "label": "See a mobile money checkout",
        "url": "https://muntua.com/chat-checkout-flow.mp4"
      }
    ],
  },
  drivedesk: {
    summary: "DriveDesk’s public concept demo shows how a dealership could track stock, WhatsApp inquiries and leads from one dashboard. In the fictional customer view, try the WhatsApp inquiry button and see how the inquiry appears in the dealer dashboard.",
    sources: [
      {
        "label": "DriveDesk",
        "url": "https://autos.merimeistudio.com/"
      }
    ],
    screenshot: {
      "path": "/gmax/drivedesk.webp",
      "width": 960,
      "height": 680,
      "alt": "DriveDesk’s fictional dealership dashboard shows stock and recent inquiries.",
      "source": {
        "label": "Screenshot from DriveDesk",
        "url": "https://autos.merimeistudio.com/"
      }
    },
    links: [],
  },
  pridex: {
    summary: "Pridex combines checkout with inventory and staff permissions. A shop can scan a barcode, record a mobile money or cash sale, and have its stock count update. The register also keeps an audit trail for changes such as refunds and pricing.",
    sources: [
      {
        "label": "Pridex",
        "url": "https://pridex.lionheartech.com/"
      }
    ],
    screenshot: {
      "path": "/gmax/pridex.webp",
      "width": 960,
      "height": 680,
      "alt": "Pridex’s homepage introduces checkout, inventory and staff tools.",
      "source": {
        "label": "Screenshot from Pridex",
        "url": "https://pridex.lionheartech.com/"
      }
    },
    links: [],
  },
  smas: {
    summary: "SMAS gives schools tools for recording biometric attendance and managing electronic exeat requests. Its Android app lists attendance, exeat tracking and notifications, and the product also offers reporting for school staff.",
    sources: [
      {
        "label": "SMAS",
        "url": "https://smasgh.com/#download-apps"
      }
    ],
    screenshot: {
      "path": "/gmax/smas.webp",
      "width": 960,
      "height": 680,
      "alt": "The SMAS website lists mobile downloads for its school management tools.",
      "source": {
        "label": "Screenshot from SMAS",
        "url": "https://smasgh.com/#download-apps"
      }
    },
    links: [
      {
        "kind": "try",
        "label": "Find SMAS eExeat on the App Store",
        "url": "https://apps.apple.com/gh/app/smas-eexeat/id6757530822"
      }
    ],
  },
  nakroteck: {
    summary: "Nakroteck combines domain registration and hosting with a site builder. A business can search for a domain, build a site, and choose hosting or business email from the same provider. The website says customers can pay in Ghana cedis at checkout.",
    sources: [
      {
        "label": "Nakroteck",
        "url": "https://www.nakroteck.net/"
      }
    ],
    screenshot: {
      "path": "/gmax/nakroteck.webp",
      "width": 960,
      "height": 680,
      "alt": "Nakroteck’s homepage introduces its Ghana hosting and website services.",
      "source": {
        "label": "Screenshot from Nakroteck",
        "url": "https://www.nakroteck.net/"
      }
    },
    links: [],
  },
  sikabooks: {
    summary: "SikaBooks brings checkout, stock, invoices and accounts into one workspace. Its public demo lets you switch between a sample company’s sales, inventory, payroll and reports to see how a shop could track a sale and its low-stock items.",
    sources: [
      {
        "label": "SikaBooks",
        "url": "https://sikabooks.net/"
      }
    ],
    screenshot: {
      "path": "/gmax/sikabooks.webp",
      "width": 960,
      "height": 680,
      "alt": "The SikaBooks website introduces its accounting and business tools.",
      "source": {
        "label": "Screenshot from SikaBooks",
        "url": "https://sikabooks.net/"
      }
    },
    links: [],
  },
  konk: {
    summary: "KONK! brings Ghanaian bottle-cap football to a digital tabletop. Drag back a cap, aim and release to strike the ball or play a rebound. You can take on a solo challenge, play a rival on the same device, or try the browser game’s four-player knockout.",
    sources: [
      { label: "KONK!", url: "https://konk.world/" },
      { label: "KONK! on the App Store", url: "https://apps.apple.com/gh/app/konk/id6817305581" },
    ],
    screenshot: {
      path: "/gmax/konk.webp",
      width: 960,
      height: 680,
      alt: "The KONK! homepage introduces its bottle-cap football game and showcases what’s new.",
      source: { label: "Screenshot from KONK!", url: "https://konk.world/" },
    },
    links: [
      { kind: "video", label: "What’s new in KONK!", url: "https://konk.world/promo/whats-new/konk-whats-new-showcase-720p.mp4" },
      { kind: "try", label: "Find KONK! on the App Store", url: "https://apps.apple.com/gh/app/konk/id6817305581" },
    ],
  },
  "small-poles": {
    summary: "Small Poles Showdown has a public football demo you can try in about a minute. Start the challenge from the intro or skip the story to go straight to the game. The demo opens without signing in.",
    sources: [{ label: "Small Poles Showdown", url: "https://app.smallpoles.online/try-me" }],
    screenshot: {
      path: "/gmax/small-poles.webp",
      width: 960,
      height: 680,
      alt: "Small Poles Showdown’s demo opens with a challenge to score your first goal.",
      source: { label: "Screenshot from Small Poles Showdown", url: "https://app.smallpoles.online/try-me" },
    },
    links: [{ kind: "try", label: "Try Small Poles Showdown", url: "https://app.smallpoles.online/try-me" }],
  },
  "prenota": {
    "summary": "Prenota lets people search for nearby businesses and browse by category, including barbers, nail salons, gyms and clinics. Someone looking for a salon can open a listing from the directory to book online.",
    "sources": [
      {
        "label": "Prenota",
        "url": "https://prenota.lionheartech.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/prenota.webp",
      "width": 960,
      "height": 651,
      "alt": "Prenota’s booking homepage shows its search box and service categories.",
      "source": {
        "label": "Screenshot from Prenota",
        "url": "https://prenota.lionheartech.com/"
      }
    },
    "links": []
  },
  "trustur": {
    "summary": "Trustur offers several ways to work through a topic. A learner can start with a tutorial, use a quiz to check their understanding, and make flashcards to review later. There are also tools for drafting documents and slides.",
    "sources": [
      {
        "label": "Trustur",
        "url": "https://trustur.ai/"
      }
    ],
    "screenshot": {
      "path": "/gmax/trustur.webp",
      "width": 960,
      "height": 651,
      "alt": "Trustur’s workspace shows shortcuts for tutorials, research, quizzes and flashcards.",
      "source": {
        "label": "Screenshot from Trustur",
        "url": "https://trustur.ai/"
      }
    },
    "links": []
  },
  "quovenda": {
    "summary": "Quovenda connects sales, purchasing, inventory and accounts across branches. For example, ringing up an item at the till updates the stock count and the books together. Its homepage shows a sample dashboard with orders, receivables and low-stock items.",
    "sources": [
      {
        "label": "Quovenda",
        "url": "https://quovenda.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/quovenda.webp",
      "width": 960,
      "height": 651,
      "alt": "Quovenda’s homepage shows a sample sales and inventory dashboard.",
      "source": {
        "label": "Screenshot from Quovenda",
        "url": "https://quovenda.com/"
      }
    },
    "links": []
  },
  "payperlez-biz": {
    "summary": "Payperlez Biz gives developers APIs for payments, SMS, USSD and geolocation. A developer could build a checkout that takes mobile money and add SMS to an existing customer workflow. The platform also lists support for cards and USDT.",
    "sources": [
      {
        "label": "Payperlez Biz",
        "url": "https://biz.payperlez.org/"
      }
    ],
    "screenshot": {
      "path": "/gmax/payperlez-biz.webp",
      "width": 960,
      "height": 651,
      "alt": "Payperlez Biz’s homepage introduces its developer APIs.",
      "source": {
        "label": "Screenshot from Payperlez Biz",
        "url": "https://biz.payperlez.org/"
      }
    },
    "links": []
  },
  "e-walepay": {
    "summary": "EwalePay offers a way to buy airtime, data or BECE and WASSCE results vouchers, and pay bills such as ECG and Ghana Water. The homepage offers guest access and lists a USSD option for people using a basic phone.",
    "sources": [
      {
        "label": "EwalePay",
        "url": "https://www.ewalepay.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/e-walepay.webp",
      "width": 960,
      "height": 651,
      "alt": "EwalePay’s homepage shows shortcuts for airtime, bills and result vouchers.",
      "source": {
        "label": "Screenshot from EwalePay",
        "url": "https://www.ewalepay.com/"
      }
    },
    "links": []
  },
  "gyima": {
    "summary": "GYIMA is building a directory of local service professionals in Greater Accra. Search for a service such as plumbing or electrical work by area, then look at the provider’s profile before contacting them. Reviews and work photos marked as verified are linked to a job the customer confirmed.",
    "sources": [
      {
        "label": "GYIMA",
        "url": "https://gyima.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/gyima.webp",
      "width": 960,
      "height": 651,
      "alt": "GYIMA’s homepage shows a local services search and explains its verified work records.",
      "source": {
        "label": "Screenshot from GYIMA",
        "url": "https://gyima.com/"
      }
    },
    "links": []
  },
  "make-we-build": {
    "summary": "Make We Build is a place to share an idea, find people who could help build it, or browse paid opportunities from partners. You can explore ideas across Ghana’s 16 regions, including starter projects on agricultural waste and tools for small businesses.",
    "sources": [
      {
        "label": "Make We Build",
        "url": "https://makewebuild.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/make-we-build.webp",
      "width": 960,
      "height": 651,
      "alt": "Make We Build’s homepage shows entry points for ideas and opportunities.",
      "source": {
        "label": "Screenshot from Make We Build",
        "url": "https://makewebuild.com/"
      }
    },
    "links": []
  },
  "adeton": {
    "summary": "Adeton gives merchants a storefront to share with customers who usually shop through social media. Buyers can visit the shop and place an order while the merchant is away from their messages. The merchant can then pack paid orders when they get back.",
    "sources": [
      {
        "label": "Adeton",
        "url": "https://adeton.io/"
      }
    ],
    "screenshot": {
      "path": "/gmax/adeton.webp",
      "width": 960,
      "height": 651,
      "alt": "Adeton’s homepage introduces its storefront for social sellers.",
      "source": {
        "label": "Screenshot from Adeton",
        "url": "https://adeton.io/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "A merchant explains how she uses Adeton",
        "url": "https://adeton.io/lisa.mp4"
      }
    ]
  },
  "africangpt": {
    "summary": "AfricanGPT is an assistant for tasks such as drafting, learning and translation in African languages. Someone preparing a message could ask for a version in Twi or Ewe. The product also lists support for languages including Yoruba, Swahili and Hausa.",
    "sources": [
      {
        "label": "AfricanGPT",
        "url": "https://africangpt.org/"
      }
    ],
    "screenshot": {
      "path": "/gmax/africangpt.webp",
      "width": 960,
      "height": 651,
      "alt": "AfricanGPT’s homepage introduces its multilingual assistant.",
      "source": {
        "label": "Screenshot from AfricanGPT",
        "url": "https://africangpt.org/"
      }
    },
    "links": []
  },
  "afriklang": {
    "summary": "AfrikLang supplies consented, commercially licensed speech datasets for teams training or evaluating voice models. Its catalog includes languages such as Luganda, Ewe, Hausa and Kinyarwanda, with speaker verification described on the site.",
    "sources": [
      {
        "label": "AfrikLang",
        "url": "https://afriklang.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/afriklang.webp",
      "width": 960,
      "height": 651,
      "alt": "AfrikLang’s homepage introduces its catalog of African speech datasets.",
      "source": {
        "label": "Screenshot from AfrikLang",
        "url": "https://afriklang.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "AfrikLang introduction",
        "url": "https://afriklang.com/videos/afriklang-promo-en.mp4"
      }
    ]
  },
  "asori": {
    "summary": "Asori offers a congregation app and an admin console for running a church. An administrator can record attendance, follow up with members, plan services and send bulk SMS. Access can be scoped to a person’s role, and attendance can be taken offline.",
    "sources": [
      {
        "label": "Asori",
        "url": "https://www.somameapp.com/products/asori"
      }
    ],
    "screenshot": {
      "path": "/gmax/asori.webp",
      "width": 960,
      "height": 651,
      "alt": "SomaMe’s Asori page shows the church administration tools next to a mobile preview.",
      "source": {
        "label": "Screenshot from Asori",
        "url": "https://www.somameapp.com/products/asori"
      }
    },
    "links": []
  },
  "bisa-app": {
    "summary": "Bisa offers a way for patients to contact doctors remotely. The site lists services such as primary care, mental health and pediatrics, and provides links to download the mobile app.",
    "sources": [
      {
        "label": "Bisa",
        "url": "https://bisaapp.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/bisa-app.webp",
      "width": 960,
      "height": 651,
      "alt": "Bisa’s public homepage introduces its remote healthcare platform.",
      "source": {
        "label": "Screenshot from Bisa",
        "url": "https://bisaapp.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Bisa mobile app introduction",
        "url": "https://bisaapp.com/storage/2022/02/Bisa-Mobile.mp4"
      }
    ]
  },
  "cediwise": {
    "summary": "CediWise offers a Ghana salary calculator and tools for budgeting in cedis. Someone checking their take-home pay can enter their salary on the web and see estimated PAYE and SSNIT deductions. The site also lists tools for tracking VAT for a small business.",
    "sources": [
      {
        "label": "CediWise",
        "url": "https://www.cediwise.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/cediwise.webp",
      "width": 960,
      "height": 651,
      "alt": "CediWise’s homepage shows its take-home pay tools and phone previews.",
      "source": {
        "label": "Screenshot from CediWise",
        "url": "https://www.cediwise.app/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "CediWise product introduction",
        "url": "https://pub-0030805600554d28859cadc396512e82.r2.dev/cediwise-intro/cediwise-intro.mp4"
      }
    ]
  },
  "dropacookie": {
    "summary": "DropACookie combines a vertical video feed with direct fan support. Viewers can gift a Cookie on a video. The platform describes mobile money and bank transfer as payout options for creators.",
    "sources": [
      {
        "label": "DropACookie",
        "url": "https://www.dropacookie.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/dropacookie.webp",
      "width": 960,
      "height": 651,
      "alt": "DropACookie’s homepage previews its vertical video and gifting interface.",
      "source": {
        "label": "Screenshot from DropACookie",
        "url": "https://www.dropacookie.app/"
      }
    },
    "links": []
  },
  "events-in-ghana": {
    "summary": "Events in Ghana helps organisers create an event listing and manage registration. Attendees can browse events from the same site, while organisers can use the platform to handle sign-ups.",
    "sources": [
      {
        "label": "Events in Ghana",
        "url": "https://eventsinghana.net/"
      }
    ],
    "screenshot": {
      "path": "/gmax/events-in-ghana.webp",
      "width": 960,
      "height": 651,
      "alt": "Events in Ghana’s homepage shows options to create or explore events.",
      "source": {
        "label": "Screenshot from Events in Ghana",
        "url": "https://eventsinghana.net/"
      }
    },
    "links": []
  },
  "edumawu": {
    "summary": "EduMawu offers separate tools for school records, admissions and online learning. A school can start with student records and use the admissions product to manage incoming applicants. The school information system is designed to keep records from admission through graduation.",
    "sources": [
      {
        "label": "EduMawu",
        "url": "https://edumawu.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/edumawu.webp",
      "width": 960,
      "height": 651,
      "alt": "EduMawu’s homepage introduces its school administration products.",
      "source": {
        "label": "Screenshot from EduMawu",
        "url": "https://edumawu.com/"
      }
    },
    "links": []
  },
  "farmsmart": {
    "summary": "FarmSmart has tools for Ghanaian farmers to check local weather, plan planting and keep track of farm activity. A farmer can use the crop calendar or look up irrigation guidance. The site also offers a photo-based crop advisor.",
    "sources": [
      {
        "label": "FarmSmart",
        "url": "https://digitransactai.com/farmsmart"
      }
    ],
    "screenshot": {
      "path": "/gmax/farmsmart.webp",
      "width": 960,
      "height": 651,
      "alt": "FarmSmart’s homepage introduces crop advice, weather and planting tools.",
      "source": {
        "label": "Screenshot from FarmSmart",
        "url": "https://digitransactai.com/farmsmart"
      }
    },
    "links": []
  },
  "gaderin": {
    "summary": "Gaderin lets people browse and book activities in Accra and beyond. Search by interests such as food, art or outdoor activities, then check the venue, time and price before booking an experience.",
    "sources": [
      {
        "label": "Gaderin",
        "url": "https://thegaderin.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/gaderin.webp",
      "width": 960,
      "height": 651,
      "alt": "Gaderin’s homepage shows search and categories for local experiences.",
      "source": {
        "label": "Screenshot from Gaderin",
        "url": "https://thegaderin.com/"
      }
    },
    "links": []
  },
  "jobhub-ghana": {
    "summary": "JobHub Ghana brings listings, saved jobs and alerts into a mobile app. A job seeker can save a posting to revisit, set up alerts for new listings and use the CV builder from the same app.",
    "sources": [
      {
        "label": "JobHub Ghana",
        "url": "https://jobhubgh.com/app"
      }
    ],
    "screenshot": {
      "path": "/gmax/jobhub-ghana.webp",
      "width": 960,
      "height": 651,
      "alt": "JobHub Ghana’s download page shows its mobile app options.",
      "source": {
        "label": "Screenshot from JobHub Ghana",
        "url": "https://jobhubgh.com/app"
      }
    },
    "links": []
  },
  "kioskmate": {
    "summary": "KioskMate gives remote teams a virtual office with rooms and live presence. Someone can see whether colleagues are around, walk into a room and start a conversation. The site also offers a public demo.",
    "sources": [
      {
        "label": "KioskMate",
        "url": "https://kioskmate.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/kioskmate.webp",
      "width": 960,
      "height": 651,
      "alt": "KioskMate’s homepage introduces the virtual office and links to a live demo.",
      "source": {
        "label": "Screenshot from KioskMate",
        "url": "https://kioskmate.app/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "KioskMate office floor plan demo",
        "url": "https://abacusai-apps-b00c9972b933bca132c975f3-us-west-2.s3.us-west-2.amazonaws.com/77430/public/videos/kioskmate-digital-floor-plan-v2.mp4"
      }
    ]
  },
  "myexampal": {
    "summary": "myExamPal lets students browse past questions by subject and year and sit sample exams. A student preparing for WASSCE can use a sample exam to check readiness and then spend more time on the topics that need practice.",
    "sources": [
      {
        "label": "myExamPal",
        "url": "https://www.myexampal.com/gh"
      }
    ],
    "screenshot": {
      "path": "/gmax/myexampal.webp",
      "width": 960,
      "height": 651,
      "alt": "myExamPal’s homepage introduces its exam practice platform.",
      "source": {
        "label": "Screenshot from myExamPal",
        "url": "https://www.myexampal.com/gh"
      }
    },
    "links": []
  },
  "papermap": {
    "summary": "Papermap brings data from different business tools together so teams can answer questions without rebuilding spreadsheets each time. For example, a team can compare customer segments by profitability. Its website also shows how to build automations that act on connected data.",
    "sources": [
      {
        "label": "Papermap",
        "url": "https://papermap.ai/"
      }
    ],
    "screenshot": {
      "path": "/gmax/papermap.webp",
      "width": 960,
      "height": 651,
      "alt": "Papermap’s homepage gives an example of an analytics question.",
      "source": {
        "label": "Screenshot from Papermap",
        "url": "https://papermap.ai/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Papermap workflow automation demo",
        "url": "https://papermap.ai/video/automations-workflow.mp4"
      }
    ]
  },
  "prepmaster": {
    "summary": "PrepMaster combines practice questions with short revision cards. A student can pick a WASSCE subject and work through questions, then review a difficult topic using a worked example and common mistakes. The public page shows subject choices and lesson cards.",
    "sources": [
      {
        "label": "PrepMaster",
        "url": "https://prepmaster.com.gh/gh"
      }
    ],
    "screenshot": {
      "path": "/gmax/prepmaster.webp",
      "width": 960,
      "height": 651,
      "alt": "PrepMaster’s practice page shows WASSCE subjects and revision cards.",
      "source": {
        "label": "Screenshot from PrepMaster",
        "url": "https://prepmaster.com.gh/gh"
      }
    },
    "links": []
  },
  "accra-crazy-trotro": {
    "summary": "Drive a trotro around Accra, stop to pick up passengers and get them to their stops before their patience runs out. The browser game offers a short daily route and includes obstacles such as checkpoints and okadas.",
    "sources": [
      {
        "label": "Accra Crazy Trotro",
        "url": "https://crazytrotro.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/accra-crazy-trotro.webp",
      "width": 960,
      "height": 651,
      "alt": "The Accra Crazy Trotro homepage shows the browser game’s start options.",
      "source": {
        "label": "Screenshot from Accra Crazy Trotro",
        "url": "https://crazytrotro.com/"
      }
    },
    "links": []
  },
  "arnson-innovate": {
    "summary": "Arnson Innovate works with organisations on software, technology consulting and hands-on STEM learning. One offering equips STEM centres with tools students can use to build and learn. Its software work is listed separately for organisations that need custom systems.",
    "sources": [
      {
        "label": "Arnson Innovate",
        "url": "https://arnsoninnovate.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/arnson-innovate.webp",
      "width": 960,
      "height": 651,
      "alt": "Arnson Innovate’s homepage presents its technology and education services.",
      "source": {
        "label": "Screenshot from Arnson Innovate",
        "url": "https://arnsoninnovate.com/"
      }
    },
    "links": []
  },
  "build-it": {
    "summary": "Build It runs instructor-supported cohorts that end with a portfolio piece. The site describes online programmes and private cohorts for teams, and gives an example of an engineering cohort that covered 3D modelling and printing.",
    "sources": [
      {
        "label": "Build It",
        "url": "https://builditlabs.io/"
      }
    ],
    "screenshot": {
      "path": "/gmax/build-it.webp",
      "width": 960,
      "height": 651,
      "alt": "Build It’s homepage introduces its practical learning cohorts.",
      "source": {
        "label": "Screenshot from Build It",
        "url": "https://builditlabs.io/"
      }
    },
    "links": []
  },
  "craft-education": {
    "summary": "Craft Education offers support for parents and teachers of children with learning or behavioural delays. Its platform combines an initial assessment with guidance through channels such as WhatsApp, video and phone calls.",
    "sources": [
      {
        "label": "Craft Education",
        "url": "https://www.crafteducation.io/"
      }
    ],
    "screenshot": {
      "path": "/gmax/craft-education.webp",
      "width": 960,
      "height": 651,
      "alt": "Craft Education’s homepage introduces its support for families and educators.",
      "source": {
        "label": "Screenshot from Craft Education",
        "url": "https://www.crafteducation.io/"
      }
    },
    "links": []
  },
  "adwumatech-ai": {
    "summary": "AdwumaTech designs and deploys AI systems for organisations including governments and enterprises. The company describes work on digital public infrastructure such as identity and citizen services, as well as enterprise AI consulting and software.",
    "sources": [
      {
        "label": "AdwumaTech AI",
        "url": "https://adwumatech.ai/"
      }
    ],
    "screenshot": {
      "path": "/gmax/adwumatech-ai.webp",
      "width": 960,
      "height": 651,
      "alt": "AdwumaTech’s homepage introduces its AI services for governments and enterprises.",
      "source": {
        "label": "Screenshot from AdwumaTech AI",
        "url": "https://adwumatech.ai/"
      }
    },
    "links": []
  },
  "kofa": {
    "summary": "Kofa operates a swap network for rechargeable batteries. A rider using a compatible electric motorcycle can exchange a depleted battery at a swap point. Kofa also describes using the same network to power equipment and appliances.",
    "sources": [
      {
        "label": "Kofa",
        "url": "https://www.kofa.co/"
      }
    ],
    "screenshot": {
      "path": "/gmax/kofa.webp",
      "width": 960,
      "height": 651,
      "alt": "Kofa’s homepage introduces its battery network and applications.",
      "source": {
        "label": "Screenshot from Kofa",
        "url": "https://www.kofa.co/"
      }
    },
    "links": []
  },
  "affinity-africa": {
    "summary": "Affinity offers personal and business banking through its app. A personal customer can open an account on their phone for saving and payments. Businesses can send invoices and track when customers pay.",
    "sources": [
      {
        "label": "Affinity Africa",
        "url": "https://www.affinityafrica.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/affinity-africa.webp",
      "width": 960,
      "height": 651,
      "alt": "Affinity’s homepage introduces its personal and business banking services.",
      "source": {
        "label": "Screenshot from Affinity Africa",
        "url": "https://www.affinityafrica.com/"
      }
    },
    "links": []
  },
  "agrocenta": {
    "summary": "AgroCenta builds digital financial services for people in rural agricultural communities. Its Velociti platform is designed to give smallholder farmers and other people in the supply chain a digital identity that can support access to services.",
    "sources": [
      {
        "label": "AgroCenta",
        "url": "https://agrocenta.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/agrocenta.webp",
      "width": 960,
      "height": 651,
      "alt": "AgroCenta’s homepage introduces its rural finance platform.",
      "source": {
        "label": "Screenshot from AgroCenta",
        "url": "https://agrocenta.com/"
      }
    },
    "links": []
  },
  "akofena": {
    "summary": "Akofena is a browser fighting game featuring figures such as Yaa Asantewaa and Kwaku Ananse. Each fighter has a weapon, home stage and special move. The game supports online one-on-one matches and local two-player games on one screen.",
    "sources": [
      {
        "label": "Akofena",
        "url": "https://akofena.reluspatial.com/welcome/"
      }
    ],
    "screenshot": {
      "path": "/gmax/akofena.webp",
      "width": 960,
      "height": 651,
      "alt": "Akofena’s homepage introduces its fighters and ways to play.",
      "source": {
        "label": "Screenshot from Akofena",
        "url": "https://akofena.reluspatial.com/welcome/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Akofena launch trailer",
        "url": "https://akofena.reluspatial.com/welcome/media/trailer-16x9.mp4"
      }
    ]
  },
  "asoriba": {
    "summary": "Asoriba combines a web dashboard for church administrators with a mobile app for members. Leaders can manage members, events and branches, then send notifications or share devotionals with their congregation.",
    "sources": [
      {
        "label": "Asoriba",
        "url": "https://www.asoriba.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/asoriba.webp",
      "width": 960,
      "height": 651,
      "alt": "Asoriba’s homepage separates the tools for church leaders and members.",
      "source": {
        "label": "Screenshot from Asoriba",
        "url": "https://www.asoriba.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Asoriba introduction",
        "url": "https://www.youtube.com/watch?v=FUoEOIYzMC8"
      }
    ]
  },
  "aya-data": {
    "summary": "Aya Data collects and labels information for teams building AI systems. Its site describes work with first-person video and 3D point clouds, including gathering data in the field and annotating it to a client’s requirements.",
    "sources": [
      {
        "label": "Aya Data",
        "url": "https://www.ayadata.ai/"
      }
    ],
    "screenshot": {
      "path": "/gmax/aya-data.webp",
      "width": 960,
      "height": 651,
      "alt": "Aya Data’s homepage introduces its data collection and annotation services.",
      "source": {
        "label": "Screenshot from Aya Data",
        "url": "https://www.ayadata.ai/"
      }
    },
    "links": []
  },
  "boafuo": {
    "summary": "Boafuo helps tailors organise orders through WhatsApp. A tailor can keep a customer’s measurements with an order and use fitting and pickup reminders to manage it from the first measurement to delivery.",
    "sources": [
      {
        "label": "Boafuo",
        "url": "https://www.boafuo.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/boafuo.webp",
      "width": 960,
      "height": 651,
      "alt": "Boafuo’s homepage introduces its WhatsApp tools for tailors.",
      "source": {
        "label": "Screenshot from Boafuo",
        "url": "https://www.boafuo.com/"
      }
    },
    "links": []
  },
  "built": {
    "summary": "Built puts invoicing, expenses and payroll into a single business workspace. A small business can send an invoice, see whether it has been paid or is overdue, and track expenses alongside its reporting.",
    "sources": [
      {
        "label": "Built",
        "url": "https://built.africa/gh"
      }
    ],
    "screenshot": {
      "path": "/gmax/built.webp",
      "width": 960,
      "height": 651,
      "alt": "Built’s homepage introduces its accounting and operations tools.",
      "source": {
        "label": "Screenshot from Built",
        "url": "https://built.africa/gh"
      }
    },
    "links": []
  },
  "chalkboard-education": {
    "summary": "Chalkboard Education helps organisations create and distribute training that learners can access without a continuous internet connection. A trainer can build interactive content, enrol an audience and track progress after distributing the course.",
    "sources": [
      {
        "label": "Chalkboard Education",
        "url": "https://www.chalkboard.education/"
      }
    ],
    "screenshot": {
      "path": "/gmax/chalkboard-education.webp",
      "width": 960,
      "height": 651,
      "alt": "Chalkboard Education’s homepage introduces its training platform.",
      "source": {
        "label": "Screenshot from Chalkboard Education",
        "url": "https://www.chalkboard.education/"
      }
    },
    "links": []
  },
  "chop-first": {
    "summary": "Chop First is a browser racing game with mountain, Accra street and orbit circuits. In Time Attack, you can share a run with a friend and challenge them to race your ghost. An Arcade mode is also available.",
    "sources": [
      {
        "label": "Chop First",
        "url": "https://chop-first.vercel.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/chop-first.webp",
      "width": 960,
      "height": 651,
      "alt": "The Chop First site introduces its browser racing game.",
      "source": {
        "label": "Screenshot from Chop First",
        "url": "https://chop-first.vercel.app/"
      }
    },
    "links": []
  },
  "coliba": {
    "summary": "Coliba uses web and mobile tools and SMS to connect plastic waste with recycling services. Its site gives people a way to start a recycling request and describes how the digital system supports collection.",
    "sources": [
      {
        "label": "Coliba",
        "url": "https://www.coliba.com.gh/"
      }
    ],
    "screenshot": {
      "path": "/gmax/coliba.webp",
      "width": 960,
      "height": 651,
      "alt": "Coliba’s homepage introduces its plastic recycling service.",
      "source": {
        "label": "Screenshot from Coliba",
        "url": "https://www.coliba.com.gh/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Coliba Ghana documentary",
        "url": "https://www.youtube.com/watch?v=vEr3cjMFQAc"
      }
    ]
  },
  "complete-farmer": {
    "summary": "Complete Farmer connects growers, buyers and suppliers. A grower can look for inputs, assistance and buyers through CF Grower. Produce buyers and agricultural vendors have separate tools for sourcing and selling.",
    "sources": [
      {
        "label": "Complete Farmer",
        "url": "https://www.completefarmer.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/complete-farmer.webp",
      "width": 960,
      "height": 651,
      "alt": "Complete Farmer’s homepage shows paths for farmers, buyers and vendors.",
      "source": {
        "label": "Screenshot from Complete Farmer",
        "url": "https://www.completefarmer.com/"
      }
    },
    "links": []
  },
  "developers-in-vogue": {
    "summary": "Developers in Vogue supports African women entering and growing in tech. The site offers ways to join its community or recruit from it and describes alumni moving into technology roles at companies in Ghana and beyond.",
    "sources": [
      {
        "label": "Developers in Vogue",
        "url": "https://developersinvogue.org/"
      }
    ],
    "screenshot": {
      "path": "/gmax/developers-in-vogue.webp",
      "width": 960,
      "height": 651,
      "alt": "Developers in Vogue’s homepage introduces its community.",
      "source": {
        "label": "Screenshot from Developers in Vogue",
        "url": "https://developersinvogue.org/"
      }
    },
    "links": []
  },
  "drdogood": {
    "summary": "DrDoGood helps patients find and book appointments with clinicians. The website lists specialties such as primary care and pediatrics and offers options for video and in-person appointments.",
    "sources": [
      {
        "label": "DrDoGood",
        "url": "https://www.drdogood.health/"
      }
    ],
    "screenshot": {
      "path": "/gmax/drdogood.webp",
      "width": 960,
      "height": 651,
      "alt": "DrDoGood’s homepage shows options to find a clinician and book care.",
      "source": {
        "label": "Screenshot from DrDoGood",
        "url": "https://www.drdogood.health/"
      }
    },
    "links": []
  },
  "ecampus": {
    "summary": "eCampus offers online learning for students, teachers and businesses. A learner can browse topics such as JHS or SHS, healthcare and employability, or choose a bundle of related classes to work through.",
    "sources": [
      {
        "label": "eCampus",
        "url": "https://www.ecampus.camp/"
      }
    ],
    "screenshot": {
      "path": "/gmax/ecampus.webp",
      "width": 960,
      "height": 651,
      "alt": "eCampus’s homepage previews its learning platform and mobile downloads.",
      "source": {
        "label": "Screenshot from eCampus",
        "url": "https://www.ecampus.camp/"
      }
    },
    "links": []
  },
  "eduspots": {
    "summary": "EduSpots works with local teams that run education spaces called Spots. Learners can participate through local clubs, and the network also uses an app and WhatsApp learning hubs to support activities.",
    "sources": [
      {
        "label": "EduSpots",
        "url": "https://eduspots.org/"
      }
    ],
    "screenshot": {
      "path": "/gmax/eduspots.webp",
      "width": 960,
      "height": 651,
      "alt": "EduSpots’s homepage shows learners using computers at a community learning space.",
      "source": {
        "label": "Screenshot from EduSpots",
        "url": "https://eduspots.org/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "An EduSpots story",
        "url": "https://www.youtube.com/watch?v=kO-bI1Dq0u8"
      }
    ]
  },
  "esoko": {
    "summary": "Esoko offers tools for organisations working with communities that are hard to reach. A project team can collect field survey data, distribute content through messaging tools or use its platform to coordinate service delivery.",
    "sources": [
      {
        "label": "Esoko",
        "url": "https://www.esoko.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/esoko.webp",
      "width": 960,
      "height": 651,
      "alt": "Esoko’s homepage introduces its fieldwork and community services.",
      "source": {
        "label": "Screenshot from Esoko",
        "url": "https://www.esoko.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Stories from the field in northern Ghana",
        "url": "https://www.youtube.com/watch?v=NIzzcknUmRY"
      }
    ]
  },
  "expresspay": {
    "summary": "expressPay lets people send money and pay participating merchants. Businesses can use its API to accept card or mobile money payments, and the site also describes paying by scanning a QR code.",
    "sources": [
      {
        "label": "expressPay",
        "url": "https://expresspaygh.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/expresspay.webp",
      "width": 960,
      "height": 651,
      "alt": "expressPay’s homepage introduces its money transfer and merchant payment tools.",
      "source": {
        "label": "Screenshot from expressPay",
        "url": "https://expresspaygh.com/"
      }
    },
    "links": []
  },
  "flyte": {
    "summary": "Flyte lets learners build a program by snapping blocks together, then run it against a simulated drone. A first mission can introduce sequencing and flight controls in the browser. Later activities include training an image model and using its output in flight code.",
    "sources": [
      {
        "label": "Flyte",
        "url": "https://flyteblocks.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/flyte.webp",
      "width": 960,
      "height": 651,
      "alt": "Flyte’s homepage introduces its browser-based coding and drone activities.",
      "source": {
        "label": "Screenshot from Flyte",
        "url": "https://flyteblocks.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "See how Flyte’s coding blocks work",
        "url": "https://flyteblocks.com/landing%20page%20assets/drag-blocks-video.mp4"
      }
    ]
  },
  "free-ai-prompt-library": {
    "summary": "The Digi Prompt Library groups prompts by tasks such as writing, coding and research. It also offers a learning centre and an Agent Studio for designing, testing and exporting agents.",
    "sources": [
      {
        "label": "Digi Prompt Library",
        "url": "https://digipromptlibrary.netlify.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/free-ai-prompt-library.webp",
      "width": 960,
      "height": 651,
      "alt": "The Digi Prompt Library homepage shows its search and learning tools.",
      "source": {
        "label": "Screenshot from Digi Prompt Library",
        "url": "https://digipromptlibrary.netlify.app/"
      }
    },
    "links": []
  },
  "ghana-nice": {
    "summary": "Ghana Nice helps people explore places around Ghana, find events and book experiences. Start with any of the 16 regions to see places and local businesses, then put together a plan with friends.",
    "sources": [
      {
        "label": "Ghana Nice",
        "url": "https://www.ghananice.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/ghana-nice.webp",
      "width": 960,
      "height": 651,
      "alt": "Ghana Nice’s homepage highlights Cape Coast Castle and regional discovery.",
      "source": {
        "label": "Screenshot from Ghana Nice",
        "url": "https://www.ghananice.com/"
      }
    },
    "links": []
  },
  "ghana-olympiad-academy": {
    "summary": "Ghana Olympiad Academy helps learners in grades 2 through 12 develop problem-solving skills for competitions. Its programmes cover subjects such as mathematics, science and ICT, and the website lists upcoming programmes when registration is open.",
    "sources": [
      {
        "label": "Ghana Olympiad Academy",
        "url": "https://ghanaolympiadacademy.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/ghana-olympiad-academy.webp",
      "width": 960,
      "height": 651,
      "alt": "Ghana Olympiad Academy’s homepage introduces competition programmes for students.",
      "source": {
        "label": "Screenshot from Ghana Olympiad Academy",
        "url": "https://ghanaolympiadacademy.com/"
      }
    },
    "links": []
  },
  "hopin-academy": {
    "summary": "HOPin Academy is an entrepreneurship hub in Tamale. Its site outlines incubation programmes, space and digital literacy resources for people developing businesses, and shows some of the community activities the hub has run.",
    "sources": [
      {
        "label": "HOPin Academy",
        "url": "https://hopinacademy.org/"
      }
    ],
    "screenshot": {
      "path": "/gmax/hopin-academy.webp",
      "width": 960,
      "height": 651,
      "alt": "HOPin Academy’s homepage introduces its entrepreneurship hub in Tamale.",
      "source": {
        "label": "Screenshot from HOPin Academy",
        "url": "https://hopinacademy.org/"
      }
    },
    "links": []
  },
  "howyin": {
    "summary": "HOWYIN combines live streaming with shopping. A viewer can discover products in short videos or watch a seller present products live. The app also lets viewers send gifts to creators.",
    "sources": [
      {
        "label": "HOWYIN",
        "url": "https://howyin.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/howyin.webp",
      "width": 960,
      "height": 651,
      "alt": "HOWYIN’s homepage previews the mobile live shopping app.",
      "source": {
        "label": "Screenshot from HOWYIN",
        "url": "https://howyin.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "HOWYIN product preview",
        "url": "https://howyin.com/videos/howyin.mp4"
      }
    ]
  },
  "hubtel": {
    "summary": "Hubtel offers payment and business operations tools for Ghanaian merchants. Its business site focuses on seeing how money moves through an operation, alongside tools merchants can use to collect and manage payments.",
    "sources": [
      {
        "label": "Hubtel",
        "url": "https://hubtel.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/hubtel.webp",
      "width": 960,
      "height": 651,
      "alt": "Hubtel’s business homepage introduces its payment and operations tools.",
      "source": {
        "label": "Screenshot from Hubtel",
        "url": "https://hubtel.com/"
      }
    },
    "links": []
  },
  "farmerline": {
    "summary": "Farmerline connects growers with agricultural inputs, training and markets. Its work spans services farmers use on the ground and partnerships that help those services reach more communities.",
    "sources": [
      {
        "label": "Farmerline",
        "url": "https://farmerline.co/"
      }
    ],
    "screenshot": {
      "path": "/gmax/farmerline.webp",
      "width": 960,
      "height": 651,
      "alt": "Farmerline’s homepage introduces its work with farmers.",
      "source": {
        "label": "Screenshot from Farmerline",
        "url": "https://farmerline.co/"
      }
    },
    "links": []
  },
  "ghana-nlp": {
    "summary": "Ghana NLP works on language technology for Ghanaian languages. Its project directory is a starting point for finding work on translation, speech and language data, including ways to contribute to projects.",
    "sources": [
      {
        "label": "Ghana NLP",
        "url": "https://ghananlp.org/"
      }
    ],
    "screenshot": {
      "path": "/gmax/ghana-nlp.webp",
      "width": 960,
      "height": 651,
      "alt": "Ghana NLP’s homepage introduces its language technology projects.",
      "source": {
        "label": "Screenshot from Ghana NLP",
        "url": "https://ghananlp.org/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Computational mapping of Ghanaian languages",
        "url": "https://www.youtube.com/watch?v=JN4xminaGc0"
      }
    ]
  },
  "ipay": {
    "summary": "iPay offers tools for businesses to manage payments, stock and customer loyalty. The public site says registration for new accounts is temporarily suspended, and existing customers can still find the sign-in and support links there.",
    "sources": [
      {
        "label": "iPay",
        "url": "https://www.ipaygh.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/ipay.webp",
      "width": 960,
      "height": 651,
      "alt": "iPay’s homepage introduces its business tools and shows its signup notice.",
      "source": {
        "label": "Screenshot from iPay",
        "url": "https://www.ipaygh.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "See how iPay ticketing works",
        "url": "https://www.youtube.com/watch?v=eFbrlt_LFCc"
      }
    ]
  },
  "jetstream": {
    "summary": "Jetstream helps businesses and financial partners monitor physical goods as they move through trade operations. It combines software with people on the ground to give remote teams visibility into operations.",
    "sources": [
      {
        "label": "Jetstream",
        "url": "https://jetstreamafrica.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/jetstream.webp",
      "width": 960,
      "height": 651,
      "alt": "Jetstream’s homepage introduces ground operations monitoring.",
      "source": {
        "label": "Screenshot from Jetstream",
        "url": "https://jetstreamafrica.com/"
      }
    },
    "links": []
  },
  "khaya-ai": {
    "summary": "Khaya AI provides text translation, speech recognition and text-to-speech for African languages. You can try translation on the website, download the mobile app or check the developer API for integration options.",
    "sources": [
      {
        "label": "Khaya AI",
        "url": "https://www.khaya.ai/"
      }
    ],
    "screenshot": {
      "path": "/gmax/khaya-ai.webp",
      "width": 960,
      "height": 651,
      "alt": "Khaya AI’s homepage shows its translation and speech tools.",
      "source": {
        "label": "Screenshot from Khaya AI",
        "url": "https://www.khaya.ai/"
      }
    },
    "links": []
  },
  "kowri": {
    "summary": "Kowri groups payments, transfers and other financial tools in one mobile app. Its site describes sending funds to bank accounts and mobile wallets, and has a separate section for its business offering.",
    "sources": [
      {
        "label": "Kowri",
        "url": "https://www.kowri.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/kowri.webp",
      "width": 960,
      "height": 651,
      "alt": "Kowri’s homepage introduces its mobile payments app.",
      "source": {
        "label": "Screenshot from Kowri",
        "url": "https://www.kowri.app/"
      }
    },
    "links": []
  },
  "kudobuzz": {
    "summary": "Kudobuzz helps online shops request customer reviews through email or WhatsApp. A shop can also import reviews from services such as Etsy and Google and display them on product pages.",
    "sources": [
      {
        "label": "Kudobuzz",
        "url": "https://kudobuzz.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/kudobuzz.webp",
      "width": 960,
      "height": 651,
      "alt": "Kudobuzz’s homepage introduces its review collection and display tools.",
      "source": {
        "label": "Screenshot from Kudobuzz",
        "url": "https://kudobuzz.com/"
      }
    },
    "links": []
  },
  "leti-arts": {
    "summary": "Leti Arts is an Accra game studio working on African interactive stories. Its site highlights Sweave, a rhythm game selected for the Google Play Indie Games Fund Africa, and links to updates about the studio’s games.",
    "sources": [
      {
        "label": "Leti Arts",
        "url": "https://www.letiarts.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/leti-arts.webp",
      "width": 960,
      "height": 651,
      "alt": "Leti Arts’ homepage shows its team and highlights Sweave.",
      "source": {
        "label": "Screenshot from Leti Arts",
        "url": "https://www.letiarts.com/"
      }
    },
    "links": []
  },
  "meqasa": {
    "summary": "Meqasa lets people search for property to rent or buy in Ghana. Someone looking for a home can narrow results by region, type, budget and number of bedrooms, then open a listing to see the property details.",
    "sources": [
      {
        "label": "Meqasa",
        "url": "https://meqasa.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/meqasa.webp",
      "width": 960,
      "height": 651,
      "alt": "Meqasa’s homepage shows search filters for properties.",
      "source": {
        "label": "Screenshot from Meqasa",
        "url": "https://meqasa.com/"
      }
    },
    "links": []
  },
  "nalo-solutions": {
    "summary": "NALO offers messaging tools for businesses, including bulk SMS and email marketing. Its site also has a one-time SMS option for someone who needs to send an event message without setting up an account.",
    "sources": [
      {
        "label": "NALO Solutions",
        "url": "https://nalosolutions.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/nalo-solutions.webp",
      "width": 960,
      "height": 651,
      "alt": "NALO’s homepage shows its one-time bulk SMS offering.",
      "source": {
        "label": "Screenshot from NALO Solutions",
        "url": "https://nalosolutions.com/"
      }
    },
    "links": []
  },
  "oze": {
    "summary": "Oze gives small businesses tools for bookkeeping, invoices, inventory and reporting. For example, a shop can record sales and send receipts while keeping a separate view of what remains in stock.",
    "sources": [
      {
        "label": "Oze",
        "url": "https://getoze.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/oze.webp",
      "width": 960,
      "height": 651,
      "alt": "Oze’s homepage introduces tools for small businesses and lenders.",
      "source": {
        "label": "Screenshot from Oze",
        "url": "https://getoze.com/"
      }
    },
    "links": []
  },
  "quicksedis": {
    "summary": "QuickSedis shows live rates for buying or selling supported cryptocurrencies in Ghana and Nigeria. Its quote screen lets a visitor compare what a transaction would send and receive, and the site describes wallet checks and transaction status.",
    "sources": [
      {
        "label": "QuickSedis",
        "url": "https://quicksedis.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/quicksedis.webp",
      "width": 960,
      "height": 651,
      "alt": "QuickSedis’s homepage shows a sample quote and its trading options.",
      "source": {
        "label": "Screenshot from QuickSedis",
        "url": "https://quicksedis.com/"
      }
    },
    "links": []
  },
  "rancard": {
    "summary": "Rancard builds customer engagement tools for businesses serving African consumers. Its site describes combining customer intelligence and communications to help businesses understand customers and decide how to engage them.",
    "sources": [
      {
        "label": "Rancard",
        "url": "https://www.rancard.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/rancard.webp",
      "width": 960,
      "height": 651,
      "alt": "Rancard’s homepage introduces its customer engagement platform.",
      "source": {
        "label": "Screenshot from Rancard",
        "url": "https://www.rancard.com/"
      }
    },
    "links": []
  },
  "rivia-clinics": {
    "summary": "Rivia offers employee healthcare plans through a clinic network. Employers can choose a plan with an annual fee. The website describes in-person and virtual care options for members.",
    "sources": [
      {
        "label": "Rivia Clinics",
        "url": "https://riviaclinics.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/rivia-clinics.webp",
      "width": 960,
      "height": 651,
      "alt": "Rivia’s homepage introduces its employee healthcare plans.",
      "source": {
        "label": "Screenshot from Rivia Clinics",
        "url": "https://riviaclinics.com/"
      }
    },
    "links": []
  },
  "sanbra": {
    "summary": "Sanbra has separate apps for riders and drivers. Riders can request a trip, while drivers can use the driver app to accept trips on their own schedule. The website lists different ride options and download links.",
    "sources": [
      {
        "label": "Sanbra",
        "url": "https://sanbra.app/sanbra/"
      }
    ],
    "screenshot": {
      "path": "/gmax/sanbra.webp",
      "width": 960,
      "height": 651,
      "alt": "Sanbra’s homepage shows an example of the rider and driver interfaces.",
      "source": {
        "label": "Screenshot from Sanbra",
        "url": "https://sanbra.app/sanbra/"
      }
    },
    "links": []
  },
  "sankofa-job": {
    "summary": "Sankofa Job connects job seekers with employers and opportunities in Ghana. The site also has sections for gigs, skills and diaspora engagement, alongside its job listings.",
    "sources": [
      {
        "label": "Sankofa Job",
        "url": "https://sankofajob.com/explore"
      }
    ],
    "screenshot": {
      "path": "/gmax/sankofa-job.webp",
      "width": 960,
      "height": 651,
      "alt": "Sankofa Job’s homepage shows its job and skills navigation.",
      "source": {
        "label": "Screenshot from Sankofa Job",
        "url": "https://sankofajob.com/explore"
      }
    },
    "links": []
  },
  "seesail": {
    "summary": "Seesail is now part of Shopaza, an online store builder for listing products, taking payments and sharing one store link. Seesail’s site says existing merchants keep the same store, wallet and login.",
    "sources": [
      {
        "label": "Shopaza, formerly SeeSail",
        "url": "https://getseesail.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/seesail-shopaza.webp",
      "width": 960,
      "height": 920,
      "alt": "Shopaza’s homepage, marked formerly Seesail, invites sellers to build the next big global brand.",
      "source": {
        "label": "Screenshot of Shopaza’s homepage",
        "url": "https://getseesail.com/"
      }
    },
    "links": []
  },
  "seevcash": {
    "summary": "Seevcash offers accounts for receiving client payments across borders. The public site displays exchange rates and lets visitors compare the expected amounts before sending funds.",
    "sources": [
      {
        "label": "Seevcash",
        "url": "https://www.seevcash.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/seevcash.webp",
      "width": 960,
      "height": 651,
      "alt": "Seevcash’s homepage shows its cross-border rate comparison.",
      "source": {
        "label": "Screenshot from Seevcash",
        "url": "https://www.seevcash.com/"
      }
    },
    "links": []
  },
  "shaq-express": {
    "summary": "ShaQ Express handles parcel delivery in Ghana. A sender can book pickup through the app, and a recipient can look up delivery status with the tracking number. Businesses can request a quote or API access on the site.",
    "sources": [
      {
        "label": "ShaQ Express",
        "url": "https://www.shaqexpress.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/shaq-express.webp",
      "width": 960,
      "height": 651,
      "alt": "ShaQ Express’s homepage shows its delivery booking options.",
      "source": {
        "label": "Screenshot from ShaQ Express",
        "url": "https://www.shaqexpress.com/"
      }
    },
    "links": []
  },
  "shaxi": {
    "summary": "Shaxi combines a marketplace with ride booking. Visitors can search listings for property, jobs, services and goods by area. The mobile app also offers rides such as cars, okadas and kekes.",
    "sources": [
      {
        "label": "Shaxi",
        "url": "https://shaxigh.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/shaxi.webp",
      "width": 960,
      "height": 651,
      "alt": "Shaxi’s marketplace homepage shows listing categories and the ride app link.",
      "source": {
        "label": "Screenshot from Shaxi",
        "url": "https://shaxigh.com/"
      }
    },
    "links": []
  },
  "sikaflow": {
    "summary": "Sikaflow brings inventory, sales and payments into a mobile workspace for small businesses. A market trader can use the register to record a sale while keeping track of stock and business reports.",
    "sources": [
      {
        "label": "Sikaflow",
        "url": "https://sikaflow.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/sikaflow.webp",
      "width": 960,
      "height": 651,
      "alt": "Sikaflow’s homepage introduces its mobile tools for traders.",
      "source": {
        "label": "Screenshot from Sikaflow",
        "url": "https://sikaflow.com/"
      }
    },
    "links": []
  },
  "skuuni": {
    "summary": "Skuuni gives school staff a web workspace for administration, student records and reporting. Its site also lists features for engaging parents and teachers and offers a route to try a demo.",
    "sources": [
      {
        "label": "Skuuni",
        "url": "https://www.skuuni.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/skuuni.webp",
      "width": 960,
      "height": 651,
      "alt": "Skuuni’s homepage introduces its school management tools.",
      "source": {
        "label": "Screenshot from Skuuni",
        "url": "https://www.skuuni.com/"
      }
    },
    "links": []
  },
  "smartsapp": {
    "summary": "SmartSapp helps schools manage routines such as fees, pickup, reports and canteen operations. Its site has a separate parent area and a demo option for school staff.",
    "sources": [
      {
        "label": "SmartSapp",
        "url": "https://smartsapp.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/smartsapp.webp",
      "width": 960,
      "height": 651,
      "alt": "SmartSapp’s homepage introduces its school operations software.",
      "source": {
        "label": "Screenshot from SmartSapp",
        "url": "https://smartsapp.com/"
      }
    },
    "links": []
  },
  "four-corners": {
    "summary": "Four Corners is a browser game based on Ghanaian street football. Pick a local pitch and play three-a-side against the computer or take on friends online.",
    "sources": [
      {
        "label": "Four Corners",
        "url": "https://fourcornersgh.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/four-corners.webp",
      "width": 960,
      "height": 651,
      "alt": "The Four Corners game shows its title screen.",
      "source": {
        "label": "Screenshot from Four Corners",
        "url": "https://fourcornersgh.com/"
      }
    },
    "links": []
  },
  "payangel": {
    "summary": "PayAngel is a money transfer service for people sending funds to Africa. Its website has separate personal and business sections and lets customers explore transfer options before starting.",
    "sources": [
      {
        "label": "PayAngel",
        "url": "https://payangel.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/payangel.webp",
      "width": 960,
      "height": 651,
      "alt": "PayAngel’s homepage introduces its cross-border money transfer service.",
      "source": {
        "label": "Screenshot from PayAngel",
        "url": "https://payangel.com/"
      }
    },
    "links": []
  },
  "snoocode": {
    "summary": "SnooCODE turns a location into a short address code. Someone giving directions can share the code for a specific spot, including places without a conventional street address. The service describes offline use.",
    "sources": [
      {
        "label": "SnooCODE",
        "url": "https://snoocode.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/snoocode.webp",
      "width": 960,
      "height": 651,
      "alt": "SnooCODE’s homepage shows how its digital addressing service is presented.",
      "source": {
        "label": "Screenshot from SnooCODE",
        "url": "https://snoocode.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "SnooCODE 101",
        "url": "https://www.youtube.com/watch?v=CoNUbDEVI-0"
      }
    ]
  },
  "stase-intelligence": {
    "summary": "Stase develops computational tools for deep-tech startups. Its site showcases projects and demonstrations for visitors who want to see how those tools work.",
    "sources": [
      {
        "label": "Stase Intelligence",
        "url": "https://www.staseintel.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/stase-intelligence.webp",
      "width": 960,
      "height": 651,
      "alt": "Stase’s homepage previews its computational products.",
      "source": {
        "label": "Screenshot from Stase Intelligence",
        "url": "https://www.staseintel.com/"
      }
    },
    "links": []
  },
  "storekeepa": {
    "summary": "StoreKeepa brings stock, sales and invoicing together for owners running more than one business. A seller can record a transaction and use the same platform to keep an eye on inventory.",
    "sources": [
      {
        "label": "StoreKeepa",
        "url": "https://storekeepa.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/storekeepa.webp",
      "width": 960,
      "height": 651,
      "alt": "StoreKeepa’s homepage introduces its business and inventory tools.",
      "source": {
        "label": "Screenshot from StoreKeepa",
        "url": "https://storekeepa.app/"
      }
    },
    "links": []
  },
  "suacode": {
    "summary": "SuaCode teaches coding on a phone through projects, quizzes and assignments. Learners can work through English or French lessons as part of a cohort and get help from Kwame, its AI teaching assistant.",
    "sources": [
      {
        "label": "SuaCode",
        "url": "https://suacode.ai/"
      }
    ],
    "screenshot": {
      "path": "/gmax/suacode.webp",
      "width": 960,
      "height": 651,
      "alt": "SuaCode’s homepage shows its mobile coding lessons.",
      "source": {
        "label": "Screenshot from SuaCode",
        "url": "https://suacode.ai/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "SuaCode mobile app demo",
        "url": "https://suacode.ai/wp-content/uploads/2022/03/suacode_app_demo_noaudio.mp4"
      }
    ]
  },
  "swoove": {
    "summary": "Swoove offers logistics software for teams managing delivery operations. Its public site introduces the product suite and provides a way for a business to explore it or contact the team.",
    "sources": [
      {
        "label": "Swoove",
        "url": "https://www.swoove.delivery/"
      }
    ],
    "screenshot": {
      "path": "/gmax/swoove.webp",
      "width": 960,
      "height": 651,
      "alt": "Swoove’s homepage introduces its logistics tools.",
      "source": {
        "label": "Screenshot from Swoove",
        "url": "https://www.swoove.delivery/"
      }
    },
    "links": []
  },
  "syllabusgh": {
    "summary": "SyllabusGH puts Ghana’s school curriculum alongside study tools such as WAEC past questions, video lessons and an AI tutor. A student preparing for BECE or WASSCE can use the platform to move from lessons into exam practice.",
    "sources": [
      {
        "label": "SyllabusGH",
        "url": "https://syllabusgh.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/syllabusgh.webp",
      "width": 960,
      "height": 651,
      "alt": "SyllabusGH’s homepage previews its exam preparation app.",
      "source": {
        "label": "Screenshot from SyllabusGH",
        "url": "https://syllabusgh.com/"
      }
    },
    "links": []
  },
  "syntrastore": {
    "summary": "SyntraStore combines a point of sale with stock and sales management. Its website presents the tools for retail and restaurant operators and shows how the dashboards look across a phone and a computer.",
    "sources": [
      {
        "label": "SyntraStore",
        "url": "https://www.syntrastore.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/syntrastore.webp",
      "width": 960,
      "height": 651,
      "alt": "SyntraStore’s homepage shows its desktop and mobile business tools.",
      "source": {
        "label": "Screenshot from SyntraStore",
        "url": "https://www.syntrastore.app/"
      }
    },
    "links": []
  },
  "tendo": {
    "summary": "Tendo lets a reseller choose products from a catalogue, add a margin and share them with potential customers. The reseller can start with products listed on the platform instead of buying stock in advance.",
    "sources": [
      {
        "label": "Tendo",
        "url": "https://tendo.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/tendo.webp",
      "width": 960,
      "height": 651,
      "alt": "Tendo’s homepage introduces its reseller app and download options.",
      "source": {
        "label": "Screenshot from Tendo",
        "url": "https://tendo.app/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Tendo reseller introduction",
        "url": "https://www.youtube.com/watch?v=HY7u3CNW3w0"
      }
    ]
  },
  "the-mastermind-series": {
    "summary": "The Mastermind Series offers exam practice organised by subject and skill. A learner revising for BECE or WASSCE can answer questions, get feedback and revisit a skill that needs more work.",
    "sources": [
      {
        "label": "The Mastermind Series",
        "url": "https://themastermindseries.net/"
      }
    ],
    "screenshot": {
      "path": "/gmax/the-mastermind-series.webp",
      "width": 960,
      "height": 651,
      "alt": "The Mastermind Series homepage introduces its practice and feedback tools.",
      "source": {
        "label": "Screenshot from The Mastermind Series",
        "url": "https://themastermindseries.net/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "See The Mastermind Series in use",
        "url": "https://themastermindseries.net/mastermind-demo.mp4"
      }
    ]
  },
  "the-skill-club": {
    "summary": "The Skill Club connects people looking for work or training with opportunities and helps businesses find talent. Its public page gives job seekers a starting point to explore what the community offers.",
    "sources": [
      {
        "label": "The Skill Club",
        "url": "https://theskill.club/"
      }
    ],
    "screenshot": {
      "path": "/gmax/the-skill-club.webp",
      "width": 960,
      "height": 651,
      "alt": "The Skill Club’s homepage introduces its jobs and learning community.",
      "source": {
        "label": "Screenshot from The Skill Club",
        "url": "https://theskill.club/"
      }
    },
    "links": []
  },
  "tonaton": {
    "summary": "Tonaton is a classifieds marketplace for Ghana. People can browse categories, look for listings near them and post an ad for an item they want to sell.",
    "sources": [
      {
        "label": "Tonaton",
        "url": "https://tonaton.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/tonaton.webp",
      "width": 960,
      "height": 651,
      "alt": "Tonaton’s homepage shows its search and marketplace categories.",
      "source": {
        "label": "Screenshot from Tonaton",
        "url": "https://tonaton.com/"
      }
    },
    "links": []
  },
  "tralo": {
    "summary": "Tralo gives traders a workspace for sales, inventory, payments and documents. A trader can track stock and sales from the same system, while the platform also offers market information.",
    "sources": [
      {
        "label": "Tralo",
        "url": "https://tralo.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/tralo.webp",
      "width": 960,
      "height": 651,
      "alt": "Tralo’s homepage introduces its tools for African traders.",
      "source": {
        "label": "Screenshot from Tralo",
        "url": "https://tralo.app/"
      }
    },
    "links": []
  },
  "trotro-tractor": {
    "summary": "TROTRO Tractor connects Ghanaian farmers with tractor operators. A farmer can use the service to request tractor work without owning a machine, and the public site lists a USSD access option.",
    "sources": [
      {
        "label": "TROTRO Tractor",
        "url": "https://www.trotrotractor.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/trotro-tractor.webp",
      "width": 960,
      "height": 651,
      "alt": "The TROTRO Tractor homepage shows its tractor booking service.",
      "source": {
        "label": "Screenshot from TROTRO Tractor",
        "url": "https://www.trotrotractor.com/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "TROTRO Tractor service introduction",
        "url": "https://www.trotrotractor.com/images/tractor_video.mp4"
      }
    ]
  },
  "vdl-fulfilment": {
    "summary": "VDL offers storage, packaging and delivery for people selling online. A merchant can use the service to get orders packed and delivered to customers across Ghana.",
    "sources": [
      {
        "label": "VDL Fulfilment",
        "url": "https://vdlfulfilment.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/vdl-fulfilment.webp",
      "width": 960,
      "height": 651,
      "alt": "VDL’s homepage shows its storage, packaging and delivery offering.",
      "source": {
        "label": "Screenshot from VDL Fulfilment",
        "url": "https://vdlfulfilment.com/"
      }
    },
    "links": []
  },
  "wahu-mobility": {
    "summary": "Wahu offers electric bikes designed for everyday riders. Its site presents the bike as a working vehicle and describes an ownership plan for riders who want to pay over time.",
    "sources": [
      {
        "label": "Wahu Mobility",
        "url": "https://wahu.me/"
      }
    ],
    "screenshot": {
      "path": "/gmax/wahu-mobility.webp",
      "width": 960,
      "height": 651,
      "alt": "Wahu’s homepage introduces its electric bike.",
      "source": {
        "label": "Screenshot from Wahu Mobility",
        "url": "https://wahu.me/"
      }
    },
    "links": []
  },
  "wopecar": {
    "summary": "WopeCar is a car rental marketplace in Ghana. A renter can browse vehicles and search by location and dates before choosing a car to book.",
    "sources": [
      {
        "label": "WopeCar",
        "url": "https://wopecar.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/wopecar.webp",
      "width": 960,
      "height": 651,
      "alt": "WopeCar’s homepage shows its rental search.",
      "source": {
        "label": "Screenshot from WopeCar",
        "url": "https://wopecar.com/"
      }
    },
    "links": []
  },
  "worldfolk": {
    "summary": "Worldfolk is a shared virtual city set in Accra. The game invites players to build a life there by working, finding a home, making friends and exploring the city.",
    "sources": [
      {
        "label": "Worldfolk",
        "url": "https://www.worldfolk.world/game/"
      }
    ],
    "screenshot": {
      "path": "/gmax/worldfolk.webp",
      "width": 960,
      "height": 651,
      "alt": "The Worldfolk game page introduces its virtual Accra setting.",
      "source": {
        "label": "Screenshot from Worldfolk",
        "url": "https://www.worldfolk.world/game/"
      }
    },
    "links": []
  },
  "yemaachi-biotech": {
    "summary": "Yemaachi is building a cancer database that represents a wider range of people. Its stated goal is to use that data to inform research and improve how future cancer therapies work across populations.",
    "sources": [
      {
        "label": "Yemaachi Biotech",
        "url": "https://www.yemaachi.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/yemaachi-biotech.webp",
      "width": 960,
      "height": 651,
      "alt": "Yemaachi’s homepage introduces its cancer research.",
      "source": {
        "label": "Screenshot from Yemaachi Biotech",
        "url": "https://www.yemaachi.com/"
      }
    },
    "links": []
  },
  "zend": {
    "summary": "Zend gives developers a way to send messages through SMS, WhatsApp, email and voice. A team can use it for things like sign-in codes or notifications and use templates or webhooks to integrate it with an existing service.",
    "sources": [
      {
        "label": "Zend",
        "url": "https://tryzend.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/zend.webp",
      "width": 960,
      "height": 651,
      "alt": "Zend’s homepage introduces its messaging tools for developers.",
      "source": {
        "label": "Screenshot from Zend",
        "url": "https://tryzend.com/"
      }
    },
    "links": []
  },
  "chale-wote": {
    "summary": "Chale Wote is a browser runner called Art & Escape, set in Jamestown. The start screen lets you select Keli, learn the controls and change environments before starting a run.",
    "sources": [
      {
        "label": "Chale Wote",
        "url": "https://chalewote.vercel.app/"
      }
    ],
    "screenshot": {
      "path": "/gmax/chale-wote.webp",
      "width": 960,
      "height": 651,
      "alt": "The Chale Wote start screen shows Jamestown and its character and environment controls.",
      "source": {
        "label": "Screenshot from Chale Wote",
        "url": "https://chalewote.vercel.app/"
      }
    },
    "links": []
  },
  "merimei-studio": {
    "summary": "Merimei Studio develops websites, identities and practical digital systems for businesses. Its portfolio includes live concepts next to case studies, so you can open examples of the kind of work the studio builds.",
    "sources": [
      {
        "label": "Merimei Studio",
        "url": "https://merimeistudio.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/merimei-studio.webp",
      "width": 960,
      "height": 651,
      "alt": "Merimei Studio’s homepage introduces its design and digital work.",
      "source": {
        "label": "Screenshot from Merimei Studio",
        "url": "https://merimeistudio.com/"
      }
    },
    "links": []
  },
  "izyflow": {
    "summary": "IzyFlow brings invoices, payments and cash-flow tracking into one workspace. A small business can send an invoice and track whether a customer paid. The site lists mobile money and card channels and describes voice interaction with the app.",
    "sources": [
      {
        "label": "IzyFlow",
        "url": "https://myizyflow.com/?tab=front-office"
      }
    ],
    "screenshot": {
      "path": "/gmax/izyflow.webp",
      "width": 960,
      "height": 651,
      "alt": "IzyFlow’s homepage introduces its invoicing and cash-flow app.",
      "source": {
        "label": "Screenshot from IzyFlow",
        "url": "https://myizyflow.com/?tab=front-office"
      }
    },
    "links": []
  },
  "future": {
    "summary": "Future is an Accra-based company working across AI systems, creative production and training. The site separates its work into systems and automation, media and branding, training, and experimental projects.",
    "sources": [
      {
        "label": "Future",
        "url": "https://futuregh.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/future.webp",
      "width": 960,
      "height": 651,
      "alt": "Future’s homepage introduces its four areas of work.",
      "source": {
        "label": "Screenshot from Future",
        "url": "https://futuregh.com/"
      }
    },
    "links": []
  },
  "for-you-commerce": {
    "summary": "For You Commerce is a shopping and selling platform with product listings, reels and live auctions. A visitor can browse products and sellers from the public feed. Sellers can open a shop from the same site.",
    "sources": [
      {
        "label": "For You Commerce",
        "url": "https://getforyu.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/for-you-commerce.webp",
      "width": 960,
      "height": 651,
      "alt": "For You Commerce’s public feed shows products and local sellers.",
      "source": {
        "label": "Screenshot from For You Commerce",
        "url": "https://getforyu.com/"
      }
    },
    "links": []
  },
  "mpharma": {
    "summary": "mPharma works with pharmacies to make medicines available and support ongoing care. Its site explains what the network offers patients and how independent pharmacies can work with the company.",
    "sources": [
      {
        "label": "mPharma",
        "url": "https://mpharma.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/mpharma.webp",
      "width": 960,
      "height": 651,
      "alt": "mPharma’s homepage introduces its pharmacy network.",
      "source": {
        "label": "Screenshot from mPharma",
        "url": "https://mpharma.com/"
      }
    },
    "links": []
  },
  "fido": {
    "summary": "Fido’s Ghana app offers tools for credit, saving and bill payments. Its site outlines the identity checks for borrowing and explains that the Fido Score is used as part of the loan process.",
    "sources": [
      {
        "label": "Fido",
        "url": "https://gh.fido.money/"
      }
    ],
    "screenshot": {
      "path": "/gmax/fido.webp",
      "width": 960,
      "height": 651,
      "alt": "Fido’s Ghana homepage shows a Fido Academy promotion.",
      "source": {
        "label": "Screenshot from Fido",
        "url": "https://gh.fido.money/"
      }
    },
    "links": []
  },
  "stemaide-africa": {
    "summary": "STEMAIDE Africa makes hands-on STEM kits and helps schools set up labs and train educators. Its offline kits cover activities such as circuits and robotics, and schools can explore classroom programmes through the site.",
    "sources": [
      {
        "label": "STEMAIDE Africa",
        "url": "https://stemaide.com/"
      }
    ],
    "screenshot": {
      "path": "/gmax/stemaide-africa.webp",
      "width": 960,
      "height": 651,
      "alt": "STEMAIDE’s homepage previews its STEM kits for schools.",
      "source": {
        "label": "Screenshot from STEMAIDE Africa",
        "url": "https://stemaide.com/"
      }
    },
    "links": []
  },
  "minohealth-ai-labs": {
    "summary": "minoHealth AI Labs develops AI tools for healthcare, including medical imaging. Its public site introduces its radiology work and links to Moremi AI, its broader health and biology model.",
    "sources": [
      {
        "label": "minoHealth AI Labs",
        "url": "https://www.minohealth.ai/"
      }
    ],
    "screenshot": {
      "path": "/gmax/minohealth-ai-labs.webp",
      "width": 960,
      "height": 651,
      "alt": "minoHealth AI Labs’ homepage presents its healthcare research and a Moremi AI video.",
      "source": {
        "label": "Screenshot from minoHealth AI Labs",
        "url": "https://www.minohealth.ai/"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "Moremi AI introduction",
        "url": "https://www.youtube.com/watch?v=wgsuaUM5Ar0"
      }
    ]
  },
  "nsano": {
    "summary": "Nsano provides payment processing for businesses operating across African markets. Its site describes support for reconciling and settling transactions, and businesses can contact the sales team for details about available markets.",
    "sources": [
      {
        "label": "Nsano",
        "url": "https://www.nsano.com/home"
      }
    ],
    "screenshot": {
      "path": "/gmax/nsano.webp",
      "width": 960,
      "height": 651,
      "alt": "Nsano’s homepage introduces its cross-border payment infrastructure.",
      "source": {
        "label": "Screenshot from Nsano",
        "url": "https://www.nsano.com/home"
      }
    },
    "links": []
  },
  "nkosoo-ai": {
    "summary": "Nkɔsoɔ AI combines Ghanaian weather forecasts and market information with farm management tools. A grower can check local conditions, then use an account to keep a farm diary or plan planting by crop.",
    "sources": [
      {
        "label": "Nkɔsoɔ AI",
        "url": "https://www.nkosooai.com/"
      }
    ],
    "links": []
  },
  "amma-ai": {
    "summary": "Amma AI is an online pharmacy from Aide Chemists Digital Health. The service offers a way to ask product questions online, find pharmacy products, and arrange delivery in Ghana.",
    "sources": [
      {
        "label": "Amma AI",
        "url": "https://amma-ai.com/v2/login"
      }
    ],
    "links": []
  },
  "payperlez-inc": {
    "summary": "Payperlez develops digital products for Ghanaian users and businesses. Examples include BlogPay, its publishing platform, and Payperlez Biz, which offers developer APIs for payments, messaging and USSD.",
    "sources": [
      {
        "label": "BlogPay terms",
        "url": "https://myblogpay.com/read/118731/blog"
      },
      {
        "label": "Payperlez Biz",
        "url": "https://biz.payperlez.org/"
      }
    ],
    "links": []
  },
  "techaide": {
    "summary": "TECHAiDE’s ASANKA gives schools access to digital lessons without an internet connection. Teachers can use the device to share local learning resources with students where connectivity is limited.",
    "sources": [
      {
        "label": "TECHAiDE on ASANKA",
        "url": "https://techaide.global/insights/techaide-showcases-asanka-to-unicef-ghana-representative"
      },
      {
        "label": "ASANKA",
        "url": "https://www.myasanka.com/"
      }
    ],
    "links": []
  },
  "accra-living": {
    "summary": "Accra Living is a multiplayer life game set in Accra. Players can work and socialise in the same virtual city. The developer has described updates such as event rooms for live DJ sets and in-game tickets.",
    "sources": [
      {
        "label": "Developer’s updates",
        "url": "https://www.teapawt.net/shahidmed"
      }
    ],
    "links": []
  },
  "sesi-technologies": {
    "summary": "Sesi Technologies develops tools to help farmers and grain handlers reduce losses after harvest. Its GrainMate meter measures grain moisture before storage, when a farmer needs to decide if drying is still required.",
    "sources": [
      {
        "label": "GrainMate technology profile",
        "url": "https://e-catalogs.taat-africa.org/org/technologies/grainmate-grain-moisture-meter"
      }
    ],
    "screenshot": {
      "path": "/gmax/sesi-technologies.webp",
      "width": 960,
      "height": 651,
      "alt": "The TAAT catalogue shows the GrainMate moisture meter and describes its use before grain storage.",
      "source": {
        "label": "Screenshot of the TAAT GrainMate catalogue",
        "url": "https://e-catalogs.taat-africa.org/org/technologies/grainmate-grain-moisture-meter"
      }
    },
    "links": [
      {
        "kind": "video",
        "label": "See GrainMate introduced to farmers",
        "url": "https://www.youtube.com/watch?v=FPTBC5cDAaE"
      }
    ]
  },
  "zeepay": {
    "summary": "Zeepay built infrastructure connecting international transfers with payment channels including wallets and bank accounts. On 14 July 2026, the Bank of Ghana announced the revocation of Zeepay Ghana Ltd’s Dedicated Electronic Money Issuer licence. The notice lists support information for affected wallet holders.",
    "sources": [
      {
        "label": "Zeepay",
        "url": "https://myzeepay.com/"
      },
      {
        "label": "Bank of Ghana notice",
        "url": "https://www.bog.gov.gh/wp-content/uploads/2026/07/Notice-No.21-BOG-SEC-GOV-2026-Revocation-of-Licence-Zeepay-Ghana-Limited-.pdf"
      }
    ],
    "links": []
  },
  "ghana-code-club": {
    "summary": "Ghana Code Club runs coding education for young people in Ghana. Its website groups its programmes and resources separately and offers a network for educators who want to get involved.",
    "sources": [
      {
        "label": "Ghana Code Club",
        "url": "https://ghanacodeclub.org/"
      }
    ],
    "screenshot": {
      "path": "/gmax/ghana-code-club.webp",
      "width": 960,
      "height": 651,
      "alt": "Ghana Code Club’s programmes page introduces its digital skills training for young people.",
      "source": {
        "label": "Screenshot from Ghana Code Club’s programmes page",
        "url": "https://ghanacodeclub.org/programs"
      }
    },
    "links": []
  },
  "king-cap": {
    summary: "King Cap films a landscape 16:9 video and a portrait 9:16 video at the same time from one take, so you get one for YouTube and one for Reels, TikTok, Shorts and Status. You can move the portrait frame after recording, add captions from speech, and stream both shapes live. It’s free with no account or ads; the Android app installs from its website, and the iPhone version is in beta on TestFlight.",
    sources: [{ label: "King Cap", url: "https://kingcap.kingbygone.com/" }],
    screenshot: {
      path: "/gmax/king-cap-home.webp",
      width: 960,
      height: 907,
      alt: "King Cap’s homepage: “Record once. Get two videos.”, download buttons, and the camera screen framing a 9:16 shot inside a 16:9 one.",
      source: { label: "Screenshot of King Cap’s homepage", url: "https://kingcap.kingbygone.com/" },
    },
    links: [
      { kind: "try", label: "Get it for Android or the iPhone beta", url: "https://kingcap.kingbygone.com/" },
    ],
  },
  "sanbra-hands": {
    summary: "Sanbra Hands develops custom web applications for Ghanaian organizations, including operational tools, portals, reporting applications and integrations. Its public approval-workflow demo lets you submit a fictional request, switch between requester and reviewer, and see how a decision is recorded. Projects are scoped and quoted after a conversation; the demo illustrates a possible workflow, not delivered client work.",
    sources: [
      { label: "Sanbra Hands", url: "https://sanbrahands.brainer.one/" },
      { label: "Custom web applications", url: "https://sanbrahands.brainer.one/custom-web-applications" },
      { label: "Illustrative approval workflow", url: "https://sanbrahands.brainer.one/examples/approval-workflow" },
    ],
    screenshot: {
      path: "/gmax/sanbra-hands-home.webp",
      width: 960,
      height: 633,
      alt: "Sanbra Hands’ homepage introduces custom web applications and a three-step scoping process.",
      source: { label: "Screenshot of Sanbra Hands’ homepage", url: "https://sanbrahands.brainer.one/" },
    },
    links: [
      { kind: "try", label: "Try the approval workflow demo", url: "https://sanbrahands.brainer.one/examples/approval-workflow" },
      { kind: "try", label: "Prepare a workflow brief", url: "https://sanbrahands.brainer.one/workflow-brief" },
    ],
  },
  "sirius-skills": {
    summary: "Sirius Skills is preparing mobile-first training in data analytics, business analytics and AI for learners in Ghana. Its courses focus on practical projects and portfolio work. Applications are currently closed, but you can express interest in the next cohort.",
    sources: [
      { label: "Sirius Skills", url: "https://siriusskills.co/" },
      { label: "Course overview", url: "https://siriusskills.co/overview" },
    ],
    screenshot: {
      path: "/gmax/sirius-skills.webp",
      width: 960,
      height: 633,
      alt: "Sirius Skills’ homepage introduces its data analytics and digital skills courses.",
      source: { label: "Screenshot of Sirius Skills’ homepage", url: "https://siriusskills.co/" },
    },
    links: [
      { kind: "try", label: "Explore the courses", url: "https://siriusskills.co/overview" },
      { kind: "try", label: "Express interest in the next cohort", url: "https://siriusskills.co/express-interest" },
    ],
  },
  drugnet: {
    summary: "DrugNet lets people in Ghana order medication online, upload prescriptions and speak with a pharmacist before delivery. Its app also supports refill scheduling and reminders. You can start an order on its website.",
    sources: [
      { label: "DrugNet", url: "https://www.drugnet.com.gh/" },
      { label: "How DrugNet works", url: "https://www.drugnet.com.gh/how-it-works" },
    ],
    screenshot: {
      path: "/gmax/drugnet.webp",
      width: 960,
      height: 633,
      alt: "DrugNet’s homepage introduces online medication orders and delivery.",
      source: { label: "Screenshot of DrugNet’s homepage", url: "https://www.drugnet.com.gh/" },
    },
    links: [
      { kind: "try", label: "Order medication", url: "https://orders.drugnet.com.gh/" },
    ],
  },
  plastickonnect: {
    summary: "PlasticKonnect is preparing a recycling pickup and rewards pilot at the University of Ghana. Its planned app lets people schedule plastic collections and earn EcoPoints after verified pickups. The service is currently taking waitlist signups.",
    sources: [{ label: "PlasticKonnect", url: "https://www.plastickonnect.com/" }],
    screenshot: {
      path: "/gmax/plastickonnect.webp",
      width: 960,
      height: 633,
      alt: "PlasticKonnect’s homepage shows its planned recycling pickup app and pilot waitlist.",
      source: { label: "Screenshot of PlasticKonnect’s homepage", url: "https://www.plastickonnect.com/" },
    },
    links: [
      { kind: "try", label: "Join the pilot waitlist", url: "https://www.plastickonnect.com/" },
    ],
  },
  autopadi: {
    summary: "AutoPadi connects drivers in Ghana with mechanics and emergency vehicle help. Its app also offers repair tracking, service records and access to auto parts. It is available on the App Store and Google Play.",
    sources: [{ label: "AutoPadi", url: "https://www.autopadi.com/" }],
    screenshot: {
      path: "/gmax/autopadi.webp",
      width: 960,
      height: 633,
      alt: "AutoPadi’s homepage introduces mechanic matching and emergency assistance for drivers.",
      source: { label: "Screenshot of AutoPadi’s homepage", url: "https://www.autopadi.com/" },
    },
    links: [
      { kind: "try", label: "Get AutoPadi on the App Store", url: "https://apps.apple.com/gh/app/autopadi/id6761725676" },
      { kind: "try", label: "Get AutoPadi on Google Play", url: "https://play.google.com/store/apps/details?id=com.ernesteshun.autopadi" },
      { kind: "video", label: "Watch the AutoPadi launch clip", url: "https://www.youtube.com/watch?v=cM5Y70EIYKE" },
    ],
  },
  "swiftway-shippers": {
    summary: "Swiftway Shippers offers a digital platform for requesting freight quotes, booking air and sea shipments and tracking cargo. It also describes customs clearance services for importers and exporters. You can sign up through its shipping platform.",
    sources: [{ label: "Swiftway Shippers", url: "https://swiftwayshippers.com/" }],
    screenshot: {
      path: "/gmax/swiftway-shippers.webp",
      width: 960,
      height: 633,
      alt: "Swiftway Shippers’ homepage shows its digital freight platform and shipping dashboard.",
      source: { label: "Screenshot of Swiftway Shippers’ homepage", url: "https://swiftwayshippers.com/" },
    },
    links: [
      { kind: "try", label: "Open the shipping platform", url: "https://app.swiftwayshippers.com/user" },
    ],
  },
  printmote: {
    summary: "Printmote handles custom printing for businesses and events in Accra. You can send artwork and order details through WhatsApp, confirm the print specifications and payment, then have the finished items delivered. Its site shows business cards, banners, clothing, packaging and more, plus an enterprise account option.",
    sources: [
      { label: "Printmote", url: "https://www.printmote.com/" },
      { label: "Printmote Assurance", url: "https://www.printmote.com/assurance" },
    ],
    screenshot: {
      path: "/gmax/printmote.webp",
      width: 960,
      height: 633,
      alt: "Printmote’s homepage introduces custom printing, delivery and WhatsApp ordering in Accra.",
      source: { label: "Screenshot of Printmote’s homepage", url: "https://www.printmote.com/" },
    },
    links: [
      { kind: "try", label: "Start an order on WhatsApp", url: "https://wa.me/233543982124" },
      { kind: "try", label: "Request an enterprise account", url: "https://www.printmote.com/enterprise" },
    ],
  },
  konzoom: {
    summary: "Konzoom is an online grocery store for shoppers in Ghana. You can browse groceries and household essentials, add them to a cart and check out on its website or mobile app. The store lists delivery areas in Accra, Tema, Aburi and Kasoa, with other regions available by arrangement.",
    sources: [
      { label: "Konzoom", url: "https://konzoom.shop/" },
      { label: "Delivery areas", url: "https://konzoom.shop/pages/delivery-areas" },
      { label: "Konzoom help center", url: "https://konzoom.shop/apps/help-center" },
    ],
    screenshot: {
      path: "/gmax/konzoom.webp",
      width: 960,
      height: 633,
      alt: "Konzoom’s storefront shows a grocery order and its online shopping navigation.",
      source: { label: "Screenshot of Konzoom’s storefront", url: "https://konzoom.shop/" },
    },
    links: [
      { kind: "try", label: "Shop on Konzoom", url: "https://konzoom.shop/collections" },
      { kind: "try", label: "Get Konzoom on Google Play", url: "https://play.google.com/store/apps/details?id=com.buyer.conzume" },
      { kind: "try", label: "Get Konzoom on the App Store", url: "https://apps.apple.com/gh/app/konzoom/id6450846454" },
    ],
  },
  sellarpro: {
    summary: "SellarPro is sales, inventory and accounting software for shops and businesses in Ghana. You can ring up sales on a point-of-sale screen, track stock across branches and warehouses, and give staff admin or cashier roles. It keeps selling when the internet drops and syncs once you’re back online, and it takes cash, Mobile Money and card. There’s an Android app for checking sales and stock from your phone, and yearly plans are priced in cedis.",
    sources: [
      { label: "SellarPro", url: "https://sellarpro.com/" },
      { label: "SellarPro mobile app", url: "https://sellarpro.com/mobile-app" },
      { label: "SellarPro on Google Play", url: "https://play.google.com/store/apps/details?id=com.sellarpro" },
    ],
    screenshot: {
      path: "/gmax/sellarpro.webp",
      width: 960,
      height: 947,
      alt: "SellarPro’s homepage introduces its sales, inventory and accounting platform and its yearly plans in cedis.",
      source: { label: "Screenshot of SellarPro’s homepage", url: "https://sellarpro.com/" },
    },
    links: [
      { kind: "try", label: "Start with SellarPro", url: "https://account.sellarpro.com/register" },
      { kind: "try", label: "Get SellarPro on Google Play", url: "https://play.google.com/store/apps/details?id=com.sellarpro" },
      { kind: "try", label: "See SellarPro’s plans", url: "https://sellarpro.com/pricing" },
    ],
  },
  acestrack: {
    summary: "AcesTrack fits GPS trackers to personal cars, okadas and business fleets in Ghana, and you follow each vehicle’s location, trips and alerts from your phone. Fleets can add fuel monitoring and dashcams. Booking is free and you pay once the tracker is installed and working, from GH₵999 with the first year included. The team started in Accra in 2020 and supports customers in English and Twi.",
    sources: [
      { label: "AcesTrack", url: "https://acestrack.com/" },
      { label: "About AcesTrack", url: "https://acestrack.com/about" },
      { label: "AcesTrack pricing", url: "https://acestrack.com/pricing" },
    ],
    screenshot: {
      path: "/gmax/acestrack.webp",
      width: 960,
      height: 829,
      alt: "AcesTrack’s homepage shows a phone tracking vans on a map, its tracker plans in cedis and its customers.",
      source: { label: "Screenshot of AcesTrack’s homepage", url: "https://acestrack.com/" },
    },
    links: [
      { kind: "try", label: "Book an installation", url: "https://acestrack.com/booking" },
      { kind: "try", label: "Ask for a live demo", url: "https://acestrack.com/contact?subject=demo" },
    ],
  },
  trotrolive: {
    summary: "TrotroLive helps people in Accra take the trotro: type where you’re going and the live map shows the station to board at, each leg of the trip, every stop and the fare. Fares come from the GPRTU’s published fare notices, with the date each took effect. You can pay the driver by Mobile Money by scanning the QR sticker in the trotro or through a USSD code, and ask Ananse, its assistant, how to get somewhere in plain words. It works in any phone browser, and the Android app can save stations and maps for when the signal drops. Live vehicle tracking is being switched on route by route. It’s made by Urban Africa in Osu, Accra.",
    sources: [
      { label: "TrotroLive", url: "https://trotro.live/" },
      { label: "About TrotroLive", url: "https://trotro.live/about" },
      { label: "TrotroLive on Google Play", url: "https://play.google.com/store/apps/details?id=com.trotro.tech" },
    ],
    screenshot: {
      path: "/gmax/trotrolive.webp",
      width: 869,
      height: 960,
      alt: "TrotroLive’s homepage asks where you want to go and shows route 221B from Madina to Circle on its map.",
      source: { label: "Screenshot of TrotroLive’s homepage", url: "https://trotro.live/" },
    },
    links: [
      { kind: "try", label: "Open the live map", url: "https://trotro.live/map" },
      { kind: "try", label: "Check a trotro fare", url: "https://trotro.live/fares" },
      { kind: "try", label: "Get TrotroLive on Google Play", url: "https://play.google.com/store/apps/details?id=com.trotro.tech" },
    ],
  },
};
