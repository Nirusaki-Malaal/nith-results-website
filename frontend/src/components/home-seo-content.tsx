import { Link } from 'react-router-dom';
import { SITE_YEAR } from '../config/site';
import '../styles/seo-content.css';

function HomeSeoContent() {
  return (
    <section className="seo-content" aria-labelledby="seo-content-title">
      <div className="seo-content-inner">
        <h2 id="seo-content-title">
          NIT Hamirpur Results {SITE_YEAR}: SGPA, CGPA and Toppers
        </h2>
        <p>
          NITH Results is a fast, free and unofficial way to check National Institute of Technology
          Hamirpur semester results online. Search by roll number or student name, filter by branch
          or graduation batch, and open any result card to see subject grades, SGPA, CGPA, branch
          rank, toppers and semester-wise performance graphs.
        </p>
        <p>
          The portal is built for NIT Hamirpur students who want a cleaner, quicker interface than
          the official result system. It works on mobile, tablet and desktop, supports dark mode, and
          keeps the latest published results in one searchable place.
        </p>

        <h2>How to check your NIT Hamirpur result</h2>
        <ol>
          <li>Enter your roll number or student name in the search box.</li>
          <li>
            Filter by branch (BCS, BEC, BEE, BME, BCE, BCH, BAR, BMA, BPH, BMS, DCS or DEC) or by
            graduation batch.
          </li>
          <li>
            Open your result card to view subject grades, SGPA, CGPA, branch rank and semester-wise
            performance.
          </li>
        </ol>

        <h2>Branches and programmes covered</h2>
        <p>
          NITH Results covers B.Tech and Dual Degree programmes at NIT Hamirpur, including Computer
          Science Engineering (BCS), Electronics and Communication Engineering (BEC), Electrical
          Engineering (BEE), Mechanical Engineering (BME), Civil Engineering (BCE), Chemical
          Engineering (BCH), Architecture (BAR), Mathematics and Computing (BMA), Engineering Physics
          (BPH), Material Science Engineering (BMS), Dual Degree Computer Science (DCS) and Dual
          Degree Electronics (DEC).
        </p>

        <h2>Questions about NIT Hamirpur results?</h2>
        <p>
          Read the <Link to="/faq">NITH Results FAQ</Link> for answers about the official vs
          unofficial portal, roll number lookup, SGPA, CGPA, branches and update timing. You can
          also <Link to="/about">learn more about the portal</Link> or{' '}
          <Link to="/contact">contact us</Link> with a correction or feature request. For official
          marksheets and certificates, use{' '}
          <a href="https://results.nith.ac.in" target="_blank" rel="noopener noreferrer">
            results.nith.ac.in
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default HomeSeoContent;
