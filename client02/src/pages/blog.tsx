// pages/blog.tsx
import Link from 'next/link';

const BlogPage = () => {
  // Mocked array of articles. Replace this with your actual list fetched from a database or static files.
  const articles = [
    { slug: '', title: 'Article 1' },
    { slug: '', title: 'Article 2' },
    // Add more articles as needed
  ];

  return (
    <div>
      <br></br><br></br>
      <h1>Blog</h1>
      <p>Welcome to our blog. Here's a list of all articles:</p>
      <ul>
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/articles/${article.slug}`}>
              {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogPage;




/*
import Link from "next/link";

export default function Blog () {
    return (
    
      <div className="about-container text-center">
        <br></br><br></br><br></br><br></br>
        <div className="about-section">
          <h1 className="about-heading"><u><b>How We <i>NEED</i> Organic to Stop the Fertility Crisis</b></u></h1>
          <p className="about-text" id="about-paragraph">
            <br></br>Studies have shown that fertility has dropped<br></br><br></br><br></br><br></br><br></br>

            Wait for it <br></br><br></br><br></br><br></br><br></br>
            <b>50%</b> in <b>50</b> <i>years</i> <br></br><br></br><br></br>
            That's a catchy line<br></br>
            But WHAT!<br></br>
            50 PERCENT!<br></br>
            If this continues at this rate <br></br>(or more likely, <i>even faster</i>) <br></br><br></br><br></br>
            <i>No one can have kids</i><br></br><br></br><br></br>
            Think about that<br></br><br></br>
            Prevalent scientists such as Dr. Shanna Swan have done <br></br>
            Shocking studies on the culprit of this heinous act<br></br>
            The disgusting presence of endocrinial hormone disruptors <br></br>
            Is rampant in this <i>modern</i> world <br></br>
            Chemicals like: <br></br><br></br>
            - BPAs, BPSs, BPFs - found in LITERALLY ALL plastics, polyesters, and all other modern bs <br></br><br></br>
            - Pthalates<br></br><br></br>
            - Parabens <br></br><br></br>
            - Fluoride - seems like TAP WATER was bad <i>after all</i><br></br><br></br>
            - Atrazine - it's ALSO in your water (<i>it's what made the frogs gay</i>)<br></br><br></br>

            And hundrds of other common endocrine disruptors that I won't name<br></br>
            Because then you'll breakdown in complete denial<br></br>
            On how your ENTIRE life is screwed from <b>head to toe</b><br></br>
            Think about those plastic spoons<br></br>
            That you sucked on as a kid<br></br>
            Endless plastic cups and containers<br></br>
            Shampoos, soaps, conditioners<br></br>
            Tootbrushes, TOOTHPASTE<br></br>
            Cooking pans, plastic plates<br></br>
            Your goddamn underwear<br></br>
            Water bottles you sip from like a baby<br></br>
            Your computer, your mouse<br></br>
            RECEIPTS<br></br>
            It's all castrating you<br></br>
            It's essential -<br></br>
            No. <br></br>
            CRUCIAL<br></br>
            To understand that these disruptors are ALL around us...<br></br><br></br><br></br><br></br><br></br><br></br>
            <button className="free-article"><u>The full FREE article on the <i>The Fertility Crisis</i>... - COMING SOON</u></button><br></br><br></br><br></br>
            Check out <b><Link href="/research">this</Link></b> in the meantime<br></br><br></br><br></br>

          </p>


        </div>
      </div>
    )
}
*/