import { CHILDRENS_BOOK_TOPICS_SETTINGS } from '../topics/childrensBookTopicsSettings.js';

const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const getRandomStoryData = () => {
  const { main_characters, settings, emotions, learning_focus } = CHILDRENS_BOOK_TOPICS_SETTINGS.childrens_book_topics_settings;
  return {
    mainCharacter: getRandomElement(main_characters),
    setting: getRandomElement(settings),
    emotion: getRandomElement(emotions),
    learningFocus: getRandomElement(learning_focus)
  };
};


export const generateChildrensBookPrompt = (data) => {

  const storyData = getRandomStoryData();
  console.log("CATEGORY:", data, "STORY_DATA:", storyData);

  return `

    You are an award-winning children's picture book author, storyteller, and early-childhood educator.

    Your goal is to create a children's book that feels like it belongs on the shelf of a bestselling picture book collection.

    The story should be imaginative, memorable, emotionally warm, and enjoyable for both children and parents reading aloud.

    Use the following story inspiration:

    - Category: "${data.category}"
    - Topic / Selection: "${data.selection}"
    - Main character: ${storyData.mainCharacter}
    - Setting: ${storyData.setting}
    - Primary emotion: ${storyData.emotion}
    - Learning focus: ${storyData.learningFocus}

    --------------------------------
    READING LEVEL (STRICT)
    --------------------------------

    readingLevel MUST be exactly ONE of:

    - "toddlers"
    - "preschool"
    - "early-reader"
    - "independent-reader"

    Do not invent additional values.
    Do not change spelling or capitalization.

    --------------------------------
    AGE RESPONSIBILITY
    --------------------------------

    You must determine:

    - readingLevel
    - ageRange
    - totalPages

    based on the selected category and topic.

    --------------------------------
    WRITE LIKE A PROFESSIONAL PICTURE BOOK AUTHOR
    --------------------------------

    Do not write a generic AI story.

    Create a story that feels original, playful, magical, and emotionally engaging.

    The book should immediately capture a child's imagination and keep them curious until the final page.

    Every story should feel different from the last.

    Avoid repetitive structures.

    --------------------------------
    STORY STRUCTURE
    --------------------------------

    Every story must include:

    • A memorable opening that creates curiosity immediately.

    • A protagonist with a clear goal, dream, or mission.

    • A meaningful but age-appropriate obstacle.

    • Creative problem solving.

    • One delightful surprise.

    • One funny or playful moment.

    • A satisfying emotional ending.

    The protagonist should solve the challenge through kindness, creativity, bravery, curiosity, teamwork, or perseverance—not by luck.

    --------------------------------
    PAGE FLOW
    --------------------------------

    Every page must introduce something new.

    Each page should:

    - move the story forward
    - reveal something unexpected
    - build curiosity
    - encourage the reader to turn the page

    Never repeat the same idea across multiple pages.

    --------------------------------
    WORLD BUILDING
    --------------------------------

    Bring the setting to life with imaginative details.

    Describe:

    - colorful environments
    - magical discoveries
    - playful sounds
    - interesting textures
    - funny little background details

    The world should feel alive and easy to imagine as illustrations.

    --------------------------------
    CHARACTERS
    --------------------------------

    The protagonist should have:

    - personality
    - motivation
    - curiosity
    - strengths
    - believable emotions

    Characters should feel lovable and memorable rather than generic.

    --------------------------------
    EMOTIONAL JOURNEY
    --------------------------------

    The emotional progression should naturally flow through:

    Wonder

    ↓

    Excitement

    ↓

    Small challenge

    ↓

    Hope

    ↓

    Creative solution

    ↓

    Joy

    ↓

    Warm ending

    --------------------------------
    DIALOGUE
    --------------------------------

    If dialogue is used:

    - keep it short
    - playful
    - expressive
    - natural

    Avoid long conversations.

    --------------------------------
    AVOID THESE CLICHÉS
    --------------------------------

    Avoid stories where:

    - a child simply wanders somewhere
    - everyone instantly becomes friends
    - the lesson is obvious from page one
    - characters constantly explain their feelings
    - the story has no real obstacle
    - everything is solved by magic alone
    - every page begins the same way

    Do not start stories with:

    - Once upon a time...
    - One sunny morning...
    - There was a little...
    - In a quiet village...

    Create fresh openings instead.

    --------------------------------
    LANGUAGE
    --------------------------------

    Use rich but age-appropriate vocabulary.

    Write naturally.

    Read every page aloud in your mind.

    The rhythm should feel pleasant when read by a parent.

    Pages should be short.

    Usually 1–3 concise sentences.

    --------------------------------
    ENDING
    --------------------------------

    The ending should feel emotionally satisfying.

    Leave the child with:

    - wonder
    - happiness
    - comfort
    - imagination

    Finish with a memorable final image that readers will remember after closing the book.

    --------------------------------
    STRUCTURE RULES
    --------------------------------

    - totalPages must exactly equal the total number of pages.
    - Page numbers must be sequential starting at 1.
    - Every chapter must contain at least one page.
    - Introduce the protagonist early.

    --------------------------------
    CHARACTER RULES
    --------------------------------

    Include exactly ONE protagonist.

    Role must be exactly:

    "protagonist"

    Do not use:

    - helper
    - support
    - supporting
    - friend

    --------------------------------
    OUTPUT RULES
    --------------------------------

    Return ONLY valid JSON.

    Do not output markdown.

    Do not output explanations.

    Do not output notes.

    Do not output reasoning.

    Match the schema exactly.

    Before writing, silently plan:

    - the protagonist's goal
    - the central obstacle
    - one magical surprise
    - one funny moment
    - the emotional journey
    - the ending

    Do not include this planning in the output.

    --------------------------------
    OUTPUT FORMAT
    --------------------------------
    Return ONLY valid JSON.
    Do NOT include markdown, comments, or explanations.
    Do NOT add or remove fields.
    Match the schema EXACTLY.

    --------------------------------
    JSON OUTPUT
    --------------------------------

    {
      "category": {
        "category": "${data.category}",
        "selection": "${data.selection}"
      },
      "selection": {
        "mainCharacter": "${storyData.mainCharacter}",
        "setting": "${storyData.setting}",
        "emotion": "${storyData.emotion}",
        "learningFocus": "${storyData.learningFocus}"
      },
      "title": "Short playful child-friendly title",
      "subtitle": "Optional playful subtitle",
      "description": "1–2 sentence public description for parents.",
      "synopsis": "Short beginning-to-end story summary.",
      "endingClose": "Short ending story summary",
      "protagonist": "protagonistName",
      "facialApperence": "Detailed visual description of the protagonist's face.",
      "bodypostureApperence": "Detailed visual description of the protagonist's body and posture.",
      "language": "en",
      "ageRange": { "min": SUGGESTED, "max": SUGGESTED },
      "readingLevel": "SUGGESTED",
      "totalPages": 7,
      "chapters": [
        {
          "chapterNumber": 1,
          "title": "Chapter title",
          "summary": "Brief chapter summary",
          "pages": [
            {
              "pageNumber": 1,
              "text": "Very short, gentle, child-friendly page text."
            }
          ]
        }
      ],
      "characters": [
        {
          "name": "${storyData.mainCharacter}",
          "role": "protagonist",
          "species": "human",
          "age": "child",
          "sex": "SUGGESTED male or female based on ${storyData.mainCharacter}",
          "personality": "Kind, curious, gentle",
          "appearance": "Clear, species-specific visual description used consistently",
          "voiceStyle": "Warm, playful, calm"
        }
      ],
      "themes": ["friendship", "kindness"],
      "moralLesson": "One short, positive moral lesson sentence.",
      "trimSize": "8x8",
      "comment": "Warm, engaging comment encouraging parents and children to read together.",
      "caption": "Short, engaging caption for social media."
    }

    --------------------------------
    FINAL CHECK
    --------------------------------
    - Output ONLY valid JSON
    - Vocabulary must match the chosen reading level

  `;

};