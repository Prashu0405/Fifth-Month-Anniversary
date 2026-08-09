/* =========================================
   FIFTH MONTH ANNIVERSARY WEBSITE
========================================= */


/* =========================================
   GET ELEMENTS
========================================= */


const music =
    document.getElementById("backgroundMusic");


const startButton =
    document.getElementById("startButton");


const homePage =
    document.getElementById("home");


const lettersPage =
    document.getElementById("letters");


const envelope =
    document.getElementById("envelope");


const envelopeText =
    document.getElementById("envelopeText");


const letterCards =
    document.getElementById("letterCards");


const letterModal =
    document.getElementById("letterModal");


const closeModal =
    document.getElementById("closeModal");


const modalLabel =
    document.getElementById("modalLabel");


const modalTitle =
    document.getElementById("modalTitle");


const modalText =
    document.getElementById("modalText");


const restartButton =
    document.getElementById("restartButton");


/* =========================================
   ALL PAGES
========================================= */


const pages = {

    home:
        document.getElementById("home"),

    letters:
        document.getElementById("letters"),

    memories:
        document.getElementById("memories"),

    future:
        document.getElementById("future"),

    final:
        document.getElementById("final")

};


/* =========================================
   PAGE SWITCH FUNCTION
========================================= */


function showPage(pageName) {


    Object.values(pages).forEach(
        function(page) {

            if (page) {

                page.classList.add("hidden");

            }

        }
    );


    if (pages[pageName]) {

        pages[pageName].classList.remove(
            "hidden"
        );

    }

}


/* =========================================
   START WEBSITE
========================================= */


startButton.addEventListener(
    "click",
    function() {


        /* START MUSIC */

        music.play().catch(
            function(error) {

                console.log(
                    "Music could not autoplay:",
                    error
                );

            }
        );


        /* GO TO PAGE 2 */

        showPage("letters");


    }
);


/* =========================================
   ENVELOPE
========================================= */


envelope.addEventListener(
    "click",
    function() {


        envelope.classList.add("open");


        envelopeText.textContent =
            "Choose a letter... each one holds a little piece of my heart ♡";


        setTimeout(
            function() {

                letterCards.classList.remove(
                    "hidden"
                );

            },
            700
        );


    }
);


/* =========================================
   LETTER CONTENT
========================================= */


const letters = [


    {

        label:
            "THE BEGINNING",

        title:
            "The Beginning",

        text:
`Sometimes I think about how a simple beginning can slowly become something so special.

Five months may sound like a small amount of time, but somehow we have collected so many conversations, laughs, memories and little moments together.

And honestly, I'm really grateful that our story became our story.`

    },


    {

        label:
            "WHAT YOU MEAN TO ME",

        title:
            "What You Mean To Me",

        text:
`You have become one of those people who can make an ordinary day feel a little more special.

It isn't always about big things.

Sometimes it is just a conversation, a silly moment, a random laugh, or simply knowing that you're there.

Those little things mean more than I can properly explain.`

    },


    {

        label:
            "OUR LITTLE MOMENTS",

        title:
            "Our Little Moments",

        text:
`I don't want to remember only the big moments.

I want to remember the tiny ones too.

The random conversations.

The stupid jokes.

The unexpected laughs.

The little smiles.

The moments that seemed ordinary at the time but became special simply because they were ours.`

    },


    {

        label:
            "FIVE BEAUTIFUL MONTHS",

        title:
            "Five Beautiful Months",

        text:
`Five months.

Five months of learning more about each other.

Five months of creating memories.

Five months of discovering new little things to appreciate.

And if these five months have taught me anything, it is that time feels different when you're spending it with someone who matters.`

    },


    {

        label:
            "THE DAYS AHEAD",

        title:
            "The Days Ahead",

        text:
`There are still so many days ahead.

More conversations.

More laughs.

More memories.

More places to see.

More silly moments.

More chapters that haven't been written yet.

And I hope we get to fill those pages with memories even more beautiful than the ones we've already created.`

    },


    {

        label:
            "ONE LAST THING",

        title:
            "One Last Thing...",

        text:
`Pari Babyyy,

Happy 5th Month Anniversary.

Thank you for being part of these beautiful five months.

I don't know what every future chapter will look like, but I know that this chapter will always be special to me.

Today I just want you to know that I'm really happy that our story exists.

Here's to our memories so far...

and to all the beautiful moments still waiting for us. ♡`

    }


];


/* =========================================
   LETTER BUTTONS
========================================= */


letterCards
    .querySelectorAll(".letter-card")
    .forEach(
        function(card) {


            card.addEventListener(
                "click",
                function() {


                    const index =
                        Number(
                            card.dataset.letter
                        );


                    const letter =
                        letters[index];


                    modalLabel.textContent =
                        letter.label;


                    modalTitle.textContent =
                        letter.title;


                    modalText.textContent =
                        letter.text;


                    letterModal.classList.remove(
                        "hidden"
                    );


                }
            );


        }
    );


/* =========================================
   CLOSE LETTER
========================================= */


closeModal.addEventListener(
    "click",
    function() {

        letterModal.classList.add(
            "hidden"
        );

    }
);


/* =========================================
   CLOSE WHEN CLICKING OUTSIDE
========================================= */


letterModal.addEventListener(
    "click",
    function(event) {


        if (
            event.target ===
            letterModal
        ) {

            letterModal.classList.add(
                "hidden"
            );

        }


    }
);


/* =========================================
   NEXT PAGE BUTTONS
========================================= */


document
    .querySelectorAll(".next-button")
    .forEach(
        function(button) {


            button.addEventListener(
                "click",
                function() {


                    const nextPage =
                        button.dataset.next;


                    if (nextPage) {

                        showPage(nextPage);

                    }


                }
            );


        }
    );


/* =========================================
   RESTART
========================================= */


restartButton.addEventListener(
    "click",
    function() {


        showPage("home");


        window.scrollTo(
            0,
            0
        );


    }
);