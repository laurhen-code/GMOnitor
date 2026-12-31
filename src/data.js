// Curated records. Every record names at least one key from data/sources.json.
// Coordinates are approximate town or province centres, never farm or store positions.
const VERIFIED = "2026-12-31";
const HALT = "Halted: Court of Appeals ruling (April 2024); appeal pending";
const gr = (province, region, lat, lon, extra) => ({type:"cultivation", crop:"Rice", event:"Rice GR2E", title:"Malusog (Golden) Rice pilot province: "+province,
  province, municipality:"Province-wide record", lat, lon, year:"2022–2023", status:HALT, org:"DA-PhilRice with local partners", supplier:"DA-PhilRice",
  note:"One of seven provinces where the milled rice was distributed to households at risk of vitamin A deficiency."+(extra?" "+extra:""), src:["philrice_rd","philrice_faq"], region});
const LOCATIONS = [
 gr("Quirino","2",16.28,121.59), gr("Catanduanes","5",13.71,124.24,"PhilRice also reports 2023 dry-season planting in San Andres and Virac."), gr("Antique","6",11.10,122.05),
 gr("Samar","8",11.80,125.00), gr("Agusan del Sur","13",8.45,125.75), gr("Lanao del Norte","10",8.00,124.00), gr("Maguindanao","ARMM",7.05,124.45,"PhilRice reported a 7.8 t/ha harvest here."),
 {type:"cultivation",crop:"Rice",event:"Rice GR2E",title:"Malusog Rice seed harvest, Ilagan",province:"Isabela",municipality:"Ilagan",region:"2",lat:17.15,lon:121.89,year:"2023",status:HALT,org:"DA-PhilRice",supplier:"DA-PhilRice",note:"PhilRice reported a record 8.3 t/ha in the 2023 dry season.",src:["philrice_harvest","philrice_faq"]},
 {type:"cultivation",crop:"Cotton",event:"Cotton GFM Cry1A",title:"First Bt cotton harvest, MMSU Batac",province:"Ilocos Norte",municipality:"Batac",region:"1",lat:18.06,lon:120.56,year:"2024",status:"Reported harvest (May 2024)",org:"PhilFIDA / Mariano Marcos State University",supplier:"PhilFIDA",note:"Harvest festival at the PhilFIDA Batac research centre.",src:["philfida_batac","fas24"]},
 {type:"cultivation",crop:"Cotton",event:"Cotton GFM Cry1A",title:"Bt cotton demonstration farm, Mallig",province:"Isabela",municipality:"Mallig",region:"2",lat:17.21,lon:121.61,year:"2024",status:"Demonstration planting (January 2024)",org:"PhilFIDA and local farmers",supplier:"PhilFIDA",note:"One-hectare demonstration farm.",src:["philfida_mallig"]},
 ...[["Isabela","2",16.98,121.81],["Pangasinan","1",15.92,120.34],["Cagayan","2",18.10,121.73],["Quirino","2",16.35,121.65],["Ifugao","CAR",16.83,121.17]].map(([p,r,lat,lon])=>({type:"cultivation",crop:"Corn",event:"Corn MON810",title:"First commercial Bt corn season: "+p,province:p,municipality:"Province-wide record",region:r,lat:lat-0.06,lon:lon+0.05,year:"2003",status:"Historical record (2003)",org:"Farmers (not named here)",supplier:"Not stated in the source",note:"Named in 2003 reporting among the places with the first commercial GM corn plantings. The event is MON810, approved for planting in 2002.",src:["philstar03","fas24"]})),
 {type:"study",crop:"Corn",title:"Farmer-led soil erosion study, Lake Sebu",province:"South Cotabato",municipality:"Lake Sebu",region:"12",lat:6.22,lon:124.71,year:"Recent (see source)",status:"Community study",org:"Lem Bulul Farmers Association with MASIPAG",note:"Test plots found more erosion under glyphosate-tolerant GM corn than under traditional corn on steep slopes. A small citizen-science study, not a national result.",src:["mongabay"]},
 {type:"institution",crop:"Rice",title:"DA-PhilRice (developer of Malusog Rice)",province:"Nueva Ecija",municipality:"Science City of Muñoz",region:"3",lat:15.67,lon:120.89,status:"Research institution",note:"Developed the Philippine Golden Rice variety with IRRI.",src:["philrice_faq","bpi_ffp"]},
 {type:"institution",crop:"Eggplant",title:"University of the Philippines Los Baños (developer of Bt eggplant)",province:"Laguna",municipality:"Los Baños",region:"4A",lat:14.16,lon:121.24,status:"Research institution",note:"Holder of the Bt eggplant EE-1 permits; IRRI, co-developer of Golden Rice, is also in Los Baños.",src:["fas24","bpi_ffp"]},
 {type:"product",crop:"Corn/soy (not specified)",title:"Metro Manila supermarket tests (11 products)",province:"Metro Manila",municipality:"Metro Manila (store not named)",region:"NCR",lat:14.60,lon:121.00,year:"2000–2001",status:"Historical test result",note:"A Greenpeace-commissioned lab reported GM-derived ingredients in 11 of 30 products. See the Products tab.",src:["philstar01"]},
 {type:"product",crop:"Rice",title:"Uncle Sam Texas Long Grain Rice (distributor in Sta. Cruz)",province:"Metro Manila",municipality:"Manila",region:"NCR",lat:14.615,lon:120.975,year:"2006–2007",status:"Historical: unapproved GM rice detected",note:"Reported as distributed by Purefeeds Corp. and testing positive for LL601 rice.",src:["bulatlat"]}
];
const hist = "Historical test. Current formulation and availability not verified.";
const prod = (name,brand,category,crop,extra={}) => Object.assign({name,brand,category,crop,manufacturer:"Not stated in the source",distributor:"Not stated in the source",store:"Metro Manila supermarket (not named)",evidence:"Lab test commissioned by Greenpeace (Hong Kong DNA Chips Ltd.), reported March 2001",date:"Reported March 2001",availability:hist,src:["philstar01"]},extra);
const SOY_CORN="Soy or corn (not specified per product)";
const gp2={evidence:"Lab test commissioned by Greenpeace, reported 2001",date:"Reported 2001",store:"Sold in the Philippines (store not named)",src:["justfood01"]};
const gerber=(n,p)=>prod("Gerber "+n,"Gerber","Baby food","Soybean",Object.assign({},gp2,{manufacturer:"Novartis/Gerber (made in Indonesia)",evidence:"Greenpeace test: "+p+" of the soy ingredient was GM. Novartis confirmed GM soy in some samples.",src:["justfood01","novartis"]}));
const PRODUCTS = [
 prod("Vienna franks","Bonus","Processed meat",SOY_CORN), prod("Hotdogs","Rica Protina","Processed meat",SOY_CORN), prod("Moby hotdogs","Campo Carne","Processed meat",SOY_CORN),
 prod("Beefy hotdogs","Purefoods","Processed meat",SOY_CORN), prod("Budget franks","Quality Foods","Processed meat",SOY_CORN),
 prod("Crab Cake","Not stated","Processed seafood",SOY_CORN,{distributor:"Foodmart Enterprises"}), prod("Soya drink","Yung Ho","Beverage",SOY_CORN),
 prod("Smokey Red Barbecue","Doritos","Snack",SOY_CORN),
 prod("Nesvita Natural Cereal Drink","Nestlé","Beverage","Soybean",{manufacturer:"Nestlé Philippines",evidence:"Greenpeace-commissioned test; Nestlé Philippines confirmed using GM-derived soya in this product (March 2001)",src:["philstar01","nestle01"]}),
 prod("Isomil soy infant formula","Isomil","Infant formula",SOY_CORN), prod("Cream of Corn soup","Knorr","Soup",SOY_CORN),
 gerber("Green Monggo","66.7%"), gerber("Cream of Brown Rice","52.2%"), gerber("Mixed Fruit","34.3%"),
 prod("Cerelac Wheat","Nestlé","Infant cereal","Not specified",gp2), prod("Chocos Chex","Kellogg's","Breakfast cereal","Not specified",gp2),
 prod("Nursoy","Wyeth","Infant formula","Not specified",gp2), prod("Hot Wheat Cereal","Farina","Breakfast cereal","Not specified",gp2),
 prod("Texas Long Grain Rice","Uncle Sam","Packaged rice","Rice",{distributor:"Purefeeds Corp., Sta. Cruz, Manila",store:"Metro Manila supermarkets",evidence:"Independent lab test reported positive for LL601, a GM rice not approved for food",date:"Tested 2006",src:["bulatlat"]})
];
const COMMODITIES = [
 {name:"GM yellow corn grain (mainly animal feed)",status:"Commercially grown. About 709,000 ha planted as of February 2024, roughly 85% of corn area.",src:["fas24"]},
 {name:"Bt cotton (fibre)",status:"Approved for planting August 2023; first harvest reported May 2024.",src:["fas24","philfida_batac"]},
 {name:"Malusog (Golden) Rice",status:"Distributed through nutrition programmes in 2022–2023. Permit for planting revoked by the Court of Appeals in 2024; appeal pending.",src:["philrice_faq"]},
 {name:"Imported GM crop material for food, feed and processing",status:"Soybean, corn, cotton, canola, potato, rice, eggplant and alfalfa events hold direct-use approvals. An approval does not show that a product is on sale.",src:["fas24","bpi_ffp"]}
];
const COMPANIES = [
 {name:"Monsanto Philippines / Bayer CropScience",match:["Monsanto","Bayer"],role:"Technology developer (corn, soybean, cotton, canola, alfalfa, sugarbeet)",src:["bpi_ffp","bpi_prop","ncbp"]},
 {name:"Syngenta Philippines",match:["Syngenta"],role:"Technology developer (corn, soybean, cotton)",src:["bpi_ffp","bpi_prop"]},
 {name:"Pioneer Hi-Bred (later Corteva) and Dow AgroSciences",match:["Pioneer","Dow"],role:"Technology developers (corn, soybean, canola)",src:["bpi_ffp","bpi_prop"]},
 {name:"BASF Philippines",match:["BASF"],role:"Technology developer (cotton, canola, corn, soybean)",src:["bpi_ffp"]},
 {name:"SPS International",match:["SPS"],role:"Developer of GM potato events approved for direct use",src:["bpi_ffp"]},
 {name:"DA-PhilRice and IRRI",match:["PhilRice"],role:"Public developers of Golden Rice (GR2E)",src:["bpi_ffp","philrice_faq"]},
 {name:"UP Los Baños",match:["UP Los"],role:"Public developer of Bt eggplant EE-1",src:["bpi_ffp","fas24"]},
 {name:"DA-PhilFIDA",match:["PhilFIDA"],role:"Public developer of Bt cotton",src:["fas24"]},
 {name:"Nestlé Philippines",role:"Manufacturer named in product records",src:["philstar01","nestle01","justfood01"]},
 {name:"Novartis / Gerber",role:"Manufacturer named in product records",src:["justfood01","novartis"]},
 {name:"Foodmart Enterprises",role:"Distributor named in a 2001 product test",src:["philstar01"]},
 {name:"Purefeeds Corp.",role:"Distributor named in a rice contamination report",src:["bulatlat"]}
];
// BPI dry-season 2021–22 GM corn area by region (hectares)
const HECTARES = {CAR:6107,"1":80792,"2":138288,"3":33157,"4A":2236,"4B":12466,"5":8829,"6":17892,"7":300,"8":0,"9":1709,"10":65966,"11":1819,"12":17830,"13":1962,ARMM:1762};
const REGION_NAMES = {NCR:"Metro Manila",CAR:"Cordillera","1":"Ilocos","2":"Cagayan Valley","3":"Central Luzon","4A":"Calabarzon","4B":"Mimaropa","5":"Bicol","6":"Western Visayas","7":"Central Visayas","8":"Eastern Visayas","9":"Zamboanga Peninsula","10":"Northern Mindanao","11":"Davao","12":"Soccsksargen","13":"Caraga",ARMM:"ARMM (now BARMM)"};
