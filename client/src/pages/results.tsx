import Navbar from '../components/layout/NavBar';
import { Key, ReactElement, JSXElementConstructor, ReactNode, ReactPortal, PromiseLikeOfReactNode } from 'react';
import { useRouter } from 'next/router';
import Sidebar from '@/components/results/SideBar';

// Create an interface for the product object
interface Product {
  url: string;
  storeName: string;
  title: string;
  description: string[];
  originalPrice: string;
  salePrice: string;
  shippingInfo: string;
  reviewScore: string;
  reviewNumber: number | null;
  ECOscore: number;
  accuracy: number;
}


interface ResultsPageProps {
  query: string;
}

const ResultsPage = () => {
    const router = useRouter();
    const { query, products } = router.query;

  // Parse the JSON data received from the query string
  const parsedProductsData: Product[] = Array.isArray(products) ? products : [];

  console.log(parsedProductsData);

    return (
      <div>
        <div className="container mx-auto p-4">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">
              Search results for... {query}
            </h1>
          </div>
          <div className="flex">
            <Sidebar />
            <div className="flex flex-wrap">
              {parsedProductsData.map((product: Product, index: number) => (
                <div
                  key={index} // Since product.id is not provided, use index as the key
                  className={`w-1/3 p-4 ${
                    index === 0 ? 'bg-blue-500 text-white' : 'bg-white'
                  }`}
                >
                  {index === 0 && <div className="absolute top-0 left-0 bg-yellow-500 text-white p-1">Top 1</div>}
                  <p className="text-sm">{product.storeName}</p>
                  {index > 0 && index < 11 && <div className="absolute top-0 left-0 bg-yellow-500 text-white p-1">{`Top ${index + 1}`}</div>}
                  <h3 className="text-lg font-semibold mb-2">{product.title}</h3>

                  <p className="text-sm">{product.salePrice}</p>
                  <p className="text-sm strikethrough">{product.originalPrice}</p>
                  <p className="text-sm">{product.reviewScore} stars</p>
                  <p className="text-sm">{product.reviewNumber} reviews</p>

                  <p className="text-sm">{product.description}</p>
                  {/* Implement the rest of the card layout with the product data */}
                  {/* Add other product details here */}
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="text-blue-500">View on {product.storeName}</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
};
  
export default ResultsPage;

/*
create an example results page that renders the footer and header with the search bar now in the header instead of the main content with a sidebar with a bunch of selectable and draggable metrics with small text right above saying what to do and allowing for more things to be added to the side bar - on the right of this, it will say "Search results for...  [query]" and below, the product cards that are drawn from a json file, with a blue ribbon on the first product object in the json file and the top 10 numbered off below it and the rest following in rows of 3 
the json file has the info of site, productTitle, saleprice, originalprice, review numbers, review scores, shipping info, and product images, and it should  all displayed in a nice fashion, sitename on top, image, then product title, saleprice, and original price crossed out IF available in red text review scores and numbers, and shipping info that can be expanded by hovering and clicking on three dots if it is too long  - more than 20 characters

the page is redirected to from the home page when the user enters the search query by clicking the 'Q' button 
*/