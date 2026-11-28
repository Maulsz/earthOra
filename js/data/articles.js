// ==========================================================================
// articles.js — Data artikel EARTHORA
// --------------------------------------------------------------------------
// File ini HANYA berisi data, tanpa logika. Logika (render, pencarian,
// filter) ada di js/modules/articles.js.
//
// Bentuk data:
// - CATEGORY_LABELS : object yang memetakan slug kategori → label tampilan
// - articles        : array of objects, satu object = satu artikel
//
// Setiap fakta atau angka di dalam artikel harus berasal dari sumber yang
// dicantumkan di properti "sources".
// ==========================================================================

/**
 * Label kategori yang ditampilkan ke pengunjung.
 * Key (misalnya "forests") adalah slug yang sama dengan atribut
 * data-category-filter pada tombol filter di index.html.
 */
export const CATEGORY_LABELS = {
  climate: "Climate",
  forests: "Forests",
  oceans: "Oceans",
  biodiversity: "Biodiversity",
  air: "Air",
  living: "Sustainable Living",
};

/**
 * Daftar artikel.
 * - id       : string unik (dipakai untuk mencari artikel saat card diklik)
 * - category : slug kategori, harus ada di CATEGORY_LABELS
 * - content  : array berisi paragraf (string), dirender menjadi <p>
 * - sources  : array berisi object { label, url }; boleh kosong
 */
