
// =====================================
// MYVERSE STORY DATABASE
// =====================================

const initialStories = [
    {
    id: "where-dreams-bloom",
    title: "Where Dreams Bloom",
    author: "Maeve",
    cover: "https://images.unsplash.com/photo-1511497584788-876760111969?w=600",
    category: "FEATURED STORY",

    synopsis:
        "A story about dreams, friendship, love, and the unexpected moments that change our lives.",

    genres: ["Romance", "Drama", "Slice of Life"],

    likes: 120,
    views: 2500,

    seasons: [],

    episodes: [
    {
        id: "dreams-ep1",
        title: "Chapter 01 — The Beginning",
        date: "08 Dec 2026",
        thumbnail: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",

        slides: [
            {
                type: "narrative",
                content: `WHERE DREAMS BLOOM

Chapter 01 — The Beginning

Some people believe dreams only exist while sleeping.

Maeve never believed that.

She believed dreams could walk beside you, smile at you, and then disappear before you even realized they had changed your life.`
            },

            {
                type: "chat",
                platform: "Messages",
                messages: [
                    {
                        sender: "Aiden",
                        text: "You're late again."
                    },
                    {
                        sender: "Maeve",
                        text: "I'm literally two minutes away."
                    },
                    {
                        sender: "Aiden",
                        text: "That's what you said fifteen minutes ago."
                    }
                ]
            },

            {
                type: "narrative",
                content: `Maeve smiled at the screen before slipping her phone back into her pocket.

Little did she know...

Today would change everything.`
            }
        ]
    }
]
},

    {
        id: "the-moon",
        title: "The Moon",
        author: "Luna",
        cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23",
        category: "FEATURED STORY",

        synopsis:
            "Discover a mysterious journey beneath the moonlit sky.",

        genres: ["Fantasy"],

        likes: 0,
        views: 0,

        seasons: [],
        episodes: []
     },

    


{
    id: "the-garden-of-forgotten-things",
    title: "The Garden of Forgotten Things",
    author: "Elowen",
    cover: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
    category: "ONGOING",
    status: "Ongoing",
    rating: "16+",

    synopsis: "Elara Voss discovers a mysterious garden behind her university library, where forgotten memories hold secrets about her past.",

    genres: ["Fantasy", "Mystery", "Dark Academia", "Psychological"],
    likes: 0,
    views: 0,
    seasons: [],

    episodes: [
        {
            id: "garden-ep1",
            title: "Chapter 01 — The Door Behind the Library",
            date: "06 Dec 2026",
            thumbnail: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",

            slides: [


        {
            type: "narrative",
            content: `THE GARDEN OF FORGOTTEN THINGS

Chapter 01 — The Door Behind the Library

The first time Elara Voss saw the door, it was raining.

Not the pretty kind of rain people wrote poetry about. It was the cold, unpleasant kind that soaked through her coat and made the old university buildings look even more miserable than usual.

She had been looking for a book.

A very specific book, actually.

The university library had closed twenty minutes ago, but Elara was still standing between the shelves on the third floor, holding a flashlight in one hand and a list of references in the other.`
        },

        {
            type: "narrative",
            content: `"Please tell me you're not planning to sleep here."

Elara nearly dropped her flashlight.

She turned around.

A boy stood at the end of the aisle, leaning against a bookshelf. Black coat. Messy hair. A book tucked beneath his arm.

Adrian Vale.

Of course.`
        },

        {
            type: "chat",
            platform: "Library Conversation",
            messages: [
                {
                    sender: "Elara",
                    text: "Do you always appear out of nowhere?"
                },
                {
                    sender: "Adrian",
                    text: "Only when someone is trespassing."
                },
                {
                    sender: "Elara",
                    text: "I'm studying."
                },
                {
                    sender: "Adrian",
                    text: "At eleven forty-seven at night?"
                },
                {
                    sender: "Elara",
                    text: "Some people have responsibilities."
                },
                {
                    sender: "Adrian",
                    text: "Some people have terrible sleeping schedules."
                }
            ]
        },

        {
            type: "narrative",
            content: `Elara rolled her eyes and returned to the shelf.

"Good night, Adrian."

"You're looking for something?"

"No."

"Interesting. Because you've been staring at the same shelf for ten minutes."

She hated that he was observant.

"I lost a reference book."

"Which one?"

Elara showed him the title written on her notebook.

Adrian's expression changed.

Only for a second.

But she noticed.

"What's wrong?"

"Nothing."

"You're a terrible liar."

He looked toward the window.

Then he said something that made absolutely no sense.

"Don't go behind the library tonight."

Elara frowned.

"Why?"

"Just don't."

And before she could ask anything else, Adrian walked away.`
        },

        {
            type: "pov",
            character: "Elara Voss",
            content: `11:58 PM

ELARA'S NOTES

- Find the missing reference book.
- Finish the history assignment.
- Buy coffee tomorrow.
- Figure out why Adrian Vale is acting weird.`
        },

        {
            type: "narrative",
            content: `The rain grew heavier.

Elara eventually gave up looking for the book and headed downstairs.

The main entrance was locked, so she used the side exit near the old archives.

That was when she heard it.

A bell.

One single chime.

She stopped walking.

There was no bell tower on that side of the building.

Another chime followed.

This time, it sounded closer.

Elara turned toward the narrow passage behind the library.

She had walked past it hundreds of times.

It was usually blocked by overgrown bushes and an old iron fence.

Tonight, however, there was a door.

A tall wooden door covered in ivy.

And beside it, a small brass plate.

THE GARDEN OF FORGOTTEN THINGS.`
        },

        {
            type: "narrative",
            content: `Elara stared.

"That's new."

She approached slowly.

The door wasn't locked.

There was a small envelope on the ground.

Her name was written across it.

ELARA VOSS.

Her fingers went cold.

She opened it.

Inside was a photograph.

A little girl standing in front of the exact same door.

The girl was wearing a yellow dress and holding a stuffed rabbit.

On the back of the photograph, someone had written:

You promised you would never come back.

Elara turned the photograph over again.

The little girl looked familiar.

Too familiar.

It was her.

A version of her that she couldn't remember.

Then her phone vibrated.`
        },

        {
            type: "chat",
            platform: "Unknown Number",
            messages: [
                {
                    sender: "Unknown",
                    text: "You found the door."
                },
                {
                    sender: "Elara",
                    text: "Who is this?"
                },
                {
                    sender: "Unknown",
                    text: "Leave. Now."
                },
                {
                    sender: "Elara",
                    text: "How do you know where I am?"
                },
                {
                    sender: "Unknown",
                    text: "Because I'm standing behind you."
                }
            ]
        },

        {
            type: "narrative",
            content: `Elara stopped breathing.

Slowly, she turned around.

There was nobody there.

Only the rain.

And the sound of a second bell.

When she looked back at the door, it was already open.

Beyond it stood a garden filled with white flowers.

And at the very end of the path, someone was waiting.

Someone who looked exactly like her.

END OF CHAPTER 01.`
        }

    ]
},


        {
            id: "garden-ep2",
            title: "Chapter 02 — The Boy Who Remembered",
            date: "07 Dec 2026",
            thumbnail: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",

            content: `
THE GARDEN OF FORGOTTEN THINGS
Chapter 02 — The Boy Who Remembered

Elara did not enter the garden.

At least, that was what she told herself afterward.

She ran.

She ran until the library disappeared behind her, until the rain blurred the streetlights, until her lungs burned.

When she finally reached her apartment, she locked the door twice.

Then she checked her phone.

No new messages.

No unknown number.

No photograph.

Nothing.

For a moment, she wondered if she had imagined everything.

Until she opened her notebook.

The photograph was there.

And beneath it, written in handwriting she didn't recognize, were five words.

HE REMEMBERS WHAT YOU FORGOT.

---

The next morning, Adrian was waiting outside her lecture hall.

Elara almost walked past him.

"You're avoiding me," he said.

"You're imagining things."

"Are you?"

She stopped.

"Did you know about the garden?"

Adrian's expression went still.

That was answer enough.

"Who was the girl?" Elara asked.

He looked at her for a long moment.

Then he said, quietly:

"Someone who disappeared twelve years ago."

Elara swallowed.

"Who?"

Adrian stepped closer.

"You."

END OF CHAPTER 02.
            `,

            link: "#"
        },

        {
            id: "garden-ep3",
            title: "Chapter 03 — A Name in the Archive",
            date: "08 Dec 2026",
            thumbnail: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600",

            content: `
THE GARDEN OF FORGOTTEN THINGS
Chapter 03 — A Name in the Archive

"That's impossible."

Elara said it three times.

Adrian didn't argue.

He simply placed an old newspaper clipping on the table between them.

The headline was faded.

LOCAL CHILD REPORTED MISSING — SEARCH CONTINUES.

Below it was a photograph.

A little girl in a yellow dress.

Elara.

The date was twelve years ago.

"I was never missing," she whispered.

Adrian looked down.

"That's what everyone believes."

"Everyone?"

"Your parents. Your professors. The people who knew you."

"Then why do you remember?"

For the first time, Adrian looked frightened.

"Because I was there."

---

They spent the afternoon in the university archives.

The records were incomplete.

Several pages had been removed from the old newspaper collection. A photograph had been cut out of a yearbook. Even Elara's childhood school registration contained a strange blank space where her name should have been.

Then Elias Thorne appeared.

He was the archive assistant, a quiet student who seemed to know every locked cabinet in the building.

"You shouldn't be searching for her," he said.

Elara turned.

"For who?"

Elias placed a small key on the table.

"For the girl in the garden."

Adrian stood up immediately.

"Where did you get that?"

Elias smiled without answering.

Then he looked directly at Elara.

"She has been waiting for you."

END OF CHAPTER 03.
            `,

            link: "#"
        },

        {
            id: "garden-ep4",
            title: "Chapter 04 — The Garden Knows Your Name",
            date: "09 Dec 2026",
            thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",

            content: `
THE GARDEN OF FORGOTTEN THINGS
Chapter 04 — The Garden Knows Your Name

The key was warm.

That was the first thing Elara noticed.

The second was that it fit the lock.

She stood before the wooden door again, with Adrian beside her and Elias several steps behind.

"Once we go inside," Adrian said, "you have to promise me something."

"What?"

"If you see someone you recognize, don't follow them."

Elara stared at him.

"You're asking me to walk into a mysterious garden and ignore people I know?"

"I'm asking you to stay alive."

The door opened.

The garden was different this time.

The white flowers had turned dark blue. The stone path was wet, although it hadn't rained. Small glass bottles hung from the trees, each containing a folded piece of paper.

Names.

Hundreds of names.

Elara reached for one.

Adrian caught her wrist.

"Don't."

But it was too late.

The bottle opened.

A whisper escaped.

"Elara."

She looked up.

At the end of the path stood the little girl in the yellow dress.

Her face was identical.

Her eyes were not.

"You're late," the girl said.

Elara stepped forward.

Adrian tightened his grip.

"Elara, don't."

The little girl smiled.

"Ask him what happened twelve years ago."

Elara turned toward Adrian.

His face had gone pale.

"What happened?" she asked.

He didn't answer.

Instead, the garden bells began to ring.

One.

Two.

Three.

And somewhere behind them, Elias whispered:

"Oh no."

Every bottle in the trees shattered at once.

The little girl disappeared.

A new name appeared on the brass plate beside the door.

ADRIAN VALE.

END OF CHAPTER 04.
            `,

            link: "#"
        }
    ]
}

];




// =====================================
// GET ALL STORIES
// =====================================



function getMYVERSEStories() {

    let savedStories = JSON.parse(
        localStorage.getItem("MYVERSEStories") || "[]"
    );

    const stories = initialStories.map(defaultStory => {

        const savedStory = savedStories.find(
            item => item.id === defaultStory.id
        );

        if (!savedStory) {
            return defaultStory;
        }

        return {
            ...savedStory,
            ...defaultStory,

            likes: savedStory.likes ?? defaultStory.likes,
            views: savedStory.views ?? defaultStory.views
        };
    });

    localStorage.setItem(
        "MYVERSEStories",
        JSON.stringify(stories)
    );

    return stories;
}



