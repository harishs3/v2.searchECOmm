import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white text-center py-4">


      <div className="container mx-auto">
        <p>
          Follow us on Twitter <Link target="_blank" href="https://twitter.com/searchecomm"><u><b>@searchecomm</b></u></Link> 
          <br></br>
          Any More Questions? Just Shoot Us Any Questions and Concerns{' '}
          <Link href="/feedback">
            <b><i>Here</i></b>
          </Link>
          .
        </p>
        <p>&copy; {new Date().getFullYear()} searchECOmm</p>
      </div>
      <p className='text-gray'>
        <i>Only serving within the <b>US</b> - expanding very soon!</i>
      </p>
    </footer>
  );
};

export default Footer;
