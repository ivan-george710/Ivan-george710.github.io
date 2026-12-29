# Midnight silk

The earlier site used similar cream planes for the opening, the project index and each detail cover. Its small project capture came after two introductions. The portrait had almost the same visual weight as a project row. The redesign leads with Ivan, reveals the working software, then opens into daylight for venture decisions and leadership.

## Browser studies

Chrome studies at 1300 and 390 pixels, plus a scrolled view, are stored locally in `.ua/silk-ref`. The following references informed the composition.

- [Abhishek Jha](https://abhishekjha.me/) uses a window through a sculptural object and changes type scale dramatically on scroll. Use the fold as a continuous backdrop and set the two roles in contrasting cuts. The [2022 site](https://2022.abhishekjha.me/) timed out. [Lapa’s archived Jha entry](https://www.lapa.ninja/post/abhishekjha/) provided supplementary context, with the archive version unconfirmed.
- [Dennis Snellenberg](https://dennissnellenberg.com/) keeps the face clear above moving type and moves the role on narrow displays. Preserve the portrait’s focal point and give mobile its own reading order.
- [Linear](https://linear.app/) draws the eye from a compact introduction into a large dark interface. Give the selected MedRAG view the highest contrast, keep other views behind it and provide a full-resolution link. [Lapa’s Linear recording](https://www.lapa.ninja/video/post/linear-4/) was the fallback for the blocked gallery.
- [Aaron Poe](https://aaronpoeandco.com/) anchors identity and project metadata at opposite edges. The media did not resolve in the capture. Use this separation for photograph captions and role labels.
- [Awwwards](https://www.awwwards.com/) pairs an oversized title with a wide immersive image. Its [blue collection](https://www.awwwards.com/websites/blue/) suggests shifting tonal intensity between chapters. [Readymag](https://readymag.com/readymag/websites-of-the-year/) wraps monochrome editorial imagery in a vivid full-width surface. Use a quieter sapphire around natural-color photography.
- [Codrops’ Bodak case study](https://tympanus.net/codrops/2025/07/29/built-to-move-a-closer-look-at-the-animations-behind-eduard-bodaks-portfolio/) supplied a fallback for the browser challenge. Tie depth changes to the active surface and leave the surrounding page still. [Apple](https://www.apple.com/macbook-pro/) uses edge light on dark ground and aligns comparisons by measure.

## Composition studies

Local sketches in `.ua/study0.png` through `.ua/study2.png` compare opening and product layouts. Midnight Silk frames a compact upright portrait against a single flowing fold. Its strong silhouette works with a modest-resolution photograph and one WebP. Sapphire Studio reverses the portrait, aligns sans type to a grid and tilts the interface. Its perspective helps secondary screens but sacrifices primary text clarity. Editorial Founder uses pale space, an angled photograph and an enlarged interface crop. It gives the operations story room while making the opening less distinctive. The final sequence uses the first opening, the second exhibit and the third chapter’s lighter environment.

## System and motion

The base stylesheet owns typefaces, reset, layout and document text. `app/midnight.css` defines the material, interactive exhibits and environment-specific tokens. Midnight #010218 carries the opening, navy #010E35 anchors the technical pages, and porcelain #F2F4F8 carries the venture and reading surfaces. Sapphire #022962 and blue #084A96 inform reflected light and emphasized text. Instrument Serif supplies display and italic voices. DM Sans handles controls, evidence and the engineering case titles. The 1050, 850 and 700 px breakpoints adjust portrait size, navigation and reading order. The exhibit shares lightweight client components across the index and case routes.

The two headline links form the signature interaction. Focus or hover Operator to reveal the speaking photograph, then follow the link to the operations chapter. Engineer returns to the portrait and links to the engineering work. Both links navigate immediately on touch. A CSS mask reveals each headline line. GSAP coordinates entrance offsets, desktop portrait travel and one-time photographic reveals. The silk layer slowly scales over 16 seconds. Native scrolling drives the benchmark bars and exhibit entrances where supported. The four retrieval methods tie on the challenge set. The historical comparison labels the experimental profile beside its measurement.

The selected screenshot comes forward while two alternatives recede in perspective. Selecting the front plane opens the full image. ARC frames open separately. Conceptual walkthrough controls change fictional examples locally. Native view transitions are progressive enhancements on document navigation. Reduced motion removes timed reveals and ambient motion, and GSAP reverts its media context. All diagrams and navigation remain available.

## Review history

First pass exposed a headline descender collision, cramped phone controls and an ambiguous smoke-test selector. The second inspection exposed excessive space after the ARC stack, indistinguishable case covers and a need for clearer timeline markers. The revised layout uses wider headline leading, a compact phone grouping, distinct engineering and venture covers, chapter markers and inline walkthroughs. Before views, both review passes and final captures live under `.ua/silk-before`, `.ua/pass1`, `.ua/pass2`, `.ua/silk-after` and `.ua/final-scenes`.
