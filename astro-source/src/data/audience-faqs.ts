/**
 * Audience-based general FAQs, reviewed 13 December 2026.
 * YSV sources: https://youngstartup.com/events/nyvs26/faq
 * https://youngstartup.com/about-us
 * https://www.youngstartup.com/upcoming/startups
 * https://youngstartup.com/events/vsw27/
 * West 2027 details follow the published /events/vsw27/faq/ answers.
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
        "id": "what-is-youngstartup",
        "question": "What is youngStartup Ventures?",
        "answer": "youngStartup Ventures organizes Venture Summits where startup founders present their companies, hear from investors and meet potential partners. Its events include Venture Summit West and the New York Venture Summit.",
        "link": {
          "label": "Explore upcoming and past summits",
          "href": "/summits/"
        }
      },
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
        "answer": "Choose a summit by date, location and programme. Compare how many people each pass admits, which sessions you can join and whether it includes one-to-one matchmaking. At Venture Summit West 2027, choose your attendee category to see the prices and benefits that apply to you.",
        "link": {
          "label": "Compare West tickets and benefits",
          "href": "/events/vsw27/registration/#ticket-options"
        }
      },
      {
        "id": "door-registration",
        "question": "Can I register when I arrive?",
        "answer": "Check your summit’s registration page before travelling. Venture Summit West 2027 may have a limited number of places at the door. Onsite rates are higher than advance prices.",
        "link": {
          "label": "View West registration options",
          "href": "/events/vsw27/registration/"
        }
      },
      {
        "id": "networking",
        "question": "How can I meet other attendees?",
        "answer": "Meet investors and founders at panels, company presentations and networking sessions. At Venture Summit West 2027, you can also use the dedicated meeting areas. Unreserved space is available on a first-come, first-served basis.",
        "link": {
          "label": "Meetings at Venture Summit West",
          "href": "/events/vsw27/faq/#faq-networking"
        }
      },
      {
        "id": "matchmaking",
        "question": "Who can request meetings, and when does matchmaking open?",
        "answer": "At Venture Summit West 2027, sponsors, presenting companies, featured investors and Gold and Platinum pass holders receive access instructions by email. Access opens in stages by registration type and stays open for 10 days after the summit. Each meeting depends on the other person’s availability and acceptance.",
        "link": {
          "label": "Explore West matchmaking",
          "href": "/events/vsw27/faq/#faq-networking"
        }
      },
      {
        "id": "venue-programme",
        "question": "Where can I find the venue and programme?",
        "answer": "Choose your summit and open Venue & Travel for directions or Programme for the latest schedule. Check again before you leave for the venue, as speakers, session times and rooms can change.",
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
        "question": "Can I cancel my registration and get a refund?",
        "answer": "Check the terms in your booking confirmation. For Venture Summit West 2027, eligible cancellations received at least 14 days before the summit qualify for a refund of 25% of the registration fee paid. Later cancellations are non-refundable.",
        "link": {
          "label": "West Registration Policies",
          "href": "/events/vsw27/faq/#faq-registration"
        }
      },
      {
        "id": "team-transfer",
        "question": "Can a colleague take my place?",
        "answer": "For Venture Summit West 2027, you can request a transfer to someone on your team at least 14 days before the summit. Email rivka@youngstartup.com and include both the original attendee and the replacement on the email. The summit team must approve the transfer.",
        "link": {
          "label": "Request a West registration transfer",
          "href": "mailto:rivka@youngstartup.com"
        }
      }
    ]
  },
  {
    "id": "founders",
    "label": "Startup Founders",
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
        "answer": "Check the sectors and funding stages listed for your summit. The Venture Summit West team considers your technology or business model, market opportunity, progress and fit with participating investors.",
        "link": {
          "label": "Explore startup opportunities",
          "href": "/startups/"
        }
      },
      {
        "id": "raising-capital",
        "question": "Do I need to be raising capital right now?",
        "answer": "You can apply to present at Venture Summit West 2027 if you expect to seek funding in the next 12–18 months. Tell the team when you plan to raise and how much capital you expect to need. Check the criteria for other editions before applying.",
        "link": {
          "label": "Review West presentation options",
          "href": "/events/vsw27/startups/#apply-to-present"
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
          "label": "West Presentation Packages",
          "href": "/events/vsw27/faq/#faq-startup-founders"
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
        "answer": "Investor registration is for professionals actively investing in startups and growth companies. This includes venture capital firms, corporate venture groups, angel investment organisations, family offices and institutional investors. Venture Summit West may review registrations to confirm eligibility.",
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
        "answer": "Each summit’s Investors & Speakers page identifies participants and profiles from past events. Check the edition beside the list when planning your meetings.",
        "link": {
          "label": "Investor FAQs for Venture Summit West",
          "href": "/events/vsw27/faq/#faq-investors"
        }
      },
      {
        "id": "contribute",
        "question": "Can I contribute to the programme?",
        "answer": "Share your expertise, proposed topic and preferred summit with the team. Speaking and programme opportunities depend on the edition’s needs and selection process.",
        "link": {
          "href": "/investors/#apply-to-speak",
          "label": "Apply to Speak"
        }
      }
    ]
  },
  {
    "id": "partners",
    "label": "Partners & Sponsors",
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
        "id": "service-providers",
        "question": "Can I attend if my firm provides services to startups?",
        "answer": "Yes. Law firms, banks, accountants, consultants, recruiters, insurers and technology providers can attend Venture Summit West 2027 as general attendees. If you want to exhibit or sponsor a session, ask the partnerships team about available options.",
        "link": {
          "label": "Explore partnerships",
          "href": "/partners/#partnership-enquiry"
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
          "label": "Sponsoring or Exhibiting at West",
          "href": "/events/vsw27/faq/#faq-partners"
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
  },
  {
    "id": "event-planning",
    "label": "Event Planning",
    "intro": "Plan your visit to Venture Summit West 2027 in Mountain View, California.",
    "questions": [
      {
        "id": "dates",
        "question": "When and where is Venture Summit West 2027?",
        "answer": "Join us May 18–19, 2027 at the Computer History Museum, 1401 N Shoreline Blvd, Mountain View, California.",
        "link": {
          "label": "All Venture Summit West FAQs",
          "href": "/events/vsw27/faq/"
        }
      },
      {
        "id": "travel",
        "question": "Where can I find directions, parking and hotel information?",
        "answer": "The museum offers free visitor parking. If you’re taking Caltrain or VTA light rail, plan for the last two miles from the Mountain View Transit Center. Check hotel block availability before you book.",
        "link": {
          "label": "West Venue & Travel",
          "href": "/events/vsw27/faq/#faq-venue-travel"
        }
      },
      {
        "id": "check-in",
        "question": "What should I bring to check-in?",
        "answer": "Bring a valid government-issued photo ID to pick up your badge. Everyone needs their own badge, even if you registered as a team. Badges cannot be shared.",
        "link": {
          "label": "West Registration & Badges",
          "href": "/events/vsw27/faq/#faq-registration"
        }
      },
      {
        "id": "sessions",
        "question": "Do I need to reserve a seat for each session?",
        "answer": "Your pass covers the sessions listed in its benefits. Look for separate sign-up instructions for workshops, meetings and other activities with limited capacity.",
        "link": {
          "label": "West Programme & Session Access",
          "href": "/events/vsw27/faq/#faq-programme"
        }
      },
      {
        "id": "streaming",
        "question": "Can I watch the summit online or see a recording later?",
        "answer": "Venture Summit West 2027 is an in-person event. The team will announce any livestreams or session recordings separately.",
        "link": {
          "label": "West streaming information",
          "href": "/events/vsw27/faq/#faq-accessibility-technology"
        }
      },
      {
        "id": "on-site",
        "question": "Is Wi-Fi available at the venue?",
        "answer": "The Computer History Museum offers Wi-Fi throughout the venue. Look for connection details onsite.",
        "link": {
          "label": "West accessibility and technology",
          "href": "/events/vsw27/faq/#faq-accessibility-technology"
        }
      },
      {
        "id": "meals",
        "question": "Are meals included, and can I request dietary accommodations?",
        "answer": "Meals are included only when listed with your ticket, reception or sponsored event. The Computer History Museum has a café, and there are restaurants nearby in Mountain View. If you have dietary restrictions, ask the vendor about ingredients and preparation before ordering.",
        "link": {
          "label": "West food and beverages",
          "href": "/events/vsw27/faq/#faq-food-beverages"
        }
      },
      {
        "id": "attire",
        "question": "What should I wear to Venture Summit West?",
        "answer": "Business casual or business attire is recommended. Choose something comfortable for presentations, meetings and networking throughout the day.",
        "link": {
          "label": "West Event Policies",
          "href": "/events/vsw27/faq/#faq-event-policies"
        }
      },
      {
        "id": "photography",
        "question": "Will I appear in event photos or videos?",
        "answer": "You may appear in photographs or video taken during Venture Summit West for editorial, promotional or marketing use. Review the event terms for details.",
        "link": {
          "label": "West event policies",
          "href": "/events/vsw27/faq/#faq-event-policies"
        }
      }
    ]
  }
];
