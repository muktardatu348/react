
import lgo16 from "../icons/16.png";

function Footer() {
  return (
    <div>
      <footer className="footer-wrapper">

        <div className="upper-text-wrapper">
          1. Trade In: Trade-in values vary. iPhone 11 and iPhone 11 Pro
          promotional pricing is after trade-in of iPhone 8 Plus and iPhone X in
          good condition. Additional trade-in values require purchase of a new
          iPhone, subject to availability and limits. Must be at least 18. Apple
          or its trade-in partners reserve the right to refuse or limit any
          Trade In transaction for any reason. In-store trade-in requires
          presentation of a valid, government-issued photo ID (local law may
          require saving this information). Sales tax may be assessed on full
          value of new iPhone. Additional terms from Apple or Apple's trade-in
          partners may apply. Monthly pricing: Available to qualified customers
          and requires 0% APR, 24-month installment loan with Citizens One, and
          iPhone activation with AT&T, Sprint, T-Mobile, or Verizon.
          <a href="#"> Full terms apply</a>.
        </div>

        <div className="footer-links-wrapper">

          <div className="Links-wrapper-1">
            <h3>Shop and Learn</h3>
            <ul>
              <li><a href="#">Mac</a></li>
              <li><a href="#">iPad</a></li>
              <li><a href="#">iPhone</a></li>
              <li><a href="#">Watch</a></li>
              <li><a href="#">TV</a></li>
              <li><a href="#">Music</a></li>
              <li><a href="#">Air pods</a></li>
              <li><a href="#">HomePod</a></li>
              <li><a href="#">iPod touch</a></li>
              <li><a href="#">Accessories</a></li>
              <li><a href="#">Gift Cards</a></li>
            </ul>
          </div>

          <div className="Links-wrapper-2">
            <h3>Services</h3>
            <ul>
              <li><a href="#">Apple Music</a></li>
              <li><a href="#">Apple TV+</a></li>
              <li><a href="#">Apple Fitness+</a></li>
              <li><a href="#">Apple News+</a></li>
              <li><a href="#">Apple Arcade</a></li>
              <li><a href="#">iCloud</a></li>
              <li><a href="#">Apple One</a></li>
              <li><a href="#">Apple Card</a></li>
              <li><a href="#">Apple Books</a></li>
              <li><a href="#">App Store</a></li>
            </ul>

            <h3>Account</h3>
            <ul>
              <li><a href="#">Manage Your Apple ID</a></li>
              <li><a href="#">Apple Store Account</a></li>
              <li><a href="#">iCloud.com</a></li>
            </ul>
          </div>

          <div className="Links-wrapper-3">
            <h3>Apple Store</h3>
            <ul>
              <li><a href="#">Find a Store</a></li>
              <li><a href="#">Genius Bar</a></li>
              <li><a href="#">Today at Apple</a></li>
              <li><a href="#">Apple Camp</a></li>
              <li><a href="#">Apple Store App</a></li>
              <li><a href="#">Refurbished and Clearance</a></li>
              <li><a href="#">Financing</a></li>
              <li><a href="#">Apple Trade In</a></li>
              <li><a href="#">Order Status</a></li>
              <li><a href="#">Shopping Help</a></li>
            </ul>
          </div>

          <div className="Links-wrapper-4">
            <h3>For Business</h3>
            <ul>
              <li><a href="#">Apple and Business</a></li>
              <li><a href="#">Shop for Business</a></li>
            </ul>

            <h3>For Education</h3>
            <ul>
              <li><a href="#">Apple and Education</a></li>
              <li><a href="#">Shop for K-12</a></li>
              <li><a href="#">Shop for College</a></li>
            </ul>

            <h3>For Healthcare</h3>
            <ul>
              <li><a href="#">Apple in Healthcare</a></li>
              <li><a href="#">Health on Apple Watch</a></li>
            </ul>
          </div>

          <div className="Links-wrapper-5">
            <h3>Apple Values</h3>
            <ul>
              <li><a href="#">Accessibility</a></li>
              <li><a href="#">Education</a></li>
              <li><a href="#">Environment</a></li>
              <li><a href="#">Inclusion and Diversity</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Racial Equity and Justice</a></li>
              <li><a href="#">Supplier Responsibility</a></li>
            </ul>

            <h3>About Apple</h3>
            <ul>
              <li><a href="#">Newsroom</a></li>
              <li><a href="#">Apple Leadership</a></li>
              <li><a href="#">Career Opportunities</a></li>
              <li><a href="#">Investors</a></li>
              <li><a href="#">Ethics &amp; Compliance</a></li>
              <li><a href="#">Contact Apple</a></li>
            </ul>
          </div>

        </div>

        <div className="copyright-wrapper">

          <div className="footer-line">
            More ways to shop:
            <a href="#">Find an Apple Store</a> or
            <a href="#">other retailer</a> near you.
          </div>

          <div className="footer-bottom">

            <span>
              Copyright © 2026 Apple Inc. All rights reserved.
            </span>

            <div className="legal-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Use</a>
              <a href="#">Sales and Refunds</a>
              <a href="#">Legal</a>
              <a href="#">Site Map</a>
            </div>

            <span className="country">
              <img
                src={lgo16}
                width={12}
                height={12}
                alt="United States flag"
              />
              United States
            </span>

          </div>
        </div>

      </footer>
    </div>
  );
}

export default Footer;
