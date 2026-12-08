/**
 * Audience-based general FAQs, reviewed 8 December 2026.
 * YSV sources: https://youngstartup.com/events/nyvs26/faq
 * https://youngstartup.com/about-us
 * https://www.youngstartup.com/upcoming/startups
 * https://youngstartup.com/events/vsw27/
 * https://www.youngstartup.com/events/nevs25/partners
 * Edition-specific prices, refund terms and access are not generalized.
 * Competitor structure: TechBBQ FAQ, Slush FAQ, Bits & Pretzels Startups.
 */
export interface FaqQuestion { id: string; question: string; answer: string; link?: { label: string; href: string }; }
export interface FaqAudience { id: string; label: string; intro: string; questions: FaqQuestion[]; }
export const audienceFaqs: FaqAudience[] = [
  {
    "id": "attendees",
    "label": "Attendees",
    "intro": "Understand the experience, choose a summit and plan your visit.",
    "questions": [
      {
        "id": "who-attends",
        "question": "Who should attend Venture Summits?",
        "answer": "Venture Summits bring together startup founders, investors, corporate teams and organisations supporting emerging businesses. Explore the participation route that fits your role and the conversations you want to have.",
        "link": {
          "label": "Explore Venture Summits",
          "href": "/summits/"
        }
      },
      {
        "id": "why-attend",
        "question": "Why should I attend a Venture Summit?",
        "answer": "Meet the venture community, hear investor perspectives, discover emerging companies and build relevant business relationships. The summit brings people and ideas together to help you explore the next stage for your business."
      },
      {
        "id": "experience",
        "question": "What can I expect at a Venture Summit?",
        "answer": "Company presentations, investor discussions and networking form the core experience. Explore your chosen edition’s programme for its available sessions, formats and participation options.",
        "link": {
          "label": "Find your next summit",
          "href": "/summits/"
        }
      },
      {
        "id": "choose-pass",
        "question": "How do I choose the right summit and pass?",
        "answer": "Compare the dates, location, programme and participation options against your goals. Check what your pass includes, especially the number of attendees, programme access and any meeting services, before purchasing.",
        "link": {
          "label": "Explore upcoming editions",
          "href": "/summits/"
        }
      },
      {
        "id": "networking",
        "question": "How can I meet other attendees?",
        "answer": "Use the summit’s networking opportunities to introduce yourself and make relevant connections. Where matchmaking is offered, check your access, build your profile and request conversations. Scheduled meetings depend on acceptance and availability."
      },
      {
        "id": "venue-programme",
        "question": "Where can I find the venue and programme?",
        "answer": "Open your chosen summit and use its Venue & Travel and Programme pages. Check the latest information before making arrangements, including dates, location and session details.",
        "link": {
          "label": "Choose your summit",
          "href": "/summits/"
        }
      },
      {
        "id": "accessibility",
        "question": "How do I request accessibility support?",
        "answer": "Contact the team with the event name and the practical support that would help you participate. Describe any access or communication needs without including a diagnosis or medical history, so arrangements can be discussed in advance.",
        "link": {
          "label": "Discuss participation support",
          "href": "/contact-us/#enquiry"
        }
      },
      {
        "id": "booking-changes",
        "question": "Where do I check refunds, transfers or changes to a booking?",
        "answer": "Use the terms for your selected summit and the information supplied with your registration. For help with an existing booking, contact the team with the event name and registration reference.",
        "link": {
          "label": "Get registration help",
          "href": "/contact-us/#enquiry"
        }
      }
    ]
  },
  {
    "id": "founders",
    "label": "Startup founders",
    "intro": "Explore attendance, company presentations and preparation for your next raise.",
    "questions": [
      {
        "id": "attend-or-present",
        "question": "Can I attend without presenting my company?",
        "answer": "Yes. You can attend to learn, network and explore the venture community. Presenting your company is a separate opportunity with its own application and selection process.",
        "link": {
          "label": "Explore startup participation",
          "href": "/startups/"
        }
      },
      {
        "id": "apply",
        "question": "How do I apply to present my startup?",
        "answer": "Choose your summit, review its presentation opportunities and submit your company for consideration. Applications are reviewed, and selected companies receive the next steps. Applying does not guarantee a presentation place.",
        "link": {
          "label": "Review the presentation application",
          "href": "/startups/apply/"
        }
      },
      {
        "id": "startup-value",
        "question": "How can a Venture Summit help my startup?",
        "answer": "Introduce your business, learn from investor perspectives and build relationships with potential investors, partners and fellow founders. Selected presenters gain an additional opportunity to bring their company into focus."
      },
      {
        "id": "company-fit",
        "question": "What types of companies can apply?",
        "answer": "Review the chosen summit’s sectors and stage criteria. Selection considers the company, its market opportunity, technology or business model, progress and fit with the programme and participating investment community.",
        "link": {
          "label": "Explore startup opportunities",
          "href": "/startups/"
        }
      },
      {
        "id": "raising-capital",
        "question": "Do I need to be raising capital right now?",
        "answer": "Current fundraising status is one consideration in the selection process. Check your chosen edition’s guidance if you are preparing for a future raise, and share your plans with the team if you need help assessing fit.",
        "link": {
          "label": "Ask about presentation eligibility",
          "href": "/contact-us/#enquiry"
        }
      },
      {
        "id": "prepare",
        "question": "What should I prepare for an application?",
        "answer": "Prepare a clear company introduction covering what you are building, the customer and market, your stage and commercial progress. Follow the selected event’s current application requirements.",
        "link": {
          "label": "Review application preparation",
          "href": "/startups/apply/#before-application"
        }
      },
      {
        "id": "presentation-cost",
        "question": "What does presenting cost and what is included?",
        "answer": "Review the application terms and the selected-company presentation package for the chosen summit. Confirm the total fee, included attendee passes, presentation format and meeting access before committing.",
        "link": {
          "label": "Explore presentation information",
          "href": "/startups/apply/"
        }
      },
      {
        "id": "attendance-support",
        "question": "Is attendance support available for early-stage founders?",
        "answer": "Explore Venture Nurturing for attendance-support opportunities when offered. Eligibility, availability and terms vary, so review the current programme information before applying.",
        "link": {
          "label": "Explore Venture Nurturing",
          "href": "/startups/venture-nurturing/"
        }
      }
    ]
  },
  {
    "id": "investors",
    "label": "Investors",
    "intro": "Find the right participation route and explore the companies and people you can meet.",
    "questions": [
      {
        "id": "eligibility",
        "question": "Who can participate as an investor?",
        "answer": "Professional investors deploying capital into startups and growth companies can explore the investor route. This includes venture capital firms, corporate venture groups, angels, family offices and other investment organisations. Review the chosen edition’s eligibility and registration requirements.",
        "link": {
          "label": "Explore investor participation",
          "href": "/investors/"
        }
      },
      {
        "id": "investor-value",
        "question": "Why attend a Venture Summit as an investor?",
        "answer": "Discover emerging businesses, hear founders present and connect with the broader investment community. Use the programme and networking opportunities to explore companies and conversations relevant to your investment focus."
      },
      {
        "id": "connect",
        "question": "How can I connect with founders and other investors?",
        "answer": "Explore the edition’s networking and meeting arrangements. Access and scheduling depend on your participation category and the event instructions. Where meeting requests are available, conversations require acceptance and availability."
      },
      {
        "id": "startup-fit",
        "question": "What kinds of startups will I meet?",
        "answer": "Review the summit’s sectors and company information against your investment focus, including stage and technology area. Check whether a listing describes confirmed companies, a selection target or a past edition.",
        "link": {
          "label": "Explore the summit editions",
          "href": "/summits/"
        }
      },
      {
        "id": "roster",
        "question": "Where can I see the investors participating in my summit?",
        "answer": "Use that edition’s investor and speaker information. Historical profiles show the wider Venture Summit community; they do not establish attendance at a future event.",
        "link": {
          "label": "Explore the investment community",
          "href": "/investors/"
        }
      },
      {
        "id": "contribute",
        "question": "Can I contribute to the programme?",
        "answer": "Share your expertise, proposed topic and preferred summit with the team. Speaking and programme opportunities depend on the edition’s needs and selection process.",
        "link": {
          "label": "Discuss programme participation",
          "href": "/contact-us/#enquiry"
        }
      }
    ]
  },
  {
    "id": "partners",
    "label": "Partners & sponsors",
    "intro": "Reach the startup and investment community through a relevant partnership.",
    "questions": [
      {
        "id": "partner-fit",
        "question": "Who are partnership opportunities for?",
        "answer": "Organisations serving founders and investors can explore partnership or sponsorship. This includes professional services, technology providers and other businesses with expertise or opportunities relevant to the venture community.",
        "link": {
          "label": "Explore partnerships",
          "href": "/partners/"
        }
      },
      {
        "id": "partner-value",
        "question": "Why partner with youngStartup Ventures?",
        "answer": "Introduce your expertise, services and business to founders and investors. Discuss an opportunity suited to the people you want to reach and the relationships you want to build."
      },
      {
        "id": "enquire",
        "question": "How do I enquire about sponsorship or exhibiting?",
        "answer": "Use the partnership enquiry and share your organisation, preferred summit, intended audience and objectives. The team can discuss the available options for that edition.",
        "link": {
          "label": "Discuss partnership opportunities",
          "href": "/partners/#partnership-enquiry"
        }
      },
      {
        "id": "formats",
        "question": "What partnership formats are available?",
        "answer": "Ask for the current summit’s sponsorship, exhibition and partnership opportunities, including deliverables and commercial terms. Available formats and space differ by edition.",
        "link": {
          "label": "Request partnership information",
          "href": "/partners/#partnership-enquiry"
        }
      },
      {
        "id": "package",
        "question": "What should I confirm before choosing a package?",
        "answer": "Confirm the agreed branding, space, team access, deliverables, deadlines and total cost in your proposal. Check which services are included and what your team needs to supply."
      },
      {
        "id": "startup-enquiry",
        "question": "Should a startup seeking funding use the partnership enquiry?",
        "answer": "Start with startup participation or the presentation application if you want to introduce your company to investors. The partnership enquiry is for organisations exploring a partnership with youngStartup Ventures.",
        "link": {
          "label": "Explore startup participation",
          "href": "/startups/"
        }
      }
    ]
  }
];

