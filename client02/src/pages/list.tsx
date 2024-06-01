import Link from "next/link";

export default function Home() {

  
    return (
      <>
      <br></br><br></br><br></br>
        <main className="flex flex-col items-center justify-center p-6">
            <section className="border2">
                <h1 className="text-4xl">
                    <b>searchECOmm’s List of ONNT Sites
                    (Organic, Natural, Nontoxic)</b>
                </h1>

            </section>
            <br></br>
            <section>
                <h2 className="text-center text-xl">
                    Here is our list of organic, natural, nontoxic sites and the best products they provide. Shop however at your own expense and make educated decisions on your own and still pay attention for any potential toxic ingredients in certain products from sites.
                    <br></br> <br></br>
                    <i>Click on any section to find the sites and products in that category from each site.</i>
                </h2>
            </section>
            
            
            <br></br> <br></br><br></br> <br></br>
            <div className="back3">
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Skin & Hair Care</Link>
                    </h2>
                </section>
                <br></br> <br></br><br></br> <br></br>
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Clothing</Link>
                    </h2>
                </section><br></br> <br></br><br></br> <br></br>
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Oral Care</Link>
                    </h2>
                </section><br></br> <br></br><br></br> <br></br>
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Plastic Free</Link>
                    </h2>
                </section>
                <br></br> <br></br><br></br> <br></br>
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Home</Link>
                    </h2>
                </section><br></br> <br></br><br></br> <br></br>
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Bathroom</Link>
                    </h2>
                </section><br></br> <br></br><br></br> <br></br>
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Food & Drink</Link>
                    </h2>
                </section><br></br> <br></br><br></br> <br></br>
                <section className="back2">
                    <h2 className="text-center text-2xl">
                        <Link href="/site">Fragrance</Link>
                    </h2>
                </section>
            </div>

        <i>This list is our own opinion and we do not earn any revenue off of this list. We are not liable for any harm or problems with these sites or their products.</i>

      </main>
      </>
    );
  };
  