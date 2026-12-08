/**
 * Copy for the shared homepage / current-summit landing.
 * Event facts are kept with their edition; community testimonials remain in
 * the separate, site-wide testimonial feed.
 *
 * Reviewed against the Venture Summit West 2027 overview and registration
 * information on 8 December 2026. Selection targets are not confirmed rosters.
 * Prices, attendee quantities and conflicting audience counters are deliberately
 * left to the registration review rather than repeated on the landing page.
 */
export interface LandingHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface LandingContent {
  eventId: string;
  highlights: LandingHighlight[];
  meetings: {
    title: string;
    intro: string;
    steps: { title: string; text: string }[];
    access: string;
  };
  startups: { title: string; intro: string; selection: string };
  programme: {
    title: string;
    intro: string;
    formats: { title: string; text: string }[];
  };
  passes: { name: string; description: string }[];
  venueTitle: string;
  faqs: { question: string; answer: string }[];
}

export const landingContent: Record<string, LandingContent> = {
  vsw27: {
    eventId: 'vsw27',
    highlights: [
      { value: '2 days', label: 'Focused on your next stage', detail: 'Startup presentations, investor perspectives and conversations in Silicon Valley.' },
      { value: '100+', label: 'Top Innovators sought', detail: 'The published call is to select more than 100 companies. Applications are subject to review.' },
      { value: '1:1', label: 'Matchmaking opportunities', detail: 'Profile, suggested matches and meeting requests with Gold and Platinum access.' },
    ],
    meetings: {
      title: 'Make the right conversations happen.',
      intro: 'Meet investors, other founders and potential partners with a clearer idea of who you want to connect with. Venture Summit West brings startup presentations, investor perspectives and networking into one programme.',
      steps: [
        { title: 'Introduce your company', text: 'Build your profile in the matchmaking app so other participants can understand your business and what you are looking for.' },
        { title: 'Explore relevant connections', text: 'Review suggested matches and discover investors, strategic partners and founders whose interests connect with yours.' },
        { title: 'Request a conversation', text: 'Use the meeting tools to request in-person or virtual conversations. Plan around accepted invitations and the summit programme.' },
      ],
      access: 'The matchmaking and scheduling app is included with Gold and Platinum participation. Meeting requests depend on the other participant’s acceptance and availability.',
    },
    startups: {
      title: 'Put your startup in the conversation.',
      intro: 'Bring the business you are building to an audience of investors and the wider venture community. Apply to be considered for a Top Innovator presentation at Venture Summit West.',
      selection: 'YSV is seeking more than 100 Top Innovators across emerging technology sectors. Companies are selected through an application review; a startup pass does not itself include a presentation slot.',
    },
    programme: {
      title: 'A programme built for the next conversation.',
      intro: 'Get to know emerging companies, hear how investors think and make time for the connections that matter to your business.',
      formats: [
        { title: 'Company presentations', text: 'Meet selected startups presenting their businesses, technology and the problems they are working to solve.' },
        { title: 'Investor perspectives', text: 'Hear venture capital, corporate venture capital and angel investor perspectives on innovation and investment.' },
        { title: 'Networking and meetings', text: 'Continue the conversation with founders, investors and potential partners through networking and the meeting tools included in your pass.' },
      ],
    },
    passes: [
      { name: 'Silver', description: 'Explore the summit’s core programme and networking breaks.' },
      { name: 'Gold', description: 'Add access to the event app and matchmaking service.' },
      { name: 'Platinum', description: 'Explore the package with earlier networking access and additional participation benefits.' },
    ],
    venueTitle: 'Meet in Silicon Valley.',
    faqs: [
      { question: 'Who is Venture Summit West for?', answer: 'The summit connects startups with the investment community and potential partners. Founders can attend the programme or apply to present. Investors can explore participation, while partners and sponsors can discuss opportunities to reach founders and investors.' },
      { question: 'How do I meet investors?', answer: 'Gold and Platinum participation include the matchmaking and scheduling app. Create your profile, review suggested matches and send meeting requests. Meetings require acceptance and availability; attendance does not guarantee a meeting or investment.' },
      { question: 'Do I need to apply to attend?', answer: 'Attending with a startup pass and applying to present are separate routes. Compare the participation options to attend. If you would like to present your company, review the Top Innovator application and selection process.' },
      { question: 'Are these investors confirmed for 2027?', answer: 'The profiles on this landing page were listed for New York Venture Summit 2026. They show the wider Venture Summit community and do not confirm participation in Venture Summit West 2027. Explore the Investors & Speakers page for West 2027 information.' },
      { question: 'Where can I find the agenda and venue information?', answer: 'Use the Programme page for the available programme information and the Venue & Travel page for the Computer History Museum address and practical guidance. Session times and travel arrangements should be checked as details are announced.' },
      { question: 'How can I discuss accessibility or participation needs?', answer: 'Contact the team with the support you need before arranging your visit. Specific venue services and accommodations should be confirmed with the organiser; they are not assumed from the event listing.' },
    ],
  },
};

/** An edition must have reviewed copy before it becomes the shared landing. */
export function getLandingContent(eventId: string): LandingContent {
  const content = landingContent[eventId];
  if (!content) throw new Error(`Landing copy has not been supplied for summit ${eventId}.`);
  return content;
}
