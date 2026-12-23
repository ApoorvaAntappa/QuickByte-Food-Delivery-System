import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">

          <h2>QuickByte</h2>

          <p>
            Delivering delicious food from your favourite restaurants
            right to your doorstep.
          </p>

        </div>

        <div className="footer-section">

          <h3>Company</h3>

          <ul>

            <li>About Us</li>

            <li>Careers</li>

            <li>Contact</li>

          </ul>

        </div>

        <div className="footer-section">

          <h3>Support</h3>

          <ul>

            <li>Help Center</li>

            <li>Privacy Policy</li>

            <li>Terms & Conditions</li>

          </ul>

        </div>

        <div className="footer-section">

          <h3>Follow Us</h3>

          <ul>

            <li>Facebook</li>

            <li>Instagram</li>

            <li>Twitter</li>

          </ul>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 QuickByte. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;