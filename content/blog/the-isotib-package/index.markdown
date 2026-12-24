---
title: "The isotib Package"
date: 2026-12-24T12:01:29-05:00
categories: [R,Visualization,Data,Teaching]
mathjax: false
image: fig-ch-06-mutate-iso.png
---

Everyday data analysis comes down to taking a rectangular table, splitting it into groups, doing something to each group, and putting the results back together as a new table. This is the [Split, Apply, Combine](https://www.jstatsoft.org/article/view/v040i01) approach. It's the core of [the first R chapter](https://plain-text.co/06-r.html) in [*The Plain Person's Guide to Plain Text Social Science*](https://plain-text.co), and it shows up over and over again in various guises, e.g. in the chapters on making tables, reshaping data, and iteration. I have taught this material many times, and I often found myself sketching out little pictures of tables being pulled apart and reassembled. (Hadley's paper [has nice diagrams](https://www.jstatsoft.org/index.php/jss/article/view/v040i01/468) like this in it as well.) I wanted nicer versions of my sketches for the book, and I wanted to be able to make them programmatically. [`isotib`](https://kjhealy.github.io/isotib/) is an R package that does this. It draws isometric pictures of tibbles.

{{% figure src="isotib.png" alt="The isotib hex logo. A grouped table of nine rows, drawn as stacks of colored cubes, is reduced by summarize() to a table with two rows." caption="" link="https://kjhealy.github.io/isotib/" width="300" %}}

The idea is to represent every cell in a table (or data frame, or "tibble"), as a cube. Or as a tile, if you make the cubes shallower. Rows and columns can be separated out by gaps, by color, or both as you please. Here's one representing a measure of life expectancy in three countries over three years. We group it by country and then use `mutate()` to add a column with each country's average life expectancy:

{{% figure src="fig-ch-06-mutate-iso.png" alt="Three isometric tables, left to right. The first has nine rows and columns country, year, and life_exp, with the country column in three colors. An arrow labeled group_by(country) leads to the same table split into three colored blocks of three rows. An arrow labeled mutate() leads to the same three blocks with a new blue column, Mean." caption="Grouping and mutating. The new column is in blue." %}}

People learning `dplyr` often find `group_by()` a bit puzzling. The function doesn't seem to make much happen. You get the same table back with a note at the top saying it now has groups. The isotib shows the effect `group_by()` has on whatever you do next. It also shows that `mutate()` keeps all the rows you started with. If we'd used `summarize()` instead, we'd have ended up with three rows, one for each country.

Here's what the code looks like to make that isotib:

{{< code r >}}
library(dplyr)
library(isotib)

iso_theme_set(
  fill = "#EBEBEB",
  highlight = "#7FCAFF",
  outline = "#000000",
  label_colour = "#000000",
  label_family = "IBM Plex Mono",
  depth = 0.4
)

pal <- c(France = "#FFFFBF", Italy = "#FFBFFF", "United States" = "#D4FB79")

df <- tibble(
  country = rep(names(pal), each = 3),
  year = rep(1990:1992, times = 3),
  life_exp = c(77.0, 77.2, 77.5, 77.1, 77.1, 77.5, 75.4, 75.5, 75.8)
)

base <- isotib(df) |>
  iso_labels()

input <- base |>
  iso_colour(by = country, fill = pal, cols = country)

split <- base |>
  iso_rows(by = country, fill = pal, gap = 1)

mutated <- split |>
  iso_mutate(Mean = mean(life_exp))

iso_compose(
  input,
  split,
  mutated,
  labels = c("group_by(country)", "mutate()")
)
{{< /code >}}

The `isotib()` function takes a data frame, and the other functions add to or change the picture. `iso_mutate()` runs the real `mutate()` on the data behind the picture, and then draws the result. The same goes for `iso_summarize()`, `iso_filter()`, `iso_pivot_longer()`, and the rest. Finally, `iso_compose()` lines up the steps and draws the arrows.

Because each picture is made from the one before it, rows keep their colors and labels as they move along a pipeline:

{{% figure src="fig-ch-06-pipeline-iso.png" alt="Six isometric tables, left to right, joined by arrows labeled filter(), drop_na(), arrange(), group_by(), and mutate(). Rows are numbered 1 to 8 in the first table. Rows 2 and 5 are faded after filter(), and row 6, which has a red missing value, is faded after drop_na(). The remaining rows are sorted, split into two colored blocks, and given two new blue columns." caption="A longer pipeline. Rows that a step removes are faded. A missing value is shown in red." class="full-width" %}}

Reshaping is another topic where pictures help. The figure below shows `pivot_longer()` at the top. Underneath is a mistake that everyone makes with `pivot_wider()` sooner or later. If you leave in a column that varies from row to row, like `health_ppp` here, you don't get one row per country. You get a staircase of missing values instead.

{{% figure src="fig-ch-09-longer-wider-iso.png" alt="Above, a two-row table with columns country, 2016, and 2017 is lengthened by pivot_longer() to four rows with columns country, year, and life_exp. Below, a four-row table with columns country, year, life_exp, and health_ppp branches to two results. With pivot_wider() alone there are still four rows, and red missing values alternate with pink values in the 2016 and 2017 columns. With health_ppp dropped first, there are two complete rows." caption="Pivoting longer, and pivoting wider with and without a column that gets in the way." %}}


The package can draw pivot operations (another common pain-point for people learning this stuff) as well as list columns, where a table's cell can contain another table or a fitted model, or some other object. In the book's chapter on iteration we nest a dataset by year, fit a model to each year's data, and then tidy the results. It's split, apply, combine again, but now the pieces stay inside the table while we work on them:

{{% figure src="fig-ch-10-nested-iso.png" alt="Three isometric tables, left to right. The first has three rows and columns year and data, where each data cell contains a small grid. An arrow labeled mutate(model = map(data, fit_ols)) leads to a table with an added model column, whose cells contain diamonds. An arrow labeled mutate(tidied = map(model, tidy)) leads to a table with an added tidied column, whose cells contain small blue grids." caption="Mapping over list columns. Small grids are tables; diamonds are models." class="full-width" %}}

There are also functions to represent joins, tho show how binding rows and columns works, and for nesting and unnesting, as well. The package was inspired by Mike Cheng's much more general [`isocubes`](https://github.com/coolbutuseless/isocubes), which I used for earlier versions of these diagrams. Its renderer adapts the approach taken there. You can install `isotib` from GitHub:

{{< code r >}}
# install.packages("pak")
pak::pak("kjhealy/isotib")
{{< /code >}}

The [package website](https://kjhealy.github.io/isotib/) has more examples. It's not meant to be used with full datasets, by the way, just small tables for the purposes of illustration.
