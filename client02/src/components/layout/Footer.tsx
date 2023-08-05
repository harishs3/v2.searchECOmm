import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white text-center py-4">
      <div className="container mx-auto">
        <p>
          Any More Questions? They're Probably{' '}
          <Link href="/faqs">
            <i>Here</i>
          </Link>
          .
        </p>
        <p>&copy; {new Date().getFullYear()} searchECOmm LLC</p>
      </div>
      <p className='text-gray'>
        <i>Only serving within the <b>US</b> - expanding very soon!</i>
      </p>
    </footer>
  );
};

export default Footer;
