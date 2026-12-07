import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Footer from '../components/footer';
import Header from '../components/header';
import Seo from '../components/seo';
import '../styles/faq.css';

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

function Faq() {
  return (
    <div className="app-container" itemScope itemType="https://schema.org/WebPage">
      <Seo
        title="NIT Hamirpur Result FAQ – SGPA, CGPA & Updates | NITH"
        description="Answers to common NIT Hamirpur result questions: official vs unofficial portal, roll number lookup, SGPA, CGPA, branches and update timing."
        path="/faq"
      />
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
      <Header
        backButton
        kicker="NITH Results Help"
        title={<>Frequently Asked <strong>Questions</strong></>}
        subtitle="Everything you need to know about checking NIT Hamirpur results"
      />
      <main id="main-content" className="content-page" style={{ padding: '0 var(--page-gutter)' }}>
        <article
          className="content-card faq-page"
          style={{
            maxWidth: '800px',
            margin: '2rem auto',
            padding: '2rem',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--card-bg)',
            border: '1px solid var(--md-sys-color-outline-variant)',
          }}
        >
          <p className="faq-intro">
            Quick answers about NIT Hamirpur results, SGPA, CGPA and how this unofficial portal
            works. For official records, always use the institute result system.
          </p>

          <div className="faq-list">
            {FAQS.map(({ question, answer }) => (
              <details className="faq-item" key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>

          <p className="faq-contact">
            Still have a question? <Link to="/contact">Contact the NITH Results team</Link> or read{' '}
            <Link to="/about">about the portal</Link>.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export default Faq;
