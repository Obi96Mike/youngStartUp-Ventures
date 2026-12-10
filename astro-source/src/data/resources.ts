export interface ResourceSection {
  id: string;
  title: string;
  paragraphs: string[];
  items?: string[];
  example?: { title: string; text: string };
}

export interface ResourceGuide {
  slug: string;
  title: string;
  description: string;
  intro: string;
  publisher: string;
  publishedAt: string;
  sections: ResourceSection[];
  action: { label: string; href: string; description: string };
}

// Original editorial guides for the rebuild preview. Publisher approval is a release input.
export const resources: ResourceGuide[] = [
  {
    slug: 'company-introduction',
    title: 'Prepare Your Company Introduction',
    description: 'Explain what you are building, who it serves and what you want from your next conversation.',
    intro: 'A useful company introduction gives another person enough context to decide where the conversation should go. Prepare a clear starting point, then leave room to listen. You do not need to fit your entire company story into the first exchange.',
    publisher: 'youngStartup Ventures',
    publishedAt: '2026-12-07',
    sections: [
      {
        id: 'choose-your-purpose',
        title: 'Choose the Purpose of the Conversation',
        paragraphs: [
          'Start by deciding what you want to learn or discuss. You might want to understand a market, introduce your product, explore a partnership or ask a person about their experience. A specific purpose helps you choose which details matter.',
          'Consider the other person’s perspective as well. Review their published role and interests where available. Avoid treating a job title as proof that they invest in your sector or that they are attending your chosen summit. Check the event context of any profile you use.',
        ],
      },
      {
        id: 'explain-the-business',
        title: 'Explain the Business in Familiar Language',
        paragraphs: [
          'Describe the customer, the problem and what your company does. Replace broad phrases such as “transforming the industry” with a concrete explanation. Someone outside your specialist field should be able to follow the introduction without asking you to decode it.',
          'Build a short version that works without a slide deck. The following fictional example shows a structure, not a claim about a real company or a prescribed YSV pitch format.',
        ],
        example: {
          title: 'A Fictional Introduction',
          text: 'We help independent grocery stores keep track of short-dated stock. Our software brings inventory and expiry information into one daily task list. We are testing it with store teams and would like to understand how regional retailers evaluate new operating tools.',
        },
      },
      {
        id: 'describe-progress',
        title: 'Describe Your Progress Precisely',
        paragraphs: [
          'Choose a small amount of relevant evidence: a working product, a completed pilot, customer feedback or another milestone you can explain. Use a date or period when it helps someone understand the information. Keep paid customers, trial users, expressions of interest and future targets distinct.',
          'If something is still an assumption or experiment, say so. Clear boundaries make it easier to discuss what you have learned and what you still want to find out.',
        ],
      },
      {
        id: 'make-it-a-conversation',
        title: 'Leave Room for a Conversation',
        paragraphs: [
          'Practise the introduction aloud until it sounds like something you would naturally say. Ask a colleague to explain back what your company does. Notice any words or ideas that need clarification, then simplify those parts.',
          'After introducing the business, ask a relevant question and listen. Adapt your next explanation to the response. A useful exchange may be brief; you can offer more detail when it is wanted rather than delivering every prepared point at once.',
        ],
      },
      {
        id: 'prepare-the-next-step',
        title: 'Prepare a Clear Next Step',
        paragraphs: [
          'Have an appropriate company link or short overview ready to share if requested. Know who will send it and how to record anything you promise. Check that links work and that the material is suitable for the intended recipient.',
          'If you are applying to present, review the chosen event’s actual application requirements separately. This introduction is a preparation exercise; it does not replace required fields, presentation terms or instructions in the official application portal.',
        ],
        items: ['Can someone identify your customer and the problem?', 'Is your progress described accurately?', 'Do you have a useful question to ask?', 'Can you follow through on the next step you offer?'],
      },
    ],
    action: { label: 'Review the Presentation Process', href: '/startups/apply/', description: 'See the event and application handoff before submitting your company.' },
  },
  {
    slug: 'summit-preparation',
    title: 'Plan Your Summit Participation',
    description: 'Choose your route, check your access and arrive with a useful plan for the event.',
    intro: 'A little preparation helps you arrive with a clear purpose and realistic expectations. Use this guide to organize the decisions that matter before a Venture Summit, from your participation route to the conversations and practical arrangements you want to plan.',
    publisher: 'youngStartup Ventures',
    publishedAt: '2026-12-07',
    sections: [
      {
        id: 'choose-your-route',
        title: 'Choose How You Want to Take Part',
        paragraphs: [
          'Attending and applying to present are separate choices. You can explore startup passes without applying for a presentation place. If you want your company considered as a Top Innovator, review the event’s selection criteria and application process.',
          'Write down a few purposes for your visit. You might want to understand investor perspectives, meet relevant founders or explore potential partners. Prioritize the conversations and sessions that support those purposes rather than trying to do everything.',
        ],
      },
      {
        id: 'check-your-access',
        title: 'Check Exactly What Your Participation Includes',
        paragraphs: [
          'Review the chosen offer for its ticket quantity, programme access, meeting-service eligibility and other inclusions. Check whether an item applies to one attendee or to a company package. Read the total cost and relevant booking terms before purchasing.',
          'If selected to present, review the specific presentation package and its conditions. Keep application charges, selected-company costs and additional tickets separate in your planning. Save the confirmation and any instructions you receive so your team can find them easily.',
        ],
      },
      {
        id: 'research-relevant-people',
        title: 'Find Relevant People and Perspectives',
        paragraphs: [
          'Review the programme and available participant profiles. Identify people whose stated interests or experience relate to your company. Note why each conversation could be useful and prepare a thoughtful question.',
          'Read historical labels carefully. An investor shown from a previous edition is not automatically confirmed for the next edition. A profile also does not establish that a meeting is available. Where your pass includes a meeting service, follow its instructions and wait for a request to be accepted before treating it as scheduled.',
        ],
      },
      {
        id: 'organize-your-visit',
        title: 'Organize the Practical Details',
        paragraphs: [
          'Confirm the date, venue and local time zone. Plan your journey using the event’s venue information and allow time to find your way around. Check any arrival or registration instructions supplied for your participation.',
          'If accessibility support would help you attend, contact the team with the event name and the practical assistance you need. Coordinate with colleagues about who is attending, who holds the booking information and how you will keep in touch during the day.',
        ],
      },
      {
        id: 'make-a-flexible-plan',
        title: 'Keep Your Plan Useful and Flexible',
        paragraphs: [
          'Choose the sessions you most want to hear and leave space between commitments. Prepare a concise company introduction and a simple way to record relevant conversations. Recheck programme details before your visit because schedules and participation can change.',
          'During conversations, clarify any next step before moving on. Ask whether the other person would welcome a follow-up and what information would be useful. A short note made while the exchange is fresh can help you follow through accurately afterwards.',
        ],
        items: ['Participation route and ticket inclusions checked.', 'Company introduction and relevant questions prepared.', 'Programme, venue and travel arrangements reviewed.', 'Meeting requests distinguished from accepted appointments.', 'A simple method ready for recording promised follow-up.'],
      },
    ],
    action: { label: 'Explore Startup Passes', href: '/events/vsw27/registration/', description: 'Compare participation options for Venture Summit West before planning your visit.' },
  },
  {
    slug: 'follow-up',
    title: 'Follow Up After the Summit',
    description: 'Turn a relevant conversation into a clear, thoughtful next step.',
    intro: 'A useful follow-up makes it easy for someone to recognize the conversation and understand what you are asking. Start with what you actually discussed, follow through on your commitments and respect the other person’s preferences.',
    publisher: 'youngStartup Ventures',
    publishedAt: '2026-12-07',
    sections: [
      {
        id: 'capture-the-context',
        title: 'Capture the Context While It Is Fresh',
        paragraphs: [
          'Review your notes after the summit. Record the person’s name, the event, the topic you discussed and any next step you agreed. Separate a promised action from an idea you would merely like to explore.',
          'Check names, organizations and contact details before writing. If a colleague will follow up, share the relevant context and agree who owns the response. One coordinated message is easier to understand than several disconnected approaches from the same company.',
        ],
      },
      {
        id: 'write-a-specific-message',
        title: 'Write a Short, Specific Message',
        paragraphs: [
          'Identify where you met and mention something concrete from the conversation. Deliver any information you promised, then suggest one clear next step if appropriate. A recipient should not need to reconstruct the exchange or search a long message to find the request.',
          'Use the fictional example below as a structure, not as a message to send unchanged. The detail should come from your own conversation and any permission to continue it.',
        ],
        example: {
          title: 'A Fictional Follow-Up',
          text: 'Subject: The inventory workflow we discussed at the summit. Hi Alex, thank you for our conversation about store operations. You asked how our daily task list handles short-dated stock; here is the overview I promised. If it would be useful, I can arrange a brief product walkthrough. Best, Sam.',
        },
      },
      {
        id: 'deliver-what-you-promised',
        title: 'Send the Information You Agreed to Share',
        paragraphs: [
          'Check that the material answers the actual question. Use a working link, an understandable file name and an appropriate level of detail. If the recipient asked for a short overview, do not replace it with an unrelated collection of attachments.',
          'Review what you are sharing with the relevant people in your company. If you cannot deliver something when expected, explain the change and propose a realistic next step. Do not imply that another person has agreed to an introduction unless they have.',
        ],
      },
      {
        id: 'respect-the-recipient',
        title: 'Respect the Recipient’s Preferences',
        paragraphs: [
          'Use the contact method the person offered or the event service available to you. A contact exchange is not permission to add someone to an unrelated marketing list. Keep the follow-up connected to the purpose of the conversation.',
          'If there is no response, avoid a stream of repeated messages. Consider whether a brief reminder adds useful context. Respect a decline or a request not to be contacted, and keep your records consistent with that preference.',
        ],
      },
      {
        id: 'record-the-next-step',
        title: 'Keep a Simple Record and Learn From the Experience',
        paragraphs: [
          'Track what you sent, who is responsible and whether a further action was agreed. A meeting request, an accepted appointment, a completed conversation and a business outcome are different stages. Record the stage that actually happened.',
          'Reflect on which conversations were relevant and what helped them become useful. Update your company introduction or event plan based on that experience. Those observations can help you approach the next summit with a clearer purpose and a more practical follow-up process.',
        ],
        items: ['The message identifies the real conversation.', 'Promised information is included and links work.', 'One useful next step is clear.', 'The recipient’s preferences are respected.', 'Ownership and agreed actions are recorded.'],
      },
    ],
    action: { label: 'Explore Your Next Summit', href: '/summits/', description: 'Find an event and participation route that fit your startup’s next conversations.' },
  },
];

export function getResourceBySlug(slug: string | undefined): ResourceGuide | undefined {
  return resources.find((resource) => resource.slug === slug);
}

export function resourceWordCount(resource: ResourceGuide): number {
  const text = [
    resource.title,
    resource.intro,
    ...resource.sections.flatMap((section) => [section.title, ...section.paragraphs, ...(section.items ?? []), section.example?.title ?? '', section.example?.text ?? '']),
  ].join(' ').trim();
  return text ? text.split(/\s+/u).length : 0;
}

export function resourceReadingMinutes(resource: ResourceGuide): number {
  return Math.max(1, Math.ceil(resourceWordCount(resource) / 200));
}
