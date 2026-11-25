/**
 * PDF Portfolio Generator for Chala Jima
 * Generates a professional A4 portfolio PDF using jsPDF
 * Run: node scripts/generate-pdf.mjs
 */

import { jsPDF } from 'jspdf';
import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = join(__dirname, '..', 'public', 'Chala_Jima_Portfolio.pdf');

// --- Configuration ---
const ACCENT_COLOR = [37, 37, 37]; // Monochrome charcoal
const DARK_TEXT = [30, 30, 30];
const BODY_TEXT = [60, 60, 60];
const MUTED_TEXT = [120, 120, 120];
const DIVIDER_COLOR = [200, 210, 220];

const MARGIN_LEFT = 20;
const MARGIN_RIGHT = 20;
const PAGE_WIDTH = 210; // A4
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT;

function createPDF() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  let y = 0;

  // ===================== PAGE 1 =====================
  y = 22;

  // Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(...DARK_TEXT);
  doc.text('Chala Jima', MARGIN_LEFT, y);
  y += 8;

  // Professional Title
  doc.setFontSize(12);
  doc.setTextColor(...ACCENT_COLOR);
  doc.text('Full-Stack Developer | Cybersecurity Enthusiast | Computer Science Student', MARGIN_LEFT, y);
  y += 7;

  // Professional Statement
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10.5);
  doc.setTextColor(...BODY_TEXT);
  doc.text('"Building Secure Technology. Turning Ideas Into Solutions."', MARGIN_LEFT, y);
  y += 8;

  // Contact Info Line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...MUTED_TEXT);
  doc.text('Email: chalajima6138@gmail.com  |  GitHub: github.com/chalajima6138-hue  |  LinkedIn: linkedin.com/in/chala-jima-011560417', MARGIN_LEFT, y);
  y += 4;
  doc.text('Phone: +251961388060  |  Telegram: @Natf518  |  Location: Jimma, Ethiopia', MARGIN_LEFT, y);
  y += 7;

  // Divider
  doc.setDrawColor(...DIVIDER_COLOR);
  doc.setLineWidth(0.5);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 8;

  // --- Professional Summary ---
  drawSectionHeading(doc, 'Professional Summary', y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);
  const summaryLines = doc.splitTextToSize(
    'Third-year Computer Science student at Jimma University and practical full-stack developer with a cybersecurity background. Cursor AI Jimma Hackathon Winner and INSA 2026 Summer Camp Graduate – Cybersecurity. I design responsive interfaces, build Node.js and Express services, connect REST APIs, work with PostgreSQL, and apply defensive API security practices.',
    CONTENT_WIDTH
  );
  doc.text(summaryLines, MARGIN_LEFT, y);
  y += summaryLines.length * 4.5 + 6;

  // --- Education ---
  drawSectionHeading(doc, 'Education', y);
  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...DARK_TEXT);
  doc.text('Jimma University', MARGIN_LEFT, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...MUTED_TEXT);
  doc.text('Jimma, Ethiopia', PAGE_WIDTH - MARGIN_RIGHT, y, { align: 'right' });
  y += 5;
  doc.setTextColor(...BODY_TEXT);
  doc.text('Bachelor of Science in Computer Science — Third-Year Student', MARGIN_LEFT, y);
  y += 9;

  // --- Achievements ---
  drawSectionHeading(doc, 'Achievements', y);
  y += 7;

  // Hackathon
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...DARK_TEXT);
  doc.text('•  Cursor AI Jimma Hackathon Winner', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);
  const hackLines = doc.splitTextToSize(
    'Winner of the Cursor AI Hackathon held in Jimma. Demonstrated strong problem-solving skills and technical ability under competitive conditions.',
    CONTENT_WIDTH - 5
  );
  doc.text(hackLines, MARGIN_LEFT + 5, y);
  y += hackLines.length * 4.5 + 4;

  // INSA
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...DARK_TEXT);
  doc.text('•  INSA 2026 Summer Camp Graduate – Cybersecurity', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);
  const insaLines = doc.splitTextToSize(
    'Graduated from the INSA 2026 Summer Camp in Cybersecurity, completing a specialized cybersecurity training experience.',
    CONTENT_WIDTH - 5
  );
  doc.text(insaLines, MARGIN_LEFT + 5, y);
  y += insaLines.length * 4.5 + 6;

  // --- Technical Skills (compact) ---
  drawSectionHeading(doc, 'Technical Skills', y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);

  const skillRows = [
    ['Frontend:', 'HTML5, CSS3, JavaScript (ES6+), React.js, Responsive Web Design, REST API Integration'],
    ['Backend:', 'Node.js, Express.js, REST API Development, PostgreSQL, Authentication & Authorization, API Security'],
    ['Database & Security:', 'PostgreSQL, API Security, Authentication & Authorization, Rate Limiting, Security Headers'],
    ['Tools:', 'Git, GitHub, Postman, VS Code']
  ];

  skillRows.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(label, MARGIN_LEFT, y);
    const labelWidth = doc.getTextWidth(label) + 2;
    doc.setFont('helvetica', 'normal');
    doc.text(value, MARGIN_LEFT + labelWidth, y);
    y += 5;
  });

  // Page number
  drawPageNumber(doc, 1, 2);


  // ===================== PAGE 2 =====================
  doc.addPage();
  y = 22;

  // --- Featured Projects ---
  drawSectionHeading(doc, 'Featured Projects', y);
  y += 9;

  // --- PROOF ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...DARK_TEXT);
  doc.text('PROOF — Prove Your Skills', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(...ACCENT_COLOR);
  doc.text('Evidence-First Talent Platform  |  In Active Development', MARGIN_LEFT, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);
  const proofDesc = doc.splitTextToSize(
    'An evidence-first talent platform designed to help people demonstrate their skills through practical work and verified evidence, rather than relying solely on traditional credentials. Built with React, Node.js, PostgreSQL, and REST API architecture.',
    CONTENT_WIDTH
  );
  doc.text(proofDesc, MARGIN_LEFT, y);
  y += proofDesc.length * 4.5 + 3;

  doc.setFontSize(9.5);
  doc.text('Key features: Evidence-based skill verification, user profile system, structured assessment framework, portfolio builder.', MARGIN_LEFT, y);
  y += 5;
  doc.setTextColor(...MUTED_TEXT);
  doc.text('Technologies: React, Node.js, PostgreSQL, REST API', MARGIN_LEFT, y);
  y += 10;

  // Divider
  doc.setDrawColor(...DIVIDER_COLOR);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 8;

  // --- SecureAPI Guard ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...DARK_TEXT);
  doc.text('SecureAPI Guard', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(...ACCENT_COLOR);
  doc.text('Educational API Security Gateway  |  Completed', MARGIN_LEFT, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);
  const secDesc = doc.splitTextToSize(
    'An educational API security gateway developed using Node.js and Express to demonstrate API protection, request monitoring, and basic threat detection. Operates as an intermediary defensive layer that inspects, throttles, and logs traffic before it reaches internal business logic.',
    CONTENT_WIDTH
  );
  doc.text(secDesc, MARGIN_LEFT, y);
  y += secDesc.length * 4.5 + 3;

  doc.setFontSize(9.5);
  const secFeatures = doc.splitTextToSize(
    'Key features: Centralized defensive middleware, heuristic-based threat detection, rate limiting, security header hardening (Helmet), unique request tracking, automated testing suite.',
    CONTENT_WIDTH
  );
  doc.text(secFeatures, MARGIN_LEFT, y);
  y += secFeatures.length * 4.3 + 3;
  doc.setTextColor(...MUTED_TEXT);
  doc.text('Technologies: Node.js, Express.js, JavaScript, Helmet, Express Rate Limit', MARGIN_LEFT, y);
  y += 10;

  // Divider
  doc.setDrawColor(...DIVIDER_COLOR);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 8;

  // --- MiniIDS ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...DARK_TEXT);
  doc.text('MiniIDS', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(...ACCENT_COLOR);
  doc.text('C++ Educational Intrusion Detection System  |  Completed', MARGIN_LEFT, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);
  const miniDesc = doc.splitTextToSize(
    'A systems-level educational project exploring host-based security monitoring through log parsing and pattern analysis. Processes raw authentication records to uncover anomalous security events using C++ STL.',
    CONTENT_WIDTH
  );
  doc.text(miniDesc, MARGIN_LEFT, y);
  y += miniDesc.length * 4.5 + 3;

  doc.setFontSize(9.5);
  doc.text('Key features: Authentication log analysis, brute-force detection, blacklist management, alert generation.', MARGIN_LEFT, y);
  y += 5;
  doc.setTextColor(...MUTED_TEXT);
  doc.text('Technologies: C++, STL, Log Analysis, File Handling, Pattern Matching', MARGIN_LEFT, y);
  y += 10;

  // Divider
  doc.setDrawColor(...DIVIDER_COLOR);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 8;

  // --- Other Projects ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...DARK_TEXT);
  doc.text('Additional Projects', MARGIN_LEFT, y);
  y += 7;

  // DEL FRE
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('•  DEL FRE School Student Registration System', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...BODY_TEXT);
  doc.text('School administration workflow concept — student registration, enrollment records, and administrative dashboard.', MARGIN_LEFT + 5, y);
  y += 5;
  doc.setTextColor(...MUTED_TEXT);
  doc.setFontSize(9);
  doc.text('Technologies: Web Technologies, Relational Database Design, Systems Analysis', MARGIN_LEFT + 5, y);
  y += 7;

  // Visit Jimma
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...DARK_TEXT);
  doc.text('•  Visit Jimma', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...BODY_TEXT);
  doc.text("Tourism and cultural heritage web concept showcasing Jimma's attractions, history, and visitor information.", MARGIN_LEFT + 5, y);
  y += 5;
  doc.setTextColor(...MUTED_TEXT);
  doc.setFontSize(9);
  doc.text('Technologies: HTML5, CSS3, JavaScript, Responsive Design', MARGIN_LEFT + 5, y);
  y += 10;

  // --- Professional Training on page 2 ---
  drawSectionHeading(doc, 'Professional Training & Experience', y);
  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...DARK_TEXT);
  doc.text('INSA 2026 Summer Camp Graduate – Cybersecurity (2026)', MARGIN_LEFT, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...BODY_TEXT);
  doc.text('Graduated from the INSA 2026 Summer Camp in Cybersecurity, completing a specialized cybersecurity training experience.', MARGIN_LEFT, y);
  y += 10;

  // --- Contact on page 2 ---
  doc.setDrawColor(...DIVIDER_COLOR);
  doc.line(MARGIN_LEFT, y, PAGE_WIDTH - MARGIN_RIGHT, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...MUTED_TEXT);
  doc.text('Contact: chalajima6138@gmail.com  |  +251961388060  |  github.com/chalajima6138-hue  |  linkedin.com/in/chala-jima-011560417', MARGIN_LEFT, y);

  // Page number
  drawPageNumber(doc, 2, 2);

  // Save
  const buffer = Buffer.from(doc.output('arraybuffer'));
  writeFileSync(OUTPUT_PATH, buffer);
  console.log(`✅ Portfolio PDF generated: ${OUTPUT_PATH}`);
  console.log(`   File size: ${(buffer.length / 1024).toFixed(1)} KB`);
}

function drawSectionHeading(doc, text, y) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...ACCENT_COLOR);
  doc.text(text.toUpperCase(), MARGIN_LEFT, y);
  
  // Underline accent
  const textWidth = doc.getTextWidth(text.toUpperCase());
  doc.setDrawColor(...ACCENT_COLOR);
  doc.setLineWidth(0.6);
  doc.line(MARGIN_LEFT, y + 1.5, MARGIN_LEFT + textWidth, y + 1.5);
}

function drawPageNumber(doc, current, total) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED_TEXT);
  doc.text(`Chala Jima — Portfolio`, MARGIN_LEFT, 290);
  doc.text(`Page ${current} of ${total}`, PAGE_WIDTH - MARGIN_RIGHT, 290, { align: 'right' });
}

createPDF();
