---
title: "The Plain Person's PDF (and ePub)"
date: 2026-12-30T11:55:20-05:00
categories: [Books,Sociology,Technology,R,Software]
mathjax: false
image: pdf-3.png
---

December somewhat unexpectedly got taken over by writing up a fully-revised and much-expanded [*The Plain Person's Guide to Plain-Text Social Science*](https://plain-text.co). As [noted earlier](https://kieranhealy.org/blog/archives/2026/12/22/the-plain-persons-guide-to-plain-text-social-science/), this started life as lecture notes, slides, and various talks. I resolved to write them up because I thought people might find them useful, and also because it would allow me to assign the chapters the next time I teach it, freeing up seminar time for something a bit more hands-on and interactive. 

This led naturally to thinking about how to distribute it. Because I already had a fairly developed pipeline in place from writing the second edition of [*Data Visualization*](https://socviz.co), based on [Quarto](https://quarto.org), I knew I could get pretty good output in a variety of formats. I decided not to pitch it to a regular press, as I'm supposed to be writing a different book altogether at the moment and don't want to wander further off track. When I put the website up, I immediately got requests (mostly polite ones!) for versions in various other formats: PDF, ePub, and (best of all) [Org](https://orgmode.org). A nerd after my own heart there. 

Over the past week I decided to make PDF and ePub versions available together for $24.95 (for both), while keeping the website freely available. My goal here isn't to make a vast fortune or anything. Mostly it was to see how a direct-sales model works these days, while minimizing the management required on my part. The answer so far seems to be, "Pretty smoothly". I did go slightly over and above what was strictly required by buying a block of ISBNs from Bowker Publishing Services. That lets me associate a number with both the PDF and ePub, and leaves open having the same one (modulo the last two digits) for a print copy if I ever decide to do it. Which I probably won't, as the costs for color printing are high, and while not requiring it, the book would look better in color. 

The PDF is laid out as an 8 by 10 page with wide margins used for notes, pointers, and some illustrations. It's like the *Data Visualization* book, in that it has a broadly Tufte-style page layout (though not with that typography). 

{{% figure class="full-width" src="pdf-1.png" alt="Two-page spread from Chapter 2 of the PDF, with a main text column and wide outer margins. The left page has a black-and-white photograph of two operators at an IBM System/360 mainframe installation. In the right margin are a color advertisement for the Bryant Model 2 Disc File, a cabinet-sized hard disk from the 1960s, and a cutaway view of its platters." caption="" %}}

Chapter Two of the book has quite a few photographs as illustrations, mostly showing aspects of the history of information storage and filing systems as they moved from ledgers and log books to modern file storage. 

{{% figure class="full-width" src="pdf-2.png" alt="Two-page spread from Chapter 8 of the PDF, on getting data into R. The pages are mostly text, with short R code blocks on a gray background. Section cross-references and brief notes are set in small type in the wide outer margins." caption="" %}}

Most of the other chapters just have text and code, though there are quite a few illustrations. These were made either with [OmniGraffle](https://www.omnigroup.com/omnigraffle) or, in the case of the figures illustrating various split-apply-combine operations, with [the isotib package](https://kieranhealy.org/blog/archives/2026/12/24/the-isotib-package/) I described last week. 

{{% figure class="full-width" src="pdf-3.png" alt="Two-page spread from Chapter 6 of the PDF. On the left page, a diagram in yellow, white, and pink compares nested function calls with the same steps written as a pipeline. On the right page, a row of isometric tables in matching colors shows data being filtered, sorted, grouped, and mutated one step at a time." caption="" %}}

I was quite pleased with how these turned out. I tried to keep the color use consistent across the various diagrams and figures to lend a bit of continuity to things. The fact that OmniGraffle is scriptable (it exposes an API that allows you to drive the application and also work with its file format) made things easier when it came to harmonizing diagrams I'd made in various iterations. 

{{% figure class="full-width" src="pdf-4.png" alt="Two-page spread from Chapter 13 of the PDF, on parallel computing. The main column has text, R code, and printed output for processing sea-surface temperature files. In the left margin, a line drawing of a globe shows a grid of latitude and longitude, with one column of cells shaded blue to show them narrowing toward the pole." caption="" %}}

The main typeface for the book is, I think appropriately, [IBM Plex](https://www.ibm.com/plex/) in its serif and sans forms. IBM is no longer the company it once was, but I really couldn't use anything else given the topic. IBM Plex has a monospace variant but it's too wide for my page design. Instead, I used Breiger Mono, which is a custom variant of [Iosevka](https://typeof.net/Iosevka/) that I made. It's named for [Ron Breiger](https://sites.arizona.edu/breiger/), a former colleague of mine at the University of Arizona and all-round brilliant sociologist. 

In the past, I'd have used LaTeX to generate the PDF for a project like this. This time, again in the spirit of experimentation, I used [Typst](https://typst.app), which is the latest and thus far most plausible contender for a long-term replacement for LaTeX in many settings. It's not fully baked yet and, unsurprisingly, it can't yet compete with TeX/LaTeX's long, long history of development and edge-case accommodation. I don't need LaTeX's advanced mathematics typesetting, but I've stayed away from Typst for a while just because its table support was surprisingly poor. For this project, though, it worked very well. It produces accessible PDFs that are competitive with LaTeX's and does so *extremely fast*.

{{% figure class="full-width" src="pdf-5.png" alt="Two-page spread from Chapter 18 of the PDF. The left page is text with notes in the outer margin. The right page has two maps from a 1966 urban atlas, extending across the text column and margin. They show residential population density in New York as grids of red circles over a sepia topographic base, with the second a close-up around Central Park." caption="" %}}

As I've [also discussed before](https://kieranhealy.org/blog/archives/2026/03/09/using-quarto-to-write-a-book/), typesetting something to a properly professional standard is something that inevitably involves hand-tuning the results once the text is frozen. Algorithmic layout can get you a long way, but not to the kind of standard that a professional typesetter can manage. 

Meanwhile, for ePubs the whole situation is quite different. There, page layout is an entirely different business. Highly constrained in various ways, with no real guarantees about where anything will be in relation to anything else, or even what typeface you'll be using. 

{{% figure src="epub-2.jpg" alt="A Kindle lying on a green patterned quilt, showing a page from the ePub. At the top is a grayscale diagram of the Git commands that move work between the working folder, staging area, local repository, and remote repository. Text and a code block follow below." caption="" %}}

Quarto and Pandoc are happy to produce them, though, and the results are pretty good all things considered. They're no [*The Elements of Typographic Style*](https://en.wikipedia.org/wiki/The_Elements_of_Typographic_Style)[^bringhurst] but that's not what they're for.

[^bringhurst]: A book with a surprisingly narrow page layout that, while quite pleasing in itself, does basically invite you to repeatedly crack the spine of the book if you have a paperback edition rather than a properly [Smyth-sewn](https://en.wikipedia.org/wiki/Bookbinding) hardback.

{{% figure src="epub-3.jpg" alt="A Kindle lying on a green patterned quilt, showing a page from the ePub. Between two paragraphs of text, a grayscale diagram of isometric tables shows repeated calls to summarize() collapsing many small groups into a single table." caption="" %}}

The illustrations survive just fine on an e-ink screen, too, including the photos. 

I'm using [Payhip](https://payhip.com) to handle the sales side of things, and so far they seem good. I learned about them after I bought a copy of Bob Nystrom's [*Crafting Interpreters*](https://craftinginterpreters.com). Behind the scenes I had to set up a [Stripe](https://stripe.com) account and link it to the Payhip side, which all went smoothly. Next, I assume, comes the whole business of Movie Rights and the vexed question of who's going to play me on the big screen. 