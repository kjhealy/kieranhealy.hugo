---
title: "Maps in the Style of Passonneau and Wurman"
date: 2026-12-05T20:15:59-05:00
categories: [Visualization,R,Sociology,NYC]
mathjax: false
image: 00-01-nyc-passonneau-wurman-popdens-full.jpg
---

[Joseph Passonneau](https://www.stlpr.org/arts-culture/2011-08-30/joseph-passonneau-obituary-architect-engineer-designed-part-of-interstate-highway-system) and [Richard Saul Wurman](https://en.wikipedia.org/wiki/Richard_Saul_Wurman)'s _Urban Atlas: 20 American Cities_ (MIT Press, 1966) is a small classic of data visualization and urban geography. The book presents thematic maps of twenty U.S. cities, all drawn at the same scale. Its subtitle says it's "a communication study notating selected urban data at a scale of 1:48,000". Each map is overlaid with a regular grid of symbols, usually more or less filled in. The symbol represents some feature of the cell, such as how many people live there, how much money they have, and so on. The technique owes a lot to methods developed by the French cartographer [Jacques Bertin](https://en.wikipedia.org/wiki/Jacques_Bertin) in his _Semiology of Graphics_. Here's their population density map of part of New York:

{{% figure src="00-01-nyc-passonneau-wurman-popdens-full.jpg" alt="A two-page map of New York from the 1966 Urban Atlas. A grid of crimson circles covers Manhattan, the Bronx, northern Brooklyn, Queens, and part of New Jersey on the left page, and eastern Queens and Nassau County on the right page. The circles are solid in Manhattan and the Bronx and become open rings in the suburbs. A faint tan topographic map lies under the circles." caption="Residential population density in New York, from Passonneau and Wurman (1966)." class="full-width" %}}

The style is very striking, with a pleasingly high-modernist feel. There's an underlying conventional topographic map, and the symbols for the data are semi-transparently stamped on top. The titles are in wide sans-serif capitals. The legend is just a strip of symbols along the top edge of the sheet or, if the map has two variables, across the top and down one side. 

{{% figure src="00-02-passonneau-wurman-title-page.png" alt="The title page of the Urban Atlas. The title is set in wide, heavy sans-serif capitals with the names of the two authors beside it. Below are a list of the foundations and institutions that supported the work and a credit to fifty-five students of the School of Architecture at Washington University, Saint Louis." caption="The title page." class="full-width" %}}

How did they make these graphs? To begin with, the authors needed to calculate values for every grid cell on every map. Each cell is 250 meters on a side. These days, thematic maps or choropleths of a city will typically show you a rate or a summary by some administrative unit. For instance we might want to see the share of the Asian-American population by census blocks, or the median income by county or whatever. _The Urban Atlas_ gives us counts within cells. Because every cell is the same size, a count of people in a cell is effectively a density measure across the whole map. They go through the calculation in the Introduction to the book, translating them into people per acre and giving a sense of the kind of housing you would expect to find at a given density.

{{% figure src="00-03-passonneau-wurman-density-calculation.png" alt="A table from the Urban Atlas with five circle symbols of increasing weight. The classes run from 50 to 200 people per grid square, or 3.2 to 12.8 people per gross acre, described as single family detached housing, up to 3,600 and over per grid square, or 238 and over per gross acre, described as very dense apartments." caption="The population density classes." %}}

They aggregate income, as well. The quantity on the map is an estimate of the *total* income of *everyone* who lives in a cell. Not an average or a median. They took the Census counts of "Families" and "Unrelated Individuals", added them, then multiplied by median income. Then they divided by the number of grid squares, presumably within each census tract.

{{% figure src="00-04-passonneau-wurman-income-calculation.png" alt="A table from the Urban Atlas with seven concentric-ring symbols of increasing weight. The classes run from $0 to $250,000 per grid square up to $7,500,000 and over. A footnote says the figure is families plus unrelated individuals, multiplied by median income, divided by the number of grid squares. Part of a street map of Shaker Heights is at the right." caption="The income classes." class="full-width" %}}

Producing these maps in the mid-1960s was a *lot* of work. Each of the two pages of the New York map is 80 cells wide and 80 cells high. That is 12,800 cells for one map of one city. Someone had to work out the numbers for every cell that has a symbol in it, then draw them by hand. The authors didn't do this by themselves. They supervised sixty or so students at the School of Architecture at Washington University in St Louis. The students were in the third-year class that Passonneau taught in the spring of 1965. Here they are:

{{% figure src="00-05-passonneau-wurman-student-participants.png" alt="A page from the Urban Atlas that lists the names of the students who contributed to the book, most of them in the third-year class of spring 1965 at the School of Architecture, Washington University." caption="The students who made the maps." %}}

Talk about a class project. "A Final Note on Printing Techniques and Other Technical Matters" at the end of the Introduction points out just how labor-intensive the whole enterprise was, and gives a sense of the compromises they had to make. If they could have, they would have covered more of the suburbs, for example. I first learned about the book as an undergraduate in Kevin Hourihan's Urban Geography class at UCC. He mordantly noted that the sheer size of Los Angeles posed a horrible challenge to a project like this. The authors remark that "expanding the area cruelly increases the amount of work". They also look forward to the upcoming census:

> It is important to recognize the incredible amount of labor that goes into this kind of work if the data are, as in this book, organized manually. After the 1970 census the Census Bureau will have on tapes information that will permit the automatic transfer of census information onto an abstract grid of the kind used in this atlas. This will suddenly make the problem easier, by several orders of magnitude.

{{% figure src="00-06-passonneau-wurman-printing-manual-labor-data.png" alt="The text of A Final Note on Printing Techniques and Other Technical Matters, from the Urban Atlas. It describes problems with the register of the Photon Model 713 process, the choice of the 250 meter grid, the amount of manual labor in the work, the promise of census data on tape after 1970, and the poor results from overprinting transparent inks." caption="The note on printing and other technical matters." %}}

The maps were hard to print, too. The Final Note was signed not just by the authors but also by the Western Printing and Lithographing Company. As they discuss, the maps were made with "the Photon Model 713 process". Half of each map had to be photographed separately, but the photo paper wasn't stable enough to keep the large negatives and plates in register, i.e. properly aligned across print runs. One gets the distinct impression that the staff of the Western Printing and Lithographing Company detested the Photon Model 713.  

Maps with a single ink printed over the base map came out pretty well. Here's a detail of the Upper West Side, Central Park, and the Upper East Side from the density map:

{{% figure src="02-nyc-passonneau-wurman-popdens-detail.png" alt="A close view of the 1966 population density map around Central Park. Solid crimson discs fill the blocks on each side of the park, with ringed discs at the edges, over tan topographic linework and place names. The park and the reservoir have no symbols." caption="Detail of the 1966 density map around Central Park." class="full-width" %}}

You can see that they just used a regular map as their base layer, printed in sepia tone. (Those are of course marvels of the cartographer's art themselves, with everything laid out by hand.) The maps that tried to show two things at once were less satisfactory. Those maps have the income rings printed in blue over the density discs in red. There's no base map underneath. Despite their dissatisfaction, Passonneau and Wurman included the maps anyway, "because the combined income-density factor is so important to urban planning". They also wondered if it would be better to build up the tones from adjacent spots, in the manner of the French impressionists.

{{% figure src="03-nyc-passonneau-wurman-pop-and-income-full.jpg" alt="A two-page map of New York from the 1966 Urban Atlas with blue income rings printed over red population density discs and no base map. Most cells are a muddy mix of purple, gray-blue, and dark red. The two legends run along the top and left edges." caption="Personal income printed over residential population density, from Passonneau and Wurman (1966)." class="full-width" %}}

They weren't wrong about how computers would change everything when it came to data processing. Now, of course, we can produce [choropleths](https://kieranhealy.org/blog/archives/2015/06/12/americas-ur-choropleths/) and [dot-density maps](https://kieranhealy.org/blog/archives/2024/05/31/a-new-york-city-race-and-ethnicity-dotmap/) with much, much less effort. Dot-density maps, in particular, implement a kind of pointillist technique that can be really effective. Still, like I say, I've loved the look of _The Urban Atlas_ maps ever since I first saw them as an undergraduate. So I had a go at reproducing them in R, or at least at reproducing the feel of them, for the work I've been doing with New York City data.

The results are in an R package, [nycggurban](https://kjhealy.github.io/nycggurban/). It has two pieces. The first bit does what Passonneau and Wurman's students did. A function places a lattice of 250 meter cells over the city, and then another one moves data onto it. I start with the 2020 census, which counts people by census block. Blocks that straddle two or more cells have their population divided among them in proportion to the area in each cell. For income, I use per-capita income by census tract (we don't have public income estimates by block) from the American Community Survey. I multiply it by the population of each block before dividing the blocks up. The result is a table with one row per cell. It has the coordinates of the cell's center, the number of people in the cell, and (following the original) "their" total income in millions of dollars.

{{< code r >}}
grid <- urban_grid(blocks)
cells <- urban_aggregate(blocks, grid, c("total_pop", "income"))

nrow(cells)
#> [1] 11369
head(cells)
#>   cell        x        y total_pop    income
#> 1    3 914942.4 120160.5  8.130897 0.4298643
#> 2    4 915762.6 120160.5  9.670983 0.5112855
#> 3  191 914122.2 120980.7  4.259783 0.2252062
#> 4  192 914942.4 120980.7 28.598520 1.5119466
#> 5  193 915762.6 120980.7 29.197678 1.5436228
#> 6  194 916582.8 120980.7 98.646172 5.2152258
{{< /code >}}

New York City's five boroughs have about eleven thousand cells with people in them. The coordinates are in feet, rather than meters, because that is what the city's own map projection uses. So, neighboring cells are just over 820 feet apart.

The second part of the package draws the symbols. There's a geom for each of the three symbol types in the book. Discs for density, concentric rings for income, and squares for land use. Like the book, the scale sorts counts into ordered categories and leaves a cell empty if its value is below the first class. Code for a density map of one panel looks like this:

{{< code r >}}
ggplot() +
  layer_urban_base(panel) +
  geom_urban_disc(data = cells, aes(x, y, level = total_pop), pitch = pitch) +
  scale_level_binned(
    name = "RESIDENTIAL POPULATION DENSITY",
    breaks = c(50, 200, 500, 1200, 3600)
  ) +
  coord_urban(panel) +
  theme_urban()
{{< /code >}}

The breaks are the ones Passonneau and Wurman used. The default inks are close to theirs, but I shifted the red a bit, for accessibility reasons. The book has green for the parks, and the original's combination of a strong red and strong green isn't great for color blindness. By default the typeface will be whatever your sans-serif is. But in keeping with the high modernist theme, I use [Manifold](https://connary.com/fonts/manifold/), which you may have [seen around the office](https://en.wikipedia.org/wiki/Severance_(TV_series)).

Because they were so constrained in what they could show, the _Urban Atlas_'s two-page layout for New York shows more and less than the city. The grid reaches west into New Jersey and east into Nassau County, but omits Staten Island (fair), much of southern Brooklyn and Queens, and the northernmost parts of the Bronx. Where the book laid its symbols on top of a topographic map of the city, I drew just the shoreline and main roads from OpenStreetMap instead. Here's my version. Same area, same categories, new data, sixty years on:

{{% figure src="04-nyc-healy-plate-density-region-z.png" alt="A two-panel map of New York and its region in the style of the Urban Atlas, with 2020 census data. A grid of brick-red ringed discs covers Manhattan, the Bronx, northern Brooklyn, Queens, and part of New Jersey in the left panel and eastern Queens and Nassau County in the right panel, over tan roads and shoreline. Solid discs are in Manhattan and the Bronx. The suburbs have open rings." caption="Residential population density in New York and its region, 2020." class="full-width" %}}

Next is the combined map of income and density. I can draw this one as well, and in principle even better because I am not at the mercy of the goddamn Photon Model 713. A modern graphics device can also do what the transparent inks were meant to do, and multiply the colors of one layer by the colors of the layer below, so that the two darken each other where they overlap. Alas, the problems that Passonneau and Wurman complained about carry over anyway. ("Not so easy to draw a two-variable layered color map that isn't a piece of shit, now is it?" says the tinny, muffled voice of the Photon Model 713 from a distant storage cupboard.) Here is a detail from my version:

{{% figure src="05-nyc-healy-plate-pop-and-income-detail-z.png" alt="A close view of a modern map with blue income rings printed over brick-red density discs, with a legend strip for each at the top. In most cells the rings and discs merge into a dark brown or grey symbol with a blue edge, and many cells look alike." caption="Detail of aggregate income printed over population density, 2020." class="full-width" %}}

Not terrible, but also not ideal. Where a cell is high on both variables, the result is too close to black. I tried the other ways of blending two layers. (Overlay! Hard light! Soft light! Color burn! There are so many.) Some of them change the hues so that the legend no longer matches the map, and some wash out the rings. Maybe Passonneau and Wurman were onto something with their idea about adjacent spots.

One multi-color map that does work well is the one for land-use. It puts the population density discs over a series of square symbols that show what the land in each cell is predominantly used for. Industrial and commercial cells are outlined squares with lighter or heavier lines. Parks are filled-in with green. Institutions, airports, and cemeteries are assigned variants of the green square. There are a few too many categories subsumed under the green color, but squares and circles are easy to tell apart so the map works. One thing that's very nice is that a cell with both residential and commercial/industrial functions gets both symbols, and the map is still legible.

{{% figure src="06-nyc-passoneau-wurman-landuse-full.jpg" alt="A two-page map of New York from the 1966 Urban Atlas. Crimson population density discs are printed with square land-use symbols: purple outlined squares for industrial and commercial cells and green squares for parks and institutions. Central Park is a long green strip in Manhattan. Lines of dark squares follow commercial streets on Long Island." caption="Land use and residential population density, from Passonneau and Wurman (1966)." class="full-width" %}}

Making my version required getting land use data. That's easy for the city, in great detail, but there's no single, authoritative source of land-use data for the whole region. I used OpenStreetMap. Each cell is classed by the kind of land use that covers the most of it, and gets no square if the share is small.

{{% figure src="07-healy-plate-landuse-density-region-z.png" alt="A two-panel map of New York and its region in the style of the Urban Atlas. Brick-red density discs are printed with square land-use symbols: grey and dark outlined squares for industrial and commercial cells, and green squares for parks and institutions. Central Park, LaGuardia airport, and the parks of Queens and Nassau County are easy to see." caption="Land use and residential population density in New York and its region, 2020." class="full-width" %}}

I hesitate to make extremely detailed comparisons between the two maps, but you can see both that there are a lot more people living right downtown than there were in 1960; a lot fewer industrial areas right across the region; and more green space. 

Thanks to Census data being available not just on magnetic tape but as a queryable API, we can draw maps of any data we have at this level of detail. The finest-grained complete population count data that we have is block-level counts by race and Hispanic origin. This map shows the number of people in each cell who are Black (but who do not identify as Hispanic).

{{% figure src="08-healy-plate-nh-black-region-z.png" alt="A two-panel map of New York and its region with blue ringed discs for the number of non-Hispanic Black residents in each cell in 2020. The symbols cluster in Harlem, the Bronx, northern Brooklyn, southeast Queens, and parts of Nassau County. Large areas elsewhere have no symbols." caption="Non-Hispanic Black population in New York and its region, 2020." class="full-width" %}}

Unlike the original, we're not confined to a two-page layout, either. We can draw the whole city instead. (Although, I will say that one of the things that made the original really effective was the way that the two-page spread was just filled-up all the way across.) We do have to adjust the scale. The cells are still 250 meters, but the map is no longer at 1:48,000 and the symbols are smaller on the page. Like a lot of maps I make, this really wants to be a big poster. Here's the same non-Hispanic Black count for all five boroughs:

{{% figure src="09-healy-plate-nh-black-plate-nyc-z.png" alt="A map of the five boroughs of New York City with blue ringed discs for the number of non-Hispanic Black residents in each 250 meter cell in 2020, over a tan shoreline. The largest areas of symbols are in central Brooklyn, southeast Queens, Harlem, and the north Bronx." caption="Non-Hispanic Black population in New York City, 2020." class="full-width" %}}

Finally, here is a land-use map of the city as a whole, with a few extra bits and pieces, and concessions to the shape of the city. For the city itself there is much better land-use data than OpenStreetMap, because the Department of City Planning publishes data on the use of every tax lot. On this map I've separated out the institutions, airports, and cemeteries with a violet color, to set them apart from the parks. And while the original's very spare key is terrific, for this poster version I've added a little guide to the guide that tries to make it easier for the viewer to grasp how the cells work. All that's left now, I suppose, is to get my pen plotter to draw it.

{{% figure src="10-healy-landuse-density-nyc-z.png" alt="A map of the five boroughs of New York City with brick-red population density discs printed with square land-use symbols: green for parks, violet for institutions, airports, and cemeteries, and outlined squares for industrial and commercial cells. Midtown Manhattan is a block of commercial squares. JFK airport is a large area of pale violet squares. A legend is set in the open water west of Manhattan." caption="Land use and residential population density in New York City, 2020." class="full-width" %}}