export const articles = [
  {
    id: "what-a-warmer-world-means",
    title: "What 1.5°C Really Means for Our Planet",
    category: "climate",
    excerpt:
      "2024 was the warmest year on record. Here is what that milestone means — and what it doesn’t.",
    image: "assets/images/article-iceberg.webp",
    imageAlt: "A large iceberg floating among broken sea ice under a clear blue sky",
    content: [
      "According to the World Meteorological Organization (WMO), the global average surface temperature in 2024 was about 1.55°C above the 1850–1900 average. That makes 2024 the warmest year in a 175-year observational record, and likely the first calendar year more than 1.5°C warmer than pre-industrial times.",
      "Does that mean the world has already failed the Paris Agreement goal of limiting warming to 1.5°C? Not yet. The goal refers to long-term warming averaged over decades, not a single year. The WMO estimates that long-term warming is currently between 1.34°C and 1.41°C — dangerously close, but still below the limit.",
      "Why do fractions of a degree matter? Because the global average hides big local changes. A small rise in average temperature brings more frequent and intense heatwaves, heavier downpours, longer droughts and faster melting of glaciers and ice sheets. The WMO also reported that ocean heat content and global sea level reached record highs.",
      "The good news is that every tenth of a degree we avoid reduces the risks. Cutting emissions from energy, transport, industry and food — and protecting the forests and oceans that absorb carbon — is how we keep long-term warming as low as possible.",
    ],
    sources: [
      {
        label: "WMO — WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level (2025)",
        url: "https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level",
      },
      {
        label: "WMO — State of the Global Climate 2024",
        url: "https://wmo.int/publication-series/state-of-global-climate-2024",
      },
    ],
  },
  {
    id: "clean-energy-starts-at-home",
    title: "Cutting Carbon Starts at Home",
    category: "climate",
    excerpt:
      "Much of the energy we use at home still comes from fossil fuels. Small changes can make a real dent.",
    image: "assets/images/article-solar.webp",
    imageAlt: "Rows of solar panels on a large rooftop at sunset",
    content: [
      "Much of the world’s electricity and heat is still produced by burning coal, oil and gas. That means every light, appliance and air conditioner we switch on at home is connected to greenhouse gas emissions somewhere.",
      "The simplest step is to waste less. Switch off lights and devices you aren’t using, choose LED bulbs and energy-efficient appliances, and set heating or cooling a little closer to the outside temperature.",
      "Laundry is an easy win: washing clothes in cold water and hang-drying them uses far less energy than hot washes and tumble dryers.",
      "If you can, go further. Better insulation keeps homes comfortable with less heating or cooling, and asking your energy provider about renewable electricity — or supporting community solar projects — helps shift the grid away from fossil fuels.",
    ],
    sources: [
      {
        label: "UNEP — 10 ways you can help fight the climate crisis",
        url: "https://www.unep.org/news-and-stories/story/10-ways-you-can-help-fight-climate-crisis",
      },
    ],
  },
  {
    id: "forests-under-pressure",
    title: "Forests Are Disappearing More Slowly — But Still Too Fast",
    category: "forests",
    excerpt:
      "The latest global forest assessment shows real progress, and a clear warning that the job is far from done.",
    image: "assets/images/article-forest.webp",
    imageAlt: "Aerial view of a green forested valley with a small river winding through it",
    content: [
      "Forests cover around 4.14 billion hectares, or about 32 percent of the world’s land area, according to the Food and Agriculture Organization of the United Nations (FAO) in its Global Forest Resources Assessment 2025.",
      "The report brings some encouraging news: deforestation has slowed. Between 2015 and 2025, an average of 10.9 million hectares of forest were cleared each year, down from 17.6 million hectares a year in 1990–2000.",
      "Still, 10.9 million hectares a year is an enormous area — and new forest growth does not fully replace what is lost. A young plantation cannot immediately offer the carbon storage, rich soil and complex habitat of an old, natural forest. FAO has warned that the world is still not on track to halt and reverse forest loss.",
      "Most deforestation is driven by the expansion of agriculture. That means our choices as consumers — what we eat, and where our food, paper and wood come from — are connected to forests on the other side of the world.",
    ],
    sources: [
      {
        label: "FAO — Global deforestation slows, but forests remain under pressure (2025)",
        url: "https://www.fao.org/newsroom/detail/global-deforestation-slows--but-forests-remain-under-pressure--fao-report-shows/en",
      },
    ],
  },
  {
    id: "plant-a-tree-that-survives",
    title: "How to Plant a Tree That Actually Survives",
    category: "forests",
    excerpt:
      "Planting a tree is easy. Helping it grow into a healthy, long-lived tree takes a little more care.",
    image: "assets/images/article-planting.webp",
    imageAlt: "Gloved hands placing a young seedling with soil into the ground",
    content: [
      "Tree planting is one of the most popular ways to help the environment, but a tree only helps if it survives. Many saplings die in their first years because they were planted in the wrong place or left without care.",
      "Start with the right species. Native trees are adapted to the local soil, rainfall and wildlife, so they usually need less water and support more insects and birds. Ask a local nursery, forestry office or environmental group which species suit your area.",
      "Choose the right place. Give the tree enough space for its roots and its future crown, away from buildings and power lines. Avoid planting trees in natural grasslands or wetlands, which are valuable ecosystems in their own right.",
      "Care for it after planting. Water young trees regularly during dry periods, add mulch to keep the soil moist, and protect the trunk from animals and lawnmowers. The first few years are the most important.",
      "Finally, remember that protecting existing forests matters even more than planting new trees. Restoring damaged land and keeping mature forests standing go hand in hand — which is exactly the idea behind the UN Decade on Ecosystem Restoration.",
    ],
    sources: [
      {
        label: "UN Decade on Ecosystem Restoration",
        url: "https://www.decadeonrestoration.org/",
      },
    ],
  },
  {
    id: "where-does-our-plastic-go",
    title: "Where Does Our Plastic Go?",
    category: "oceans",
    excerpt:
      "Only a small share of plastic waste is recycled. Follow the journey of the rest — all the way to the sea.",
    image: "assets/images/article-beach-litter.webp",
    imageAlt: "Plastic bottles, a can and a tangled fishing net washed up on a sandy beach",
    content: [
      "The world is producing more plastic waste than ever. According to the OECD’s Global Plastics Outlook, plastic waste more than doubled from 156 million tonnes in 2000 to 353 million tonnes in 2019.",
      "Where does it end up? The OECD found that only 9 percent of plastic waste was ultimately recycled. About 19 percent was incinerated, almost half went to landfill, and the rest was dumped, burned in open pits or leaked into the environment.",
      "In 2019 alone, an estimated 6.1 million tonnes of plastic waste leaked into rivers, lakes and seas, and 1.7 million tonnes of that reached the ocean. Once there, plastic breaks down into smaller and smaller pieces, called microplastics, that can be eaten by marine animals.",
      "Better waste collection and recycling are essential, but the most effective step is to use less plastic in the first place — especially single-use items like bags, bottles, straws and packaging.",
    ],
    sources: [
      {
        label: "OECD — Plastic pollution is growing relentlessly as waste management and recycling fall short (2022)",
        url: "https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html",
      },
    ],
  },
  {
    id: "why-biodiversity-matters",
    title: "Why Biodiversity Is Earth’s Safety Net",
    category: "biodiversity",
    excerpt:
      "From sea turtles to soil microbes, the variety of life keeps ecosystems — and people — healthy.",
    image: "assets/images/article-turtle.webp",
    imageAlt: "A sea turtle swimming through clear blue water",
    content: [
      "Biodiversity is the variety of all living things and the ecosystems they form. It gives us clean water, fertile soil, pollinated crops, medicines and protection from floods and storms.",
      "That safety net is wearing thin. WWF’s Living Planet Report 2024 found an average decline of 73 percent in monitored wildlife populations between 1970 and 2020, based on data from 5,495 species. Freshwater populations showed the steepest average decline.",
      "In 2019, the Intergovernmental Science-Policy Platform on Biodiversity and Ecosystem Services (IPBES) warned that around one million animal and plant species are threatened with extinction, many within decades, unless action is taken.",
      "The main drivers are well understood: changes in how land and sea are used, direct exploitation such as overfishing, climate change, pollution and invasive species. That also means we know where to act — by protecting habitats, consuming more responsibly and supporting conservation.",
    ],
    sources: [
      {
        label: "WWF — 2024 Living Planet Report",
        url: "https://www.worldwildlife.org/publications/2024-living-planet-report",
      },
      {
        label: "IPBES — Media Release: Global Assessment (2019)",
        url: "https://www.ipbes.net/news/Media-Release-Global-Assessment",
      },
    ],
  },
  {
    id: "the-air-we-share",
    title: "The Air We Share",
    category: "air",
    excerpt:
      "Almost everyone on Earth breathes polluted air. Here is where it comes from and how to reduce it.",
    image: "assets/images/article-city-haze.webp",
    imageAlt: "A city skyline hidden behind a thick layer of haze",
    content: [
      "Air pollution is one of the biggest environmental risks to human health. The World Health Organization (WHO) reports that in 2019, 99 percent of the world’s population lived in places where WHO air quality guideline levels were not met.",
      "The WHO estimates that outdoor air pollution caused 4.2 million premature deaths worldwide in 2019, mainly from heart disease, stroke, lung disease and lung cancer.",
      "The main sources include transport, power generation, industry, agriculture, waste burning and households that cook or heat with polluting fuels. Many of these sources also release greenhouse gases, so cleaner air and a stable climate often go together.",
      "Individuals can help by walking, cycling or using public transport when possible, avoiding burning waste, and saving energy at home. But the biggest improvements come from cleaner energy, transport and industry — which is why public support for clean-air policies matters.",
    ],
    sources: [
      {
        label: "WHO — Ambient (outdoor) air pollution fact sheet (2024)",
        url: "https://www.who.int/news-room/fact-sheets/detail/ambient-(outdoor)-air-quality-and-health",
      },
    ],
  },
  {
    id: "plastic-free-habits",
    title: "A Beginner’s Guide to Plastic-Free Habits",
    category: "living",
    excerpt:
      "You don’t need a perfect zero-waste lifestyle. Start with these simple swaps and build from there.",
    image: "assets/images/article-bamboo-jar.webp",
    imageAlt: "Bamboo containers and reusable cotton pads on a light background",
    content: [
      "Since only a small share of plastic waste is ever recycled, the most reliable way to reduce plastic pollution is to use less of it. The goal isn’t perfection — it’s progress.",
      "Start with the items you use every day. Carry a reusable water bottle, shopping bag and coffee cup. Keep them by the door or in your bag so you don’t forget them.",
      "Next, look at your kitchen and bathroom. Store leftovers in glass jars or reusable containers, choose bar soap or refillable products, and buy loose fruit and vegetables instead of pre-packed ones.",
      "Finally, think before you buy. Ask yourself whether you really need something new, whether it can be repaired, or whether you can borrow it. The most sustainable product is often the one you already own.",
    ],
    sources: [
      {
        label: "OECD — Global Plastics Outlook press release (2022)",
        url: "https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html",
      },
    ],
  },
  {
    id: "start-a-local-clean-up",
    title: "Small Groups, Big Impact: Starting a Local Clean-Up",
    category: "living",
    excerpt:
      "A neighbourhood clean-up is a great first step into environmental action. Here is how to organise one.",
    image: "assets/images/article-cleanup.webp",
    imageAlt: "Volunteers in blue shirts collecting litter in a park",
    content: [
      "Organising a clean-up is one of the easiest ways to make a visible difference in your community — and to meet people who care about the same things you do.",
      "Pick a place and a date. Choose a park, beach, riverbank or street that needs attention, and check with your local authority whether you need permission. Weekend mornings usually work well.",
      "Prepare for safety. Bring gloves, sturdy bags and water. Agree in advance not to touch sharp objects or hazardous waste, and arrange for it to be handled by the proper authorities.",
      "Sort what you collect. Separate recyclable items from general waste, and make sure everything is picked up after the event. Taking photos and noting the most common items can show where waste comes from.",
      "Share the results. Post what you found and how much you collected, thank everyone who came, and invite more people next time. Small groups that meet regularly often achieve more than one big event.",
    ],
    sources: [],
  },
];
