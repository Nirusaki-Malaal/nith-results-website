import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { SITE_YEAR } from '../config/site';
import '../styles/seo-content.css';

const FAQS = [
  {
    question: 'Is NITH Results the official NIT Hamirpur result portal?',
    answer:
      'No. NITH Results is an independent, unofficial portal for checking NIT Hamirpur results. For official results, marksheets and certificates, use the institute portal at results.nith.ac.in.',
  },
  {
    question: 'How do I check my NIT Hamirpur result by roll number?',
    answer:
      'Enter your roll number in the search box on the home page and open your result card. You can also search by student name, then filter by branch or graduation batch to narrow the list.',
  },
  {
    question: 'Where can I see my SGPA and CGPA?',
    answer:
      'Open any student result card to see subject grades, semester SGPA, cumulative CGPA, branch rank and a semester-wise performance graph. The home page also shows aggregate class statistics for the current filter.',
  },
  {
    question: 'Which branches and batches does NITH Results cover?',
    answer:
      'The portal covers B.Tech and Dual Degree programmes across Computer Science, Electronics and Communication, Electrical, Mechanical, Civil, Chemical, Architecture, Mathematics and Computing, Engineering Physics, Material Science, and the Dual Degree Computer Science and Electronics programmes. Available batches depend on the result data published by NIT Hamirpur.',
  },
  {
    question: 'Is NITH Results free to use?',
    answer:
      'Yes. NITH Results is free, does not require an account, and works on mobile, tablet and desktop. The project is maintained independently by students.',
  },
];

function HomeSeoContent() {
  return (
    <section className="seo-content" aria-labelledby="seo-content-title">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(({ question, answer }) => ({
              '@type': 'Question',
              name: question,
              acceptedAnswer: { '@type': 'Answer', text: answer },
            })),
          })}
        </script>
      </Helmet>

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

        <h2>Frequently asked questions</h2>
        <div className="seo-faq">
          {FAQS.map(({ question, answer }) => (
            <div className="seo-faq-item" key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>

        <p className="seo-content-note">
          Looking for the official result? Visit{' '}
          <a href="https://results.nith.ac.in" target="_blank" rel="noopener noreferrer">
            results.nith.ac.in
          </a>
          . To learn more about this portal, read <Link to="/about">about NITH Results</Link> or{' '}
          <Link to="/contact">contact us</Link> with a correction or feature request.
        </p>
      </div>
    </section>
  );
}

export default HomeSeoContent;
