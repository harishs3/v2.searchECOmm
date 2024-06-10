import React, { useState } from 'react';
import Link from 'next/link';

interface Product {
  name: string;
  link: string;
}

interface SiteDetail {
  name: string;
  description: string;
  products: Product[];
  link: string;
}

interface CategoryItem {
  title: string;
  sites: SiteDetail[];
}

interface CategoryBoxProps {
  category: CategoryItem;
}

const ProductList: React.FC<{ products: Product[] }> = ({ products }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleProductList = (event: React.MouseEvent) => {
    event.stopPropagation();  // Prevent the click from affecting parent components
    setIsOpen(!isOpen);
  };

  if (!products.length) {
    console.log("No products to display.");
    return null;
  }

  return (
    <div>
      <button onClick={toggleProductList} className="product-toggle">
        {isOpen ? 'Hide Best Products' : 'Show Best Products'}
      </button>
      {isOpen && (
        <ul className="product-list">
          {products.map((product, idx) => (
            <li key={idx}>
              <Link className="product-link" target="_blank" href={product.link}>{product.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};


const SiteBox: React.FC<{ site: SiteDetail }> = ({ site }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSiteInfo = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation(); // Prevent the event from affecting parent components
    setIsOpen(!isOpen);
  };

  return (
    <div className={`site-detail ${isOpen ? 'open' : ''}`}>
      <button onClick={toggleSiteInfo} className="text-lg font-bold">
        {site.name}
      </button>
      {isOpen && (
        <div className="site-info">
          <p>{site.description}</p>
          <a href={site.link} target="_blank" rel="noopener noreferrer" className="site-link">Visit Website</a>
          <ProductList products={site.products} />
        </div>
      )}
    </div>
  );
};

const CategoryBox: React.FC<CategoryBoxProps> = ({ category }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleCategory = (event: React.MouseEvent<HTMLHeadingElement>) => {
    event.stopPropagation(); // Prevent propagation to ensure only this event is handled
    setIsOpen(!isOpen);
  };

  return (
    <div className="category-box">
      <h3 className="category-title" onClick={toggleCategory}>
        {category.title}
      </h3>
      {isOpen && (
        <div className="category-content">
          {category.sites.map((site, index) => (
            <SiteBox key={index} site={site} />
          ))}
        </div>
      )}
    </div>
  );
};

const Catalog = () => {
  const categories: CategoryItem[] = [
    {
      title: "Skin & Hair Care",
      sites: [
        {
          name: "Primally Pure",
          description: "A more primal and natural way to live with the best quality products in hair and body, skin, and basic home personal care. For those looking for soaps, candles, shampoos, sprays, balms, oils, cleansers, masks, and skin-specific regimens.",
          products: [
            { name: "Body Butter", link: "https://primallypure.com/products/body-butter-almond-vanilla?variant=8643145731" },
            { name: "Deodorant (Blue Tansy)", link: "https://primallypure.com/products/blue-tansy-deodorant?variant=12598067462228" },
            { name: "Cleansing Oil", link: "https://primallypure.com/products/cleansing-oil-normal-skin?variant=17074866374" }
          ],
          link: "https://primallypure.com"
        },

        {
          name: "Vanman",
          description: "Hop on in, he\'s taking down big toothpaste! One of the originals in tallow balms for all purposes, lip balms, tooth powder, the new esoteric methods of living, and big plans of an A-Z line for everything you can think of. For those with dental and skincare needs",
          products: [
            { name: "Tallow Balm", link: "https://vanman.shop/products/vanmans-tallow-honey-balm-2-oz" },
            { name: "Toothpowder", link: "https://vanman.shop/collections/vanman-collection/products/pre-order-vanmans-miracle-tooth-powder-mint-bone-2-oz" },
            { name: "Tallow & Honey Soap", link: "https://vanman.shop/products/new-vanmans-tallow-honey-soap?pr_prod_strat=e5_desc&pr_rec_id=6a2bc7ded&pr_rec_pid=8019970261200&pr_ref_pid=6620748611792&pr_seq=uniform" },

          ],
          link: "https://vanman.shop"
        },
        {
          name: "Be Well",
          description: "Skincare clean as the food you use to fuel your body: 'if you wouldn't put it in your mouth, it shouldn't be on your skin'. For those looking for deodorants, toners, creams, oils, and other self and skincare products.",
          products: [
            { name: "The Best Deodorant", link: "https://bewellcompany.com/products/the-best-deodorant" },
            { name: "Body Oils", link: "https://bewellcompany.com/products/set-of-three-body-oils" },
            { name: "Detox Mask", link: "https://bewellcompany.com/products/detox-masks-with-probiotics" },

          ],
          link: "https://bewellcompany.com"
        },
        {
          name: "Health y Sol",
          description: "All organic natural ingredient tallow soaps and tallow products so good and so delicious that you could eat it! For those looking for tallow liquid and bar soaps and tallow balms.",
          products: [
            { name: "Grass Fed Tallow Soap", link: "https://healthysolsoap.com/collections/best-sellers/products/organic-grass-fed-tallow-soap" },
            { name: "Tallow & Honey Liquid Soap", link: "https://healthysolsoap.com/collections/best-sellers/products/tallow-honey-liquid-soap?variant=44680355872990" },
            { name: "Tallow and Zinc Sun Balm", link: "https://healthysolsoap.com/collections/best-sellers/products/sun-grazer-grass-fed-tallow-sun-balm" },

          ],
          link: "https://healthysolsoap.com"
        },
        {
          name: "Fat and the Moon",
          description: "Herbalist formulated care for the face, body, hair, and bathroom. For those looking for quality shampoos, body creams, and plant based concotions.",
          products: [
            { name: "Lavender Cocoa Dry Shampoo", link: "https://www.fatandthemoon.com/products/lavender-cocoa-dry-shampoo" },
            { name: "All Cream", link: "https://www.fatandthemoon.com/products/all-cream" },
            { name: "Sensitive Pit Cream", link: "https://www.fatandthemoon.com/products/sensitive-pit-cream" },

          ],
          link: "https://fatandthemoon.com"
        },
        {
          name: "Circular Bodies",
          description: "Handcrafted products with earth-based simple ingredients 100% biodegradable and caring for your health. For those looking for bars, deodorants, balms, and creams.",
          products: [
            { name: "Coconut Home Bar", link: "https://www.circularbodies.com/collections/all/products/everything-home-bar" },
            { name: "Tinted Lip Balm", link: "https://www.circularbodies.com/collections/all/products/tinted-lip-balm-1" },
            { name: "Hemp Cream", link: "https://www.circularbodies.com/collections/all/products/calm-body-cream-lavender" },

          ],
          link: "https://circularbodies.com"
        },
        {
          name: "Sky Organics",
          description: "Simple botanical based products with quality sustainable single ingredients solutions. For those looking for single to limited ingredient oils, butters, and balms.",
          products: [
            { name: "Organic Castor Oil", link: "https://skyorganics.com/products/organic-castor-oil" },
            { name: "Vitamin E Infused Coconut Oil", link: "https://skyorganics.com/products/vitamin-e-infused-coconut-oil" },
            { name: "Organic Shea Butter", link: "https://skyorganics.com/products/organic-unrefined-shea-butter-8oz" },

          ],
          link: "https://skyorganics.com"
        },
        {
          name: "FountainHead Hair",
          description: "Natural handmade hair care providing restorative and healing products. For those looking for natural shampoos and hair oils.",
          products: [
            { name: "Honey & Maca Root Shampoo", link: "https://fountainheadhair.shop/products/shampoo" },
            { name: "Rosemary & Lavender Growth Oil", link: "https://fountainheadhair.shop/products/rosemary-lavender-growth-oil" },

          ],
          link: "https://fountainheadhair.shop"
        },
        {
          name: "Toups&Co Organics",
          description: "Handcrafted products from nourishing, organic real ingredients free of synthetic toxins. For those loking for balms, oils, soaps, and makeup.",
          products: [
            { name: "Frankincense Face Balm", link: "https://toupsandco.com/products/tallow-frankincense-face-balm" },
            { name: "Reparative Serum", link: "https://toupsandco.com/products/reparative-serum" },
            { name: "Seabuckthorn Cleansing Oil", link: "https://toupsandco.com/products/seabuckthorn-cleansing-oil" },

          ],
          link: "https://toupsandco.com"
        },
        {
          name: "Dandelion Naturals",
          description: "Handcrafted products made with pure, simple ingredients from nature. For those looking for soap, shampoo, conditioner & lotion bars, salves & balms, and tallow skincare.",
          products: [
            { name: "Tallow Shave Bar Soap", link: "https://dandelionnaturals.com/product/be-happy-shave-bar/" },
            { name: "Cedar Sage Conditioner Bar", link: "https://dandelionnaturals.com/product/cedar-sage-conditioner-bar/" },
            { name: "All Purpose Salve", link: "https://dandelionnaturals.com/product/all-purpose-salve/" },

          ],
          link: "https://dandelionnaturals.com"
        },
        {
          name: "Malina New York",
          description: "Organic natural handmade skincare. For those looking for holistic nontoxic moisturizers, soaps, sprays, and other personal care products.",
          products: [
            { name: "Linden Tallow Soap", link: "https://www.malinanewyork.com/product-page/organic-linden-tallow-honey-soap" },
            { name: "Organic Grapefruit Natural Deodorant", link: "https://www.malinanewyork.com/product-page/grapefruit-natural-deodorant" },
            { name: "Organic Anti-Aging Face Serum", link: "https://www.malinanewyork.com/product-page/anti-aging-face-serum" },

          ],
          link: "https://malinanewyork.com"
        },
        {
          name: "Blinking Owl Acres",
          description: "Holistic skincare and makeup with clean ingredients avoiding harmful preservatives and surfactants. For those looking for holistic cleansers, serums, oils, balms, and makeup collections.",
          products: [
            { name: "Herbal Oil Cleanse", link: "https://www.blinkingowlacres.com/collections/acne-rosacea-detox-collection/products/herbal-oil-cleanse" },
            { name: "Lip Color", link: "https://www.blinkingowlacres.com/collections/lips/products/lip-color?variant=42758071320747" },
            { name: "Lash Pomade", link: "https://www.blinkingowlacres.com/products/lash-pomade" },

          ],
          link: "https://blinkingowlacres.com"
        },
        {
          name: "Organic Jaguar",
          description: "Providing you amazing natural products that make you happier and healthier. For those looking for everything from shower filters to underwear and lotions, balms, shampoo, and more.",
          products: [
            { name: "OJ Shower Filter", link: "https://organicjaguar.com/products/shower-filter" },
            { name: "Organic Cotton Boxers ", link: "https://organicjaguar.com/products/organic-cotton-boxers" },
            { name: "Body Lotion", link: "https://organicjaguar.com/products/lotion" },

          ],
          link: "https://organicjaguar.com"
        },
        {
          name: "HONOR",
          description: "Nontoxic holistic and nourishing skincare and makeup. For those looking for baby skin and hair care, cleansers, and more.",
          products: [
            { name: "Calm & Clear Set", link: "https://honorskinbody.com/products/calm-clear-set" },
            { name: "Body Balm", link: "https://honorskinbody.com/products/the-balm" },
            { name: "Deodorant", link: "https://honorskinbody.com/products/deodorant?_fid=00ea8cebc&_pos=8&_ss=c&variant=44344104812800" },

          ],
          link: "https://honorskinbody.com"
        },
        {
          name: "Sun & Moon",
          description: "Organic tallow based skincare that helps your skin heal. For those looking for quality tallow products.",
          products: [
            { name: "Simple One Tallow Balm", link: "https://sunandmoo.com/collections/bestselling-products/products/unscented-tallow-balm" },
            { name: "Age Reverse Tallow Balm", link: "https://sunandmoo.com/collections/bestselling-products/products/whipped-honey-balm?variant=42956605915372" },
            { name: "The Healer Tallow Balm", link: "https://sunandmoo.com/collections/bestselling-products/products/the-healer?variant=43730739265772" },

          ],
          link: "https://sunandmoo.com"
        },
        {
          name: "Oak & Sage",
          description: "Handcrafted tallow based natural skincare. For those looking for creams, salves, balms, exfoliants, and sunscreen.",
          products: [
            { name: "Everywhere Cream", link: "https://www.oaksageskincare.com/product-page/all-over-cream" },
            { name: "Youthful Cream", link: "https://www.oaksageskincare.com/product-page/youthful-cream" },
            { name: "Mineral Sunscreen", link: "https://www.oaksageskincare.com/product-page/mineral-sunscreen" },

          ],
          link: "https://oaksageskincare.com"
        },
        {
          name: "Each & Every",
          description: "Natural skincare with safe ingredients and good sourcing. For those looking for deodorants, body washes, cleansers, and haircare products.",
          products: [
            { name: "Lavender & Lemon Natural Deodorant", link: "https://eachandevery.com/products/lavender-lemon" },
            { name: "Body Wash Trio", link: "https://eachandevery.com/products/body-wash-trio" },
            { name: "Gentle Face Cleanser", link: "https://eachandevery.com/products/pristine-clean-gentle-facial-cleanser" },

          ],
          link: "https://eachandevery.com"
        },
        {
          name: "Soft n Fat",
          description: "Handcrafted tallow based natural skincare. For those looking for face and body serums, cleansers, and balms.",
          products: [
            { name: "Chamomile Whipped Tallow", link: "https://softnfat.com/products/calendula-chamomile-whipped-tallow?variant=43429831966952" },
            { name: "Nourish Serum", link: "https://softnfat.com/products/nourish-serum" },
            { name: "Sol Day Balm", link: "https://softnfat.com/products/sol-day-balm" },

          ],
          link: "https://softnfat.com"
        },
        {
          name: "Honey Girl Organics",
          description: "Toxin–free USDA certified organic clean beauty powered by bees. For those looking for creams, serums, balms, masks, and lotions.",
          products: [
            { name: "Face & Eye Crème - Organic", link: "https://honeygirlorganics.com/collections/all/products/face-eye-cream-3" },
            { name: "The Lotion - Organic", link: "https://honeygirlorganics.com/collections/all/products/the-lotion-1" },
            { name: "Facial Cleanser & Makeup Remover - Organic", link: "https://honeygirlorganics.com/collections/all/products/facial-cleanser-makeup-remover-1" },

          ],
          link: "https://honeygirlorganics.com"
        },
        {
          name: "Kossma",
          description: "Ancestral low PUFA animal-based skincare. For those looking for serums, oils, balms, and supplements.",
          products: [
            { name: "Chamomile Cleansing Gel", link: "https://kossma.com/collections/frontpage/products/chamomile-cleanser" },
            { name: "Marshmalow Hydrosol", link: "https://kossma.com/collections/skincare/products/marshmallow-hydrosol" },
            { name: "Tallow Beauty Balm", link: "https://kossma.com/collections/skincare/products/tallow-beauty-balm" },

          ],
          link: "https://kossma.com"
        },
        {
          name: "Santa Cruz Paleo",
          description: "Simple natural products with limited ingredients. For those looking for tallow based 1-5 ingredient products.",
          products: [
            { name: "Beef Tallow", link: "https://santacruzpaleo.com/collections/grass-fed-beef-tallow/products/beef-tallow" },
            { name: "Bee & Beef Balm", link: "https://santacruzpaleo.com/collections/grass-fed-beef-tallow/products/bee-beef-balm-4-pack" },
            { name: "Beef Tallow Beeswax and Honey Moisturizer", link: "https://santacruzpaleo.com/products/beef-tallow-beeswax-and-honey-moisturizer?pr_prod_strat=e5_desc&pr_rec_id=d5044ebfe&pr_rec_pid=9221594775849&pr_ref_pid=8910822375721&pr_seq=uniform" },

          ],
          link: "https://santacruzpaleo.com"
        },
        {
          name: "Thomas Reeves Co",
          description: "Natural organic estrogenic-free soaps for men. Veteran-owned. For those looking for quality scented manly soaps",
          products: [
            { name: "Rise N Grind Soap", link: "https://thomasreevesco.com/collections/all-natural-handmade-bar-soap-for-men/products/rise-n-grind?variant=42504237875391" },
            { name: "Black Tie Tailgate Soap", link: "https://thomasreevesco.com/collections/all-natural-handmade-bar-soap-for-men/products/black-tie-tailgate?variant=42504232501439" },
            { name: "Midnight Royal Tea Soap", link: "https://thomasreevesco.com/collections/all-natural-handmade-bar-soap-for-men/products/midnight-royaltea?variant=42504234533055" },

          ],
          link: "https://thomasreevesco.com"
        },
        {
          name: "Rowe Casa Organics",
          description: "Safe, natural, and non-toxic products that you can trust. For those looking for supplements and wellness products, hair and body care, and other personal care products.",
          products: [
            { name: "Tart Cherry Sleep Support", link: "https://www.rowecasaorganics.com/collections/customer-favorites/products/tart-cherry-sleep-support-16-oz?variant=36948218216597" },
            { name: "Hair Spritz", link: "https://www.rowecasaorganics.com/collections/customer-favorites/products/hair-spritz" },
            { name: "Shampoo Bar", link: "https://www.rowecasaorganics.com/collections/customer-favorites/products/shampoo-bar-4oz" },
            { name: "Magnesium Cream", link: "https://www.rowecasaorganics.com/collections/customer-favorites/products/magnesium-cream-4-oz" },

            
          ],
          link: "https://rowecasaorganics.com"
        },
        {
          name: "Carina Organics",
          description: "Clean all-natural body and skincare products. For those looking for all body, face, and baby care products.",
          products: [
            { name: "Botanical Therapeutic - Tree Essence Shampoo & Body Wash", link: "https://www.carinaorganics.com/products/botanical-therapeutics-shampoo-body-wash?variant=12552369475" },
            { name: "Baby Shampoo & Body Wash", link: "https://www.carinaorganics.com/collections/shampoo-body-wash/products/baby-shampoo-body-wash?variant=12552411843" },
            { name: "Daily Face Wash", link: "https://www.carinaorganics.com/products/daily-face-wash" },

            
          ],
          link: "https://carinaorganics.com"
        },
        {
          name: "Apple Valley Natural Soap",
          description: "Natural organic products healing hair and skin using sustainable, nutrient dense, yet simple ingredients. For those looking for all types of soaps and bathroom essentials.",
          products: [
            { name: "MAN 2.0 Body, Shampoo and Shaving Bar", link: "https://www.applevalleynaturalsoap.com/man-2-0-body-shampoo-and-shaving-bar/" },
            { name: "Acne Battle Face and Body Bar", link: "https://www.applevalleynaturalsoap.com/acne-battle-face-and-body-bar/" },
            { name: "Organic Moroccan Argan Oil | Natural Skin Beauty Oil", link: "https://www.applevalleynaturalsoap.com/pure-organic-argan-oil-natural-skin-beauty-oil/" },
            { name: "Natural Deodorant Creme (Regular & Unscented)", link: "https://www.applevalleynaturalsoap.com/natural-deodorant-creme-regular-unscented/" },
          ],
          link: "https://applevalleynaturalsoap.com"
        },

      ]
    },
    {
      title: "Oral Care",
      sites: [
        {
          name: "Primal Life Organics",
          description: "Revolutionizing our personal care industry through eliminating harmful and dangerous toxins that pollute and destroy our bodies. For those looking for non-toxic skin hair and dental products with deodorant, balms, different lotions, sun protection, shaving cream, brushes and toothpowders and pastes, and more.",
          products: [
            { name: "Toothpowder Package", link: "https://www.primallifeorganics.com/collections/best-sellers/products/dirty-mouth-primal-package" },
            { name: "Toothpaste", link: "https://www.primallifeorganics.com/collections/best-sellers/products/natural-toothpaste" },
            { name: "Dental Detox Kit", link: "https://www.primallifeorganics.com/collections/best-sellers/products/oral-detox-package" },

          ],
          link: "https://primallifeorganics.com"
        },
        {
          name: "Biöm",
          description: "NO BS products without questionable ingredients and compromising products. For those looking for tooth tablets, mouthwash, floss, toothpaste, and cleansers.",
          products: [
            { name: "NOBS Tooothpaste Tablets", link: "https://betterbiom.com/collections/all-products/products/nobs-toothpaste-tablets" },
            { name: "Swish Mouthwash", link: "https://betterbiom.com/collections/all-products/products/swish-mouthwash" },
            { name: "H2.O Facial Cleanser", link: "https://betterbiom.com/collections/all-products/products/h2o-facial-cleanser" },

          ],
          link: "https://betterbiom.com"
        },
        {
          name: "RiseWell",
          description: "Clean effective fluoride free oral care powered by hydroxyapatite. For those looking for toothpastes, mouthwashes, and other trustworthy oral products.",
          products: [
            { name: "Mineral Toothpaste", link: "https://risewell.com/products/mineral-toothpaste" },
            { name: "Balancing Mouthwash", link: "https://risewell.com/products/balancing-mouthwash" },
            { name: "a-HA Mints", link: "https://risewell.com/products/a-ha-mints" },

          ],
          link: "https://risewell.com"
        },
        {
          name: "Wonder Oral",
          description: "Natural toxin-free holsitic oral wellness products. For those looking for tootthpowders, floss, toothbrushes, and oral care education.",
          products: [
            { name: "Peppermint Tooth Powder", link: "https://wonderoralwellness.com/collections/all-products/products/peppermint-tooth-powder?variant=44730962116912" },
            { name: "Natural Silk Floss", link: "https://wonderoralwellness.com/collections/all-products/products/silk-floss" },
            { name: "Bamboo Toothbrush", link: "https://wonderoralwellness.com/collections/all-products/products/adult-toothbrush" },

          ],
          link: "https://wonderoralwellness.com"
        },


      ]
    },
    {
      title: "Bathroom",
      sites: [

      ]
    },
    {
      title: "Home",
      sites: [
        {
          name: "Branch Basics",
          description: "Non toxic cleaning products that help you toss the toxins. For those looking for safe cleaning products for the home.",
          products: [
            { name: "Premium Starter Kit", link: "https://branchbasics.com/collections/all/products/starter-kit-oxygen-boost?variant=42885177409700" },
            { name: "The Concentrate", link: "https://branchbasics.com/collections/refills/products/the-concentrate" },
            { name: "Oxygen Boost", link: "https://branchbasics.com/collections/refills/products/oxygen-boost" },

          ],
          link: "https://branchbasics.com"
        },
        {
          name: "Force of Nature Clean",
          description: "Toxin free powerful DIY cleaning with 3 simple ingredients. For those looking for cleaning and laundry sets and laundry detergent.",
          products: [
            { name: "Starter Kit", link: "https://www.forceofnatureclean.com/shop/starter-kit/" },
            { name: "Laundry Detergent Sheets", link: "https://www.forceofnatureclean.com/shop/laundry-detergent-sheets/" },
            { name: "Activator Capsules", link: "https://www.forceofnatureclean.com/shop/activator-capsules/" },

          ],
          link: "https://forceofnatureclean.com"
        },
        {
          name: "Azuna Fresh",
          description: "Toxin free powerful DIY cleaning with 3 simple ingredients. For those looking for cleaning and laundry sets and laundry detergent.",
          products: [
            { name: "Luve Glass Whole Home", link: "https://azunafresh.com/products/luxe-glass-whole-home-kit?variant=40706023260265" },
            { name: "Whole Home Glass & Wipes Premium Starter Kit", link: "https://azunafresh.com/products/whole-home-glass-wipes-premium-starter-kit?variant=40798404018281" },
            { name: "Whole Home Odor Eliminator Kit", link: "https://azunafresh.com/products/home-starter-kit?variant=40706024603753" },

          ],
          link: "https://azunafresh.com"
        },
        
      ]
    },
    {
      title: "Clothing",
      sites: [
        {
          name: "Ryker Clothing",
          description: "Plastic-free clothing made from merino wool and cotton that doesn't shed microplastics on your body. For those looking for wool and cotton gym and clothing apparel.",
          products: [
            { name: "Apollo 100% Merino Wool 5.5\" Shorts - 2 Pack", link: "https://rykerclothingco.com/products/the-apollo-100-merino-wool-5-5-shorts-2-pack-bundle-save-10" },
            { name: "Titan 100% Merino Wool Boxer Brief - 3 Pack", link: "https://rykerclothingco.com/products/the-titan-100-merino-wool-boxer-brief-3-pack-bundle-anthracite" },

          ],
          link: "https://rykerclothingco.com"
        },
        {
          name: "Sol Gym",
          description: "100% cotton gym apparel for women and men. For those looking for all types of gym clothing and apparel, from shorts to tshirts, sweatshirts, and more.",
          products: [
            { name: "Heavy Metal Oversized T-Shirt", link: "https://solgym.org/products/metal-sg-tee-charcoal" },
            { name: "Wave Hoodie Chalk", link: "https://solgym.org/products/wave-hoodie-chalk" },
            { name: "Classic Sol Short", link: "https://solgym.org/products/mens-cotton-sol-short-white" },

          ],
          link: "https://solgym.org"
        },
        {
          name: "Woolly Clothing",
          description: "Clothing with more wool and less plastic. For those looking for merino wool underwear, tees, shorts, pants, hoodies, activewear, socks, and more.",
          products: [
            { name: "Everyday Boxer Brief", link: "https://www.woolly.clothing/products/boxer-brief" },
            { name: "Longhaul Pant", link: "https://www.woolly.clothing/products/longhaul-pant" },
            { name: "Crew Tank", link: "https://www.woolly.clothing/collections/womens-bestsellers/products/w-tank-crew" },
            { name: "The Henley", link: "https://www.woolly.clothing/collections/mens-bestsellers/products/henley-longsleeve" },

          ],
          link: "https://woolly.clothing"
        },
        {
          name: "Harvest & Mill",
          description: "Organic sustainable and pesticide free U.S grown cotton clothing. For those looking for nontoxic shorts, pants, socks, and tees.",
          products: [
            { name: "Men's Organic Athletic Shorts - Black", link: "https://harvestandmill.com/products/mens-organic-shorts-in-black" },
            { name: "Women's Organic Lounge Pants", link: "https://harvestandmill.com/products/womens-organic-lounge-pants-in-natural" },
            { name: "Men's Organic Jogger Pants - Black", link: "https://harvestandmill.com/products/pants-black" },
            { name: "Women's Organic Cotton Socks", link: "https://harvestandmill.com/products/organic-socks-organic-cotton-socks-white-crew" },
            
          ],
          link: "https://harvestandmill.com"
        },
        {
          name: "The Regenaissance",
          description: "Apparel made to bring about a reawakening of what's wrong with our food system. For those looking for 100% cotton shirts, shorts, and other branded apparel.",
          products: [
            { name: "Regenaissance Shorts", link: "https://theregenaissance.co/products/regenaissance-shorts" },
            { name: "Raw is Law T-Shirt", link: "https://theregenaissance.co/products/raw-is-law" },
            { name: "Regenaissance T-Shirt", link: "https://theregenaissance.co/products/regenaissance-t-shirt-blue" },
            
          ],
          link: "https://theregenaissance.co"
        },
        {
          name: "The Woolshire",
          description: "Fluffy pure wool pillows without toxic polyurethane and flame retardants for a good night's sleep. For those looking for quality nontoxic wool pillows.",
          products: [
            { name: "The Woolshire Pillow", link: "https://thewoolshire.com/products/wool-pillow?variant=43445360066798" },
            { name: "Toddler Pillow", link: "https://thewoolshire.com/products/toddler-pillow" },
            { name: "ORGANIC COTTON T-SHIRT", link: "https://thewoolshire.com/products/organic-short-sleeve-t-shirt?variant=43673579487470" },
            
          ],
          link: "https://thewoolshire.com"
        },
      ]
    },
    {
      title: "Food & Drink",
      sites: [

      ]
    },
  ];

  return (
    <div className="bg-white py-10 text-center catalog-container">
      <h1 className="text-4xl">searchECOmm’s List of ONNT Sites (Organic, Natural, Nontoxic)</h1>
      <br></br><br></br>
      <p>Click on any section to find the sites and products in that category from each site.
          Here is our list of organic, natural, nontoxic sites and the best products they provide.
          <br></br><br></br> Shop however at your own expense and make educated decisions on your own and still pay attention for any potential toxic ingredients in certain products from sites.
          <br></br><br></br>
          If you want to make reccomendations or add a site, go <Link href="/add">here</Link>
          <br></br> <br></br>
          <i>Click on any section to find the sites and products in that category from each site.</i>
          
      </p>
      <br></br><br></br>
      <div className="categories-container">
        {categories.map((category, index) => (
          <CategoryBox key={index} category={category} />
        ))}
      </div>
      <br></br>
      <p>
        <i>
          We are not sponsored or funded by any of these sites at this time and this is simply our opinion on these sites and their products. This site is a compilation of these sites and their products and isn't a solicitation of any sort. It is a means to make finding these stores and their products easier.
        </i>
      </p>
    </div>
  );
};

export default Catalog;


{/**
        {
          name: "Fancy Farm Skincare",
          description: "High-quality and non-toxic skincare with high quality ingredients that you can understand. For those looking for handmade tallow creams, balms, and bars.",
          products: [
            { name: "Really Rose Face Cream (Tallow)", link: "https://fancyfarmskincare.com/collections/all/products/really-rose-face-cream" },
            { name: "Handmade Old Fashioned Tallow Soap Bar", link: "https://fancyfarmskincare.com/collections/all/products/handmade-all-natural-tallow-bar-unscented" },
            { name: "Tallow & Honey Soap", link: "https://vanman.shop/products/new-vanmans-tallow-honey-soap?pr_prod_strat=e5_desc&pr_rec_id=6a2bc7ded&pr_rec_pid=8019970261200&pr_ref_pid=6620748611792&pr_seq=uniform" },

          ],
          link: "https://vanman.shop"
        },


*/}