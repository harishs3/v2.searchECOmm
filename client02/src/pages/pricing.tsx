import { NextPage } from 'next';
import Link from 'next/link';

const PricingPage: NextPage = () => {
  return (
    <div className="bg-white container mx-auto p-4 text-center">
      {/* Big Product Card */}
      <br></br><br></br><br></br>
      <div className="bg-blue p-8 rounded-lg shadow-lg mb-4">
        <h2 className="text-2xl font-bold text-blue-500 mb-4">ECOmium</h2>
        <p className="text-lg text-gray-700 mb-4">
            Purchase ECOmium now today for $5.99/mo.
        </p>
        <Link href="/api/auth/login" className="bg-blue-500 text-white hover:bg-blue-400 text-lg py-2 px-4 rounded-full inline-block">
            Sign Up Now 
        </Link>
      </div>

      {/* Product Disclaimers */}
      <div className="text-left max-w-2xl mx-auto">
        <p className="font-bold text-lg">Disclaimer:</p>
        <p className="mb-4">
            <i>searchECOmm is a search engine site. Any harm or problems with these products is to be settled with the product's owners and the site it came from. searchECOmm is not liable to any damages and harm from these product and cannot provide any help or refunds with these products. By purchasing, you agree to these terms.</i>
            <i>
            <br></br><br></br   >
            All data is not guaranteed to be 100% accurate and are simply estimations.<br></br><br></br>

            We are not forcing you to buy any of these products nor saying one product is good or bad. We say what products meet our non-obligatory and personal fictitious standards.<br></br>

            <br></br>

            There is no requirement to use our service to get these products, we are simply a engine that can help find these products and compare them. 
            <br></br><br></br>
            We do not guarantee any results from these products, we simply list what these retailers have said about their products and what certain studies say along with benefits of certain ingredients. 
            <br></br><br></br><br></br>
            </i>
        </p>
        <br></br><br></br>

        <br></br>
        


      </div>

      {/* Pricing */}
        <div className="p-4 rounded-lg mt-8 text-center">
            Our ECOmium plan has these features<br></br><br></br><br></br>

            <b>
                Ingredients Filtering On Searches

            </b><br></br><br></br><br></br><br></br>
            If you want to find an ingredient that you like, an ingredient that's good for you, or you want to avoid certain ingredients,<br></br><br></br>
            We got that for you. <br></br><br></br>
            The ingredients filtering comes with basic data filtering (of course), but that's a given.<br></br><br></br><br></br>
            <br></br><br></br>
            <b>
                
                Ingredient Scores Based On Ingredients

            </b><br></br><br></br>
            This score comes for every product based on the ingredients inside and gives a count and list of the good ingredients in there<br></br><br></br>
            As well as any potentially questionable ingredients as well.<br></br><br></br>
            <i>Coming by end of June 2024</i><br></br><br></br><br></br>
            <br></br><br></br>
            <b>
                ECOfilters On Searches

            </b><br></br><br></br>
            Want to know if you're product is [INSERT FEATURE]?<br></br><br></br>
            Like <br></br><br></br>
            USDA Organic Certified<br></br>
            Plastic-Free<br></br>
            Made With Animal Products <br></br><br></br>
            And so on...<br></br><br></br><br></br><br></br>

            This can help you with that.<br></br><br></br>
            <i>Data is compiled using ingredients, descriptions, and retailer info.</i>
            <br></br><br></br>
            <i>Coming by end of June 2024.</i>
            <br></br><br></br><br></br><br></br><br></br>
            <b>
                List of EDCs and Toxins (Constantly Growing)
            </b><br></br><br></br><br></br><br></br><br></br>
            If you care about your health,<br></br><br></br>
            You want to know about every toxin in the book<br></br><br></br>
            And there's <i>a lot</i> of them.<br></br><br></br>
            So we're putting a list of them for you and all their dangers and where they are commonly found + studies on them as well<br></br><br></br><br></br>
            And if you ever need to check if a product is good<br></br><br></br>
            You can always search for it in this list.
            <br></br><br></br>
            <i>V1 list coming by end of June 2024.</i><br></br><br></br><br></br>

            <b>
           Exclusive Monthly Toxin Free Lifestyle Guides

            </b><br></br><br></br><br></br><br></br><br></br>

            If you need some further help trying to live a nontoxic life,<br></br><br></br>
            You'll be getting a monthly guide to help you replace toxic products and a unhealthy lifestyle and replace them with better products and better habits,<br></br><br></br>
            Along with other steps to live a more nontoxic lifestyle in a specific guide every month.<br></br><br></br>
           
            <i>First guide releasing in July 2024</i>
            <br></br><br></br><br></br>

            <br></br><br></br>

           <b> <Link href="/api/auth/login">Buy Now Here.</Link></b>

        </div>
    </div>
  );
};
export default PricingPage;

/*
<p className="text-lg"> - $15/mo -Customizable ranking algorithm</p>
                <br></br>
                <br></br>

                Drag and choose your hierarchy of importance - <br></br>
                    Most sites don’t consider that:<br></br><br></br>
                    Maybe the price doesn’t matter that much to you<br></br>
                    Maybe you need a product as fast as possible<br></br>
                    Maybe you’re on a budget<br></br><br></br>
                    Maybe you need product that is the most organic, natural, and eco-friendly product you can get<br></br><br></br>
                    Who cares?
                    <br></br><br></br>
                    We care.<br></br><br></br>
                    Throw away irrelevant metrics<br></br>
                    Choose which metrics really matter to you<br></br>
                    Not straddled by the burdens of financial restrictions?<br></br>
                    Remove price!<br></br>
                    Ok with your product coming whenever it can?<br></br>
                    Remove shipping!<br></br>
                    Don’t care about price drops?<br></br>
                    Remove them!<br></br><br></br><br></br>
                    We provide the easy to find options and best-ranked products <br></br>
                    With the click of a button <br></br><br></br>
                    And easy customization to rerank, reorganize, and find the right data that can match your needs more personally - <br></br><br></br>
                    Our results pages are easily comprehensible to immediately find the products you need and provide metrics you’ve NEVER SEEN, such as Accuracy, ECOscore, and Review Ratios,<br></br><br></br>
                    Further contributing to the quality of the comparison of products<br></br><br></br><br></br>

*/

/*

                    And we don’t just get organic, natural products<br></br><br></br>
                    Ever notice our mission statement<br></br><br></br><br></br>

                    <i>Connecting you to life-saving products PROMOTING an organic and natural lifestyle…</i>
                    <br></br><br></br><br></br>
                    We also get products that contribute to a more natural lifestyle<br></br><br></br>
                    Shower filters<br></br>
                    Water filters<br></br>
                    Nasal washes<br></br>
                    Air filters<br></br>
                    Neti pots<br></br><br></br>
                    Just to name a few<br></br><br></br>
                    We bring you the whole package<br></br><br></br><br></br>
                    
                    <p className="text-lg">- $5/mo - Connecting your to products that aren't just organic, but PROMOTE an organic and natural lifestyle</p>
                    <br></br><br></br><br></br>


*/