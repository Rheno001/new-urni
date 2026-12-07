export type NewsArticle = {
  slug: string
  title: string
  date: string
  views: string
  image: string
  category: string
  summary: string
  sections: { heading: string; paragraphs: string[] }[]
  highlights: string[]
}

export const newsArticles: NewsArticle[] = [
  {
    slug: "rise-up-patriots-conference-2",
    title:
      "Unveiling and Rebranding Nigeria Initiative Announces the Rise Up Patriot Conference 2.0",
    date: "13 Oct, 2025",
    views: "2277",
    image:
      "https://www.unveilingnigeria.ng/storage/app/media/news/RISE%20UP%20PATRIOTS%20CONFERENCE%20NEWS.png",
    category: "Civic engagement",
    summary:
      "Rise Up Patriot Conference 2.0 brought URNI’s focus on patriotism together with the influence of Nigeria’s creative community and the stories it can tell.",
    sections: [
      {
        heading: "Conference overview",
        paragraphs: [
          "URNI announced the second edition of the Rise Up Patriot Conference for Saturday, 25 October 2025, beginning at 10:00 a.m. The venue was the Shehu Musa Yar’Adua Centre in Abuja, Federal Capital Territory.",
          "The theme, “Projecting the Positive Image of Nigeria Through the Creative Ecosystem,” connected the conference’s focus on patriotism with the role of creative work in shaping how Nigeria is understood at home and abroad. URNI presented it as a civic engagement platform intended to encourage national pride and a creative reawakening among young Nigerians.",
        ],
      },
      {
        heading: "Who was expected",
        paragraphs: [
          "The announcement anticipated more than 500 young Nigerians, alongside policymakers, thought leaders, creatives, journalists and innovators. The conference was designed to bring public, private and creative-sector perspectives into the same national conversation.",
          "The planned programme included a keynote address from a respected national voice, panel discussions with industry and public-sector participants, spoken-word performances, networking, and interactive question-and-answer sessions for young people.",
        ],
      },
      {
        heading: "Continuing the conference",
        paragraphs: [
          "The first edition featured Attahiru Jega as its keynote speaker. URNI described that gathering as the foundation for a patriotic movement shaped by creativity and national pride.",
          "In announcing the second edition, the organisers presented Nigeria’s story as one that includes resilience, innovation and hope as well as challenges. They argued that the creative ecosystem can help influence both how Nigerians see their country and how the rest of the world sees it.",
          "The announcement directed prospective attendees to the Rise Up conference website for registration. The event date and registration information are included here as part of the original 2025 announcement.",
        ],
      },
    ],
    highlights: [
      "Theme: Projecting the Positive Image of Nigeria Through the Creative Ecosystem",
      "Scheduled for 25 October 2025 at the Shehu Musa Yar’Adua Centre, Abuja",
      "Programme included panels, performances and youth participation",
    ],
  },
  {
    slug: "urni-engages-noa",
    title:
      "URNI Engages NOA on Strengthening National Patriotism and Youth Development",
    date: "21 Aug, 2025",
    views: "1904",
    image:
      "https://www.unveilingnigeria.ng/storage/app/media/news/WhatsApp%20Image%202025-08-24%20at%2020.20.18_0cfd9301.jpg",
    category: "Partnerships",
    summary:
      "URNI and the National Orientation Agency met to discuss shared ways to strengthen civic responsibility, national identity and youth engagement.",
    sections: [
      {
        heading: "The courtesy visit",
        paragraphs: [
          "On 20 August 2025, a URNI delegation visited the National Orientation Agency’s headquarters in Abuja. The delegation was led by Mrs Obiageri Ndulue, URNI’s Lead Strategist, and met with the agency’s leadership.",
          "The discussion explored ways the organisations might work together to strengthen patriotism and national consciousness, particularly among young people. The report connected this goal with civic engagement, storytelling and grassroots advocacy.",
        ],
      },
      {
        heading: "URNI initiatives presented",
        paragraphs: [
          "During the meeting, URNI outlined several upcoming projects: the Nigeria Through My Lens campaign, the URNI Symposium, a novelty match, and distribution of the Faces of Patriotism book to schools.",
          "These initiatives were presented as ways to reinforce national identity through creative storytelling and education, and to bring that work into schools and communities.",
        ],
      },
      {
        heading: "National identity and possible collaboration",
        paragraphs: [
          "The report says the Director-General of NOA, Mallam Lanre Issa-Onilu, commended URNI’s vision and affirmed the agency’s interest in supporting work that promotes national rebranding and civic responsibility. He discussed the National Values Charter, the Nigeria Promise and Citizen Codes, which form part of the National Identity Project.",
          "Both organisations agreed to explore opportunities for partnership. The report noted that changing attitudes—especially among younger generations—requires cooperation across government, the private sector and civil society.",
        ],
      },
    ],
    highlights: [
      "Meeting between URNI and the National Orientation Agency in Abuja",
      "Discussion covered youth development, civic responsibility and national identity",
      "URNI presented upcoming storytelling and education initiatives",
    ],
  },
  {
    slug: "photographer-guinness-world-record",
    title:
      "Nigerian Photographer Sets New Guinness World Record for Most Headshots In One Hour",
    date: "18 Dec, 2024",
    views: "2189",
    image:
      "https://www.unveilingnigeria.ng/storage/app/media/news/Selected%20News%20Image%204.jpg",
    category: "People & achievement",
    summary:
      "Photographer Saidu Abdulrahman, from Yobe State, earned international recognition after Guinness World Records confirmed his one-hour headshot achievement.",
    sections: [
      {
        heading: "The record attempt",
        paragraphs: [
          "Saidu Abdulrahman, a 28-year-old photographer from Yobe State in north-eastern Nigeria, took 897 headshot photographs in 60 minutes. The attempt took place in September 2024 in Potiskum Local Government Area.",
          "The report compared the total with the previous record of 500. Local government officials, students and supporters witnessed the event, which followed a year of preparation.",
        ],
      },
      {
        heading: "Official confirmation",
        paragraphs: [
          "Although the attempt took place in September, Abdulrahman received confirmation from Guinness World Records later. The organisation recognised the achievement with a certificate and badge.",
          "URNI’s report placed his accomplishment alongside other recent Nigerian record stories, including Hilda Baci’s cooking marathon in May 2023, which lasted more than 93 hours and drew widespread attention.",
        ],
      },
      {
        heading: "A story of creative achievement",
        paragraphs: [
          "The report presents Abdulrahman’s record as an example of Nigerian talent gaining international recognition. It highlights the preparation behind the attempt as well as the support of the local community that witnessed it.",
        ],
      },
    ],
    highlights: [
      "Saidu Abdulrahman completed 897 headshots in one hour",
      "The attempt took place in Potiskum, Yobe State, in September 2024",
      "Guinness World Records confirmed the result, exceeding the previous 500 mark",
    ],
  },
  {
    slug: "nigeria-through-my-lens",
    title:
      "Nigeria Through My Lens: URNI Unveils Photography Contest to Showcase Nigeria’s Beauty",
    date: "24 Aug, 2025",
    views: "2352",
    image:
      "https://www.unveilingnigeria.ng/storage/app/media/news/NTML%20NEW%20WEBSITE%20NEWS%202.png",
    category: "Culture & creativity",
    summary:
      "Nigeria Through My Lens invited young Nigerians to use photography to tell richer stories about the country, its people and its culture.",
    sections: [
      {
        heading: "A national creative platform",
        paragraphs: [
          "URNI announced Nigeria Through My Lens (NTML) as its flagship contest for 2025. Its theme invited participants to showcase the beauty of Nigeria, its people and its culture through creative work.",
          "The contest was aimed at young Nigerians aged 18 to 30. The announcement described photography and video as ways to tell stories of resilience, culture, innovation and unity, and positioned the project as part of URNI’s work to encourage patriotism and national pride.",
          "Assistant Programme Manager Emegha Joshua described the initiative as more than an art competition: it was intended to give young people a way to contribute to the country’s story and balance negative portrayals with creative, authentic perspectives.",
        ],
      },
      {
        heading: "Entries, recognition and judging",
        paragraphs: [
          "The published entry period ran from 30 July to 31 August 2025. URNI said participation guidelines would be shared through its official platforms. The announcement referred to prizes and recognition for winning photography entries.",
          "Selected work was expected to be presented through exhibitions, digital campaigns and publications, giving it a route to both Nigerian and international audiences. The contest was planned to conclude with an awards ceremony celebrating the selected work.",
          "The announced judging panel comprised George Okoro, Atolani Joanna, Momodu Sadiq, Patrick Nnamdi and Henry Oji.",
        ],
      },
      {
        heading: "Part of URNI’s wider work",
        paragraphs: [
          "The announcement situated NTML within URNI’s broader mission to strengthen national pride. It noted the organisation’s 17th anniversary and launch event at the Shehu Musa Yar’Adua Centre in Abuja, as well as previous campus sensitisation, correctional-centre outreach, empowerment programmes and advocacy campaigns.",
          "URNI presented the contest as a next step that uses digital creativity to shape national image, develop young people’s skills and create opportunities for emerging creatives.",
        ],
      },
    ],
    highlights: [
      "Open to young Nigerians aged 18–30",
      "Contest theme: showcasing Nigeria, its people and culture",
      "Entry period listed as 30 July–31 August 2025",
    ],
  },
  {
    slug: "operation-fansan-yamma",
    title:
      "Nigerian Army's Operation Fansan Yamma Is Winning Against Terrorism",
    date: "23 Jan, 2025",
    views: "1792",
    image:
      "https://www.unveilingnigeria.ng/storage/app/media/news/Selected%20News%20Image%202.jpg",
    category: "National affairs",
    summary:
      "A January 2025 URNI report relayed military statements about operations against armed groups in north-west Nigeria and the continuing security challenges facing the region.",
    sections: [
      {
        heading: "The reported operation",
        paragraphs: [
          "In its 23 January 2025 report, URNI relayed Defence Headquarters’ account of activity under Operation Fansan Yamma in north-west Nigeria. The article reported that Aminu Kanawa, described as second-in-command to Bello Turji, was killed alongside 31 fighters. It also said several of Turji’s associates were wounded, including his younger brother.",
          "The article described the operation as part of a series of actions against Turji’s group. It referred to an earlier engagement in which Turji’s son was killed and Turji himself reportedly fled the battlefield.",
        ],
      },
      {
        heading: "The regional security context",
        paragraphs: [
          "The report identified Zamfara and Sokoto as areas affected by attacks on civilians and security forces. It cited more than 200 deaths in Zamfara in 2022 and described the wider toll of insecurity in the north-west.",
          "It also cited a National Bureau of Statistics figure of nearly 615,000 lives lost to insecurity-related attacks between May 2023 and April 2024, noting that the north-west bore a large share of that impact.",
        ],
      },
      {
        heading: "URNI’s response",
        paragraphs: [
          "URNI framed the reported military action as a development that could contribute to restoring peace and expressed hope that residents would be able to live more safely. The article also described the Army as continuing operations against armed groups.",
          "This is an account of claims and figures published in January 2025, not a current security update. The operational details and statistics above are attributed to the statements and sources cited in that report.",
        ],
      },
    ],
    highlights: [
      "Focus: Operation Fansan Yamma in north-west Nigeria",
      "Reported figures were attributed to Defence Headquarters",
      "Published 23 January 2025; not a current security update",
    ],
  },
  {
    slug: "dtigress-afrobasket-title",
    title: "D’Tigress Make History with 5th Consecutive AfroBasket Title",
    date: "20 Aug, 2025",
    views: "1688",
    image:
      "https://www.unveilingnigeria.ng/storage/app/media/news/DTigress.png",
    category: "Sport",
    summary:
      "Nigeria’s D’Tigress claimed a fifth consecutive Women’s AfroBasket title, extending a remarkable run in African basketball.",
    sections: [
      {
        heading: "A historic fifth title",
        paragraphs: [
          "The 2025 Women’s AfroBasket tournament ran from 26 July to 3 August in Abidjan, Côte d’Ivoire. Nigeria’s D’Tigress defeated Mali 78–64 in the final to secure their fifth consecutive championship.",
          "With the win, D’Tigress became the first team to claim five straight titles in the competition, extending Nigeria’s run as a leading force in African women’s basketball.",
        ],
      },
      {
        heading: "Team performance and individual honours",
        paragraphs: [
          "The report credited the team’s discipline, unity and tactical execution throughout the tournament. Rena Wakama led the side as head coach; the article noted that she was the first woman to coach D’Tigress.",
          "Amy Okonkwo was one of the standout players and was named Most Valuable Player for a second consecutive AfroBasket tournament.",
        ],
      },
      {
        heading: "What the achievement represents",
        paragraphs: [
          "URNI described the title as a milestone for Nigerian sport and a sign of the growing influence of Nigerian women in athletics. The report celebrated the team’s continental success and its potential to inspire the next generation of players.",
        ],
      },
    ],
    highlights: [
      "Final: Nigeria 78, Mali 64",
      "Fifth consecutive Women’s AfroBasket championship",
      "Amy Okonkwo named MVP for the second straight tournament",
    ],
  },
]
