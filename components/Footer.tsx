const Footer = ({ darkMode }: any) => {
  return (
    <footer  id="contact"  className={ 
    darkMode
      ? "bg-gray-950 text-white py-16 px-6 md:px-16 transition duration-500"
      : "bg-gray-200 text-black py-16 px-6 md:px-16 transition duration-500"
  } data-aos="fade-up"
>
      <div
        className="
          max-w-7xl
          mx-auto
          grid
          grid-cols-1
          md:grid-cols-4
          gap-10
        "
      >
        {/* Logo */}
        <div>
          <h1 className="text-3xl font-bold">
            Travel
          </h1>

          <p className="mt-4 text-gray-400 leading-7">
            Explore the world with unforgettable travel
            experiences and luxury destinations.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Quick Links
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white transition cursor-pointer">
              Home
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Tours
            </li>

            <li className="hover:text-white transition cursor-pointer">
              About
            </li>

            <li className="hover:text-white transition cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Services
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li>Luxury Tours</li>
            <li>Travel Guide</li>
            <li>Hotel Booking</li>
            <li>Flight Booking</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-semibold mb-5">
            Contact
          </h2>

          <ul className="space-y-3 text-gray-400">
            <li>Email: travel@gmail.com</li>
            <li>Phone: +91 9876543210</li>
            <li>Location: kashmir india </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div
        className="
          border-t
          border-white/10
          mt-12
          pt-6
          text-center
          text-gray-500
        "
      >
        © 2026 Travel. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;