/*
// Default code you can customize according to your requirements.
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://www.searchecomm.com',
    generateRobotsTxt: true, // (optional)
}
*/


const EXTERNAL_DATA_URL = 'https://www.searchecomm.com';

function generateSiteMap(posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <!--We manually set the two URLs we know already-->
     <url>
       <loc>https://www.searchecomm.com</loc>
     </url>
     <url>
       <loc>https://www.searchecomm.com/search</loc>
     </url>
     <url>
        <loc>https://www.searchecomm.com/pricing</loc>
    </url>
    <url>
        <loc>https://www.searchecomm.com/catalog</loc>
    </url>
    <url>
        <loc>https://www.searchecomm.com/brands</loc>
    </url>
    <url>
        <loc>https://www.searchecomm.com/research</loc>
    </url>
     ${posts
       .map(({ id }) => {
         return `
       <url>
           <loc>${`${EXTERNAL_DATA_URL}/${id}`}</loc>
       </url>
     `;
       })
       .join('')}
   </urlset>
 `;
}

function SiteMap() {
  // getServerSideProps will do the heavy lifting
}

export async function getServerSideProps({ res }) {
  // We make an API call to gather the URLs for our site
  const request = await fetch(EXTERNAL_DATA_URL);
  const posts = await request.json();

  // We generate the XML sitemap with the posts data
  const sitemap = generateSiteMap(posts);

  res.setHeader('Content-Type', 'text/xml');
  // we send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default SiteMap;