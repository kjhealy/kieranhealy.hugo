---
title: Resources
description: Some useful tools and bits of software
type: resources
outputs: [html]

# Items in this section are listed on the Resources page but do not get
# pages of their own. Subsections (e.g. emacs-starter-kit) are unaffected.
cascade:
  - target:
      kind: page
    build:
      render: never
      list: local

# Headings and groups, in display order. Each item names its group in its
# front matter, and is ordered within the group by weight.
sections:
  - title: Show and Tell
    groups:
      - id: show
  - title: Make and Do
    groups:
      - id: make
  - title: R Packages
    groups:
      - id: gss
        title: The GSS
        intro: Two packages for the [General Social Survey](https://gss.norc.org), the Hubble Telescope of American Social Science.
        thumbnails: true
      - id: nyc
        title: NYC Packages
        intro: Packages I've been writing for my own benefit to support an ongoing project, but that might be of interest to others too.
        thumbnails: true
      - id: other
        title: Other
        thumbnails: true
  - title: Typographic Niceties
    groups:
      - id: typography
---

*This page has links to configuration files, R packages, templates, and a few other things that might be of use to people who want to write (and give talks about) well-formatted social science papers using plain text tools.*

<figure><img src="/files/misc/workflow-wide-quarto.png" alt="Diagram of a plain-text research workflow">
    <figcaption>The Sausage Factory</figcaption>
</figure>
