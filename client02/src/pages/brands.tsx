import React from 'react';
import Link from 'next/link';

// Define a type for your brand data
interface Brand {
  name: string;
  image: string;
  link?: string; // Make the link property optional
  description: string;
}

const brandData: Brand[] = [
  //{ name: 'Dr. Bronner\'s', image: '/drbronlogo.jpg', link: 'https://drbronner.com', description: 'High-quality toothpaste, soaps, lotions, hair concotions, and more. \n For those who want to the purest toothpastes and soaps.'},
  //{ name: 'Bambu', image: '/bambulogo.webp', link: 'https://www.bambuhome.com/', description: 'All the home bambooware you would ever need. Spoons, plates, cookware, straws, bowls, and whatever else. \n For those who need the higher quality and everyday tools that aren\'t full of plastic.' },
  { name: 'Vanman', image: '/vanmanlogo.jpg', link: 'https://www.vanman.shop/', description: 'Hop on in, he\'s taking down big toothpaste! One of the originals in tallow balms for all purposes, lip balms, premium tooth powder, the new esoteric methods of living, and big plans of an A-Z line for everything you can think of. For those with dental and skincare needs' },
  { name: 'Primal Life Organics', image: '/primallifelogo.png', link: 'https://www.primallifeorganics.com/', description: 'Revolutionizing our personal care industry through eliminating harmful and dangerous toxins that pollute and destroy our bodies. For those looking for non-toxic skin hair and dental products with deodorant, balms, different lotions, sun protection, shaving cream, brushes and toothpowders and pastes, and more.' },
  { name: 'Primally Pure', image: '/primallyPureLogo.png', link: 'https://www.primallypure.com/', description: 'A more primal and natural way to live with the best quality products in hair and body, skin, and basic home personal care. For those looking for soaps, candles, shampoos, sprays, balms, oils, cleansers, masks, and skin-specific regimens.' },
  { name: 'Sol Gym', image: '/solgymLogo.webp', link: 'https://www.solgym.org/', description: 'Pure cotton clothing for the gym bros and all the organic gym apparel you need. For those gym bros that care about all aspects of their health' },
  { name: 'Sol Scents', image: '/solScentsLogo.png', link: 'https://www.solscents.com/', description: 'High-quality scents not pumped full of cheap chemicals and fragrances and using the best ingredients for to always smell good whatever the occassion. For those who want good smelling fragrance that isn\'t toxic.' },
  { name: 'Ryker Clothing', image: '/rykerLogo.avif', link: 'https://www.rykerclothingco.com/', description: 'Polyester, rayon, elastane... it\'s all just another word for plastic. You\'re wrapping your entire body (and down there) with endocrine disrupting plastic. \n For those seeking natural fiber gym clothing like wool, bamboo, cotton, hemp, and tencel without the endocrine disrupting plastic-based synthetic fibers.'},//'One of the first steps towards detoxing your life is by finally removing the toxins and chemicals in our water that destroy our skin hair and overall well being. For those looking for shower filters to cleanse and purify their life from chlorine and other heavy metals.' },
  { name: 'Health y Sol', image: '/healthysolLogo.webp', link: 'https://healthysolsoap.com/', description: 'All organic natural ingredient tallow soaps and tallow products so good and so delicious that you could eat it! For those looking for tallow liquid and bar soaps and tallow balms.'},
  { name: 'Rowe Casa Organics', image: '/roweCasaLogo.png', link: 'https://rowecasaorganics.com/', description: 'Safe, natural, and non-toxic products that you can trust. For those looking for supplements and wellness products, hair and body care, and other personal care products.'},
  { name: '(Better) Biöm', image: '/biomLogo.webp', link: 'https://betterbiom.com/', description: 'NO BS products without questionable ingredients and compromising products. For those looking for tooth tablets, mouthwash, floss, toothpaste, and cleansers.'},
  { name: 'Organic Jaguar', image: '/organicJaguarLogo.webp', link: 'https://organicjaguar.com/', description: 'Providing you amazing natural products that make you happier and healthier. For those looking for everything from shower filters to underwear and lotions, balms, shampoo, and more.'},
  { name: 'FountainHead Hair', image: '/fountainheadLogo.webp', link: 'https://fountainheadhair.shop/', description: 'Natural handmade hair care providing restorative and healing products. For those looking for natural shampoos and hair oils.'},
  
  { name: 'Honey Girl Organics', image: '/honeyGirlLogo.webp', link: 'https://honeygirlorganics.com/', description: 'Toxin–free USDA certified organic clean beauty powered by bees. For those looking for creams, serums, balms, masks, and lotions.'},
  { name: 'Kossma', image: '/kossmaLogo.webp', link: 'https://kossma.com/', description: 'Ancestral low PUFA animal-based skincare. For those looking for serums, oils, balms, and supplements.'},
  { name: 'HONOR', image: '/honorLogo1.webp', link: 'https://honorskinbody.com/', description: 'Nontoxic holistic and nourishing skincare and makeup. For those looking for baby skin and hair care, cleansers, and more.'},
  
  { name: 'SEVO', image: '/sevoLogo.webp', link: 'https://sevo-skincare.com/', description: 'Anti-aging skincare working as hard as you. For those looking for morning and evening serums and methylene blue tallow based balms and deodorants.'},
  { name: 'Ancient Healings', image: '/ancientHealingLogo.avif', link: 'https://ancient-healings.com/?ref=wcjqfepj', description: 'Tallow-based solutions to every problem, helping you replace your chemical cosmwtics with natural alternatives. For those looking for balms, tooth powders, bug balms, deodorant, wellness serums, tallow soaps, and more.'},
  { name: 'Chaparral Theory', image: '/chaparralTheoryLogo.avif', link: 'https://chaparraltheory.com/', description: 'Herbal-infused, tallow based skincare made without essential oils, grass fed & finished, with wild organic herbs and low PUFA oils. For those looking for balms, cleansers, hydrosols, salts, serums, masks, and other herbal and tallow remedies.'},

  { name: 'Blinking Owl Acres', image: '/blinkingOwlLogo.webp', link: 'https://blinkingowlacres.com/', description: 'Holistic makeup and skincare with the highest quality ingredients and the most natural, wholesome products. For those looking for makeup sets, foundations, primers, balms, serums, oils, and skincare rituals and kits.'},
  //{ name: 'Circular Bodies', image: '/circularBodiesLogo.png', link: 'https://circularbodies.com/', description: 'Biodegradable products for your home and body using non-toxic recipes that are safe for you and the earth. For those looking for sun creams, deodorants, bars, balms, sprays, and zero waste biodegradable kits.'},
  { name: 'Wonder Oral', image: '/wonderOralLogo.png', link: 'https://wonderoralwellness.com/', description: 'Holistic oral wellness products that are effective and toxic-free for happy smiles and cavity free teeth. For those looking for dental kits, toothbrushes, toothpowders, floss, and oral education products.'},
  { name: 'RAW Royal Jelly', image: '/rawRoyalJelly.avif', link: 'https://rawroyaljelly.com/', description: 'The name says it all. Premium high-quality and RAW royal jelly, a food of royalty. For those looking for superfood for their reproductive health, skin health, immune system, and energy.'},
  { name: 'Thomas Reeves Co', image: '/thomasReevesLogo.avif', link: 'https://thomasreevesco.com/', description: 'Healthy holistic estrogenic free soaps. Helping you Become a Better Man, Naturally. For those looking for quality handmade soaps.'},


  //'One of the first steps towards detoxing your life is by finally removing the toxins and chemicals in our water that destroy our skin hair and overall well being. For those looking for shower filters to cleanse and purify their life from chlorine and other heavy metals.' },
  //{ name: 'OSEA Malibu', image: '/osealogo.png', link: 'https://oseamalibu.com', description: 'From the beautiful California coast, all the skincare and personal care you need from the sea, with seaweed-infused products and cleaner beauty that helps with all different ailments - aging, moisturization. For those blue sparkling ocean lovers that want an exotic skincare products and personal care from the great blue.' },
  //{ name: 'Seek BAMBOO', image: '/seekblogo.png', link: 'https://www.seekbamboo.com/', description: 'Why the prevalence of plastics? Seek BAMBOO solves this question with eco-friendly, plastic-free, natural, and chemical free haircare, skincare, and oral care. For those who want quality shampoo bars, bamboo body products, body sponges, great bamboo T.P, and refreshing oral products.' },
  // { name: 'Zero Waste Outlet', image: '/zwologo.avif', link: 'https://www.zerowasteoutlet.com/', description: 'Providing the highest-quality zero-waste environmentally friendly plastic-free products at the lowest prices possible. For those looking for everyday bathroom, kitchen, travel, laundry, and cleaning products that are free of our common toxic waste and materials.' },
  //{ name: 'Fair Indigo', image: '/findigologo.webp', link: 'https://www.fairindigo.com/', description: 'Fair-trade pure organic cotton cloting reducing the use of harmful pesticides, cleaner clothing dyes, and more natural and clean apparel. For men and women looking for tees, sweaters, dresses, jackets, and pants.' },
  //{ name: 'Harvest & Mill', image: '/harvestmilllogo.webp', link: 'https://www.harvestandmill.com/', description: '100% organic cotton clothing all sourced from the United States. For those seeking organic, natural clothing.' },
  //{ name: 'Goodwear', image: '/goodwearlogo2.png', link: 'https://www.goodwear.com/', description: 'One of the best American-made authentic brands manufacturing premium cotton staples since 1983 with the highest-quality classic apparel. For anyone looking for anything from short to long sleeves, shorts, sweatpants, hoodies, sweatshirts, henleys, polos, crewnecks, fleeces, and other timeless apparel.' },
  //{ name: 'Lumineux', image: '/lumineuxLogo.avif', link: 'https://www.lumineuxhealth.com/', description: 'Better oral care with plant and mineral rich formulas that balance out your microbiome without posioning your mouth with industrial waste and SLS. For those looking for mouthwash, whitening tools, toothpaste, and toothbrushes.' },
  //{ name: 'Ettitude', image: '/ettitudeLogo.png', link: 'https://www.ettitude.com/', description: 'Luxurious soft and toxin-free bedding and bath products made with organic bamboo that boosts your sleep and keeps you healthy. For those looking for duvets, bed sheets, mattresses, bathrobes, pillows, pillowcases, hair towels, and basic bedding neccessities.' },
  //{ name: 'Alaffia', image: '/alaffiaLogo.png', link: 'https://www.alaffia.com/', description: 'Nourishing hand-crafted shea butter products for skin and hair. For those in need of body washes, bubble baths, lotions, balms, butters, pils, soaps, moisturizers, cleansers, conditioners, and hair cremes.' },
  //{ name: 'Life Without Plastic', image: '/lifewithoutplasticlogo.jpg', link: 'https://www.lifewithoutplastic.com/', description: 'All the plastic free alternatives with stainless steel, linen, muslin, cotton, all other natural accessories. For those that want those random everyday non-plastic accessories, from food containers to different types of bags.' },
  //{ name: 'Klean Kanteen', image: '/kleanKanteenLogo.webp', link: 'https://www.kleankanteen.com/', description: 'The best stainless steel water bottles with no cheap plastics and with all the related accessories you\'ll need. For all those that need a strong durable water bottle that won\'t have plastics leached into it every second.' },
  //{ name: 'Toad & Co (only Organic Pages)', image: '/toadCoLogo.webp', link: 'https://www.toadandco.com/', description: 'While being a sustainable company, not all their products are fully organic, so we only source from their organic pages. For good organic clothing.' },
  //{ name: 'Tushy', image: '/tushyLogo.png', link: 'https://www.hellotushy.com/', description: 'Changing the future of your hole bathroom experience with products that customers loose their sh!t over for cleaner personal hygiene, quality of passing, and cleaning. For those looking for bidets, squat stools, toilet papers, toilet cleaners, and bum towels.' },
  //{ name: 'Cotton Natural', image: '/cottonnaturalLogo.png', link: 'https://www.cottonnatural.com/', description: 'That casual beach resort holiday style clothing that makes you feel the sea breeze blowing in your face, but made with pure 100% Peruvian Pima cotton. For those wanting that beachy resort styled cotton tops, shorts, skirts, dresses, pants, and all basic clothing.' },
  //{ name: 'SAINT', image: '/saintLogo.png', link: 'https://saintoralhealth.com/', description: 'Saint-like oral products developed with natural ingredients free of everything bad providing cleaner safer oral care. For those looking for toothpastes, flosses, toothbrushes, whitening tools, and tongue scrapers.' },
  // { name: 'Medley Home', image: '/medleyLogo.png', link: 'https://www.medleyhome.com/', description: 'Living made to last - building a healthier way of living by producing natural eco-certified high-quality materials for comfy and resilient furniture. For those looking for sofas, sectionals, chairs, bedroom needs, dining furniture, accents, and all the everyday furniture we use.' },
  //{ name: 'Pronounced Products', image: '/pronouncedLogo1.webp', link: 'https://www.pronouncedproducts.com/', description: 'Finally. Products you can pronounce. Seed oil free and toxin free. Currently serving you a breezy honey borboun soap and styling pomade.' },
  //{ name: 'Jolie Skin Co', image: '/jolieLogo.png', link: 'https://www.jolieskinco.com/', description: 'One of the first steps towards detoxing your life is by finally removing the toxins and chemicals in our water that destroy our skin hair and overall well being. For those looking for shower filters to cleanse and purify their life from chlorine and other heavy metals.' },

];

const BrandsPage = () => {
  return (
    <div className="bg-white py-10">
      <br></br><br></br><br></br>
      <div className="container mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Brands & Retailers</h1><br></br><br></br><br></br>
        {/*<p className="text-gray-600 mb-8">Official list of brands coming soon. Any retailers interested in joining our platform — contact us <Link target="_blank" href="https://www.instagram.com/searchecomm/">@searchecomm</Link> on IG or <Link target="_blank" href="https://twitter.com/searchecomm">X</Link> or at our Contact page</p><br></br>
*/}
        {/*<p className="text-gray-600 mb-8">Here are the amazing brands and retailers we bring to you...</p><br></br>*/}
        <p className="text-gray-600 mb-8 ml-4 text-left"><b><u>{brandData.length}</u> Online Stores</b></p>
      </div>
    
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {brandData.map((brand, index) => (
          <div key={index} className="bg-gray-100 p-4 rounded-md text-center">
            {brand.link ? (
              <Link target="_blank" href={brand.link} passHref>
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="mx-auto h-75 w-75"
                  />
                  <br></br>
                  <p className="text-lg font-semibold">{brand.name}</p>
                  <br></br><br></br>
                  <p className='text-lg'>{brand.description}</p>

              </Link>
            ) : (
              // Render a div without a link if link is undefined
              <>
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="mx-auto h-75 w-75"
                />
                <br></br>
                <p className="text-lg font-semibold">{brand.name}</p>
              </>
            )}
          </div>
        ))}
      </div>
      <br></br><br></br><br></br><br></br>
      <p className="email-list text-gray-600 mb-8 float-center text-center">
        <Link href="/list">Want to find more brands that <i>aren't</i> on our site yet & their best products? Click here!</Link>
      </p>
    </div>
  );
};

export default BrandsPage;
