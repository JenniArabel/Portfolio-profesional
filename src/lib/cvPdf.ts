import type { jsPDF } from 'jspdf'
import { profile } from '../data/cv'
import type { TranslationData } from '../i18n/LanguageContext'
import { siteUrl } from '../seo/schemas'

type Rgb = [number, number, number]

const ACCENT: Rgb = [162, 28, 175]
const INK: Rgb = [24, 24, 27]
const BODY: Rgb = [63, 63, 70]
const MUTED: Rgb = [113, 113, 122]
const RULE: Rgb = [228, 228, 231]
const WHITE: Rgb = [255, 255, 255]

const MARGIN = 18
const HEADER_HEIGHT = 40
const PAGE_BOTTOM = 280
const LINE = 4.5

type Labels = {
  summary: string
  experience: string
  projects: string
  technicalSkills: string
  softSkills: string
  education: string
  certifications: string
  production: string
  soon: string
}

export async function buildCvPdf(data: TranslationData, labels: Labels): Promise<jsPDF> {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF('p', 'mm', 'a4')
  const pageWidth = doc.internal.pageSize.getWidth()
  const contentWidth = pageWidth - MARGIN * 2
  let y = 0

  const color = (rgb: Rgb) => doc.setTextColor(rgb[0], rgb[1], rgb[2])
  const font = (style: 'normal' | 'bold' | 'italic', size: number, rgb: Rgb) => {
    doc.setFont('helvetica', style)
    doc.setFontSize(size)
    color(rgb)
  }
  const ensure = (height: number) => {
    if (y + height > PAGE_BOTTOM) {
      doc.addPage()
      y = MARGIN
    }
  }
  const wrap = (text: string, width: number): string[] => doc.splitTextToSize(text, width)

  // Header band
  doc.setFillColor(ACCENT[0], ACCENT[1], ACCENT[2])
  doc.rect(0, 0, pageWidth, HEADER_HEIGHT, 'F')
  font('bold', 24, WHITE)
  doc.text(profile.name, MARGIN, 17)
  font('normal', 11.5, WHITE)
  doc.text(`${profile.title}  ·  ${profile.headline}`, MARGIN, 25)
  font('normal', 8.5, [250, 232, 255])
  doc.text(`${profile.location}  |  ${profile.email}  |  ${profile.phone}`, MARGIN, 32)
  const linkY = 36.5
  const linkedinLabel = 'linkedin.com/in/jenniferarabel'
  const githubLabel = 'github.com/JenniArabel'
  doc.textWithLink(linkedinLabel, MARGIN, linkY, { url: profile.linkedin })
  const afterLinkedin = MARGIN + doc.getTextWidth(linkedinLabel)
  doc.text('  |  ', afterLinkedin, linkY)
  const githubX = afterLinkedin + doc.getTextWidth('  |  ')
  doc.textWithLink(githubLabel, githubX, linkY, { url: profile.github })
  doc.text('  |  ', githubX + doc.getTextWidth(githubLabel), linkY)
  const siteX = githubX + doc.getTextWidth(githubLabel) + doc.getTextWidth('  |  ')
  doc.textWithLink(siteUrl.replace('https://', ''), siteX, linkY, { url: siteUrl })
  y = HEADER_HEIGHT + 10

  const heading = (title: string) => {
    ensure(16)
    font('bold', 10.5, ACCENT)
    doc.text(title.toUpperCase(), MARGIN, y)
    y += 2
    doc.setDrawColor(RULE[0], RULE[1], RULE[2])
    doc.setLineWidth(0.3)
    doc.line(MARGIN, y, pageWidth - MARGIN, y)
    y += 6
  }

  const paragraph = (text: string, size = 9.5, rgb: Rgb = BODY, width = contentWidth, x = MARGIN) => {
    font('normal', size, rgb)
    for (const line of wrap(text, width)) {
      ensure(LINE)
      doc.text(line, x, y)
      y += LINE
    }
  }

  const bullets = (items: string[], size = 9) => {
    const indent = 4.5
    for (const item of items) {
      // Measure with the same font used to draw, or lines overflow the margin.
      font('normal', size, BODY)
      const lines = wrap(item, contentWidth - indent)
      ensure(lines.length * LINE)
      font('normal', size, ACCENT)
      doc.text('•', MARGIN + 0.5, y)
      font('normal', size, BODY)
      for (const line of lines) {
        doc.text(line, MARGIN + indent, y)
        y += LINE
      }
      y += 0.6
    }
  }

  // Summary
  heading(labels.summary)
  data.summary.forEach((text, i) => {
    paragraph(text)
    if (i < data.summary.length - 1) y += 1.5
  })
  y += 6

  // Experience
  heading(labels.experience)
  data.experience.forEach((job) => {
    ensure(22)
    font('bold', 10.5, INK)
    doc.text(job.role, MARGIN, y)
    font('normal', 9, MUTED)
    doc.text(job.period, pageWidth - MARGIN, y, { align: 'right' })
    y += 4.8
    font('bold', 9.5, ACCENT)
    doc.text(job.company, MARGIN, y)
    if (job.modality) {
      font('normal', 8, MUTED)
      doc.text(job.modality, pageWidth - MARGIN, y, { align: 'right' })
    }
    y += 5.2
    bullets(job.highlights)
    y += 3.5
  })
  y += 1

  // Projects
  heading(labels.projects)
  data.projects.forEach((project) => {
    ensure(24)
    font('bold', 10.5, INK)
    doc.text(project.name, MARGIN, y)
    const status = project.status === 'production' ? labels.production : labels.soon
    font('normal', 9, MUTED)
    doc.text(`${project.kind}  ·  ${status}`, pageWidth - MARGIN, y, { align: 'right' })
    y += 4.8
    font('normal', 9, ACCENT)
    doc.textWithLink(project.url.replace('https://', ''), MARGIN, y, { url: project.url })
    y += 5
    paragraph(project.description, 9)
    if (project.highlights.length > 0) {
      y += 1
      bullets(project.highlights)
    }
    y += 0.5
    paragraph(project.stack.join('  ·  '), 8.5, MUTED)
    y += 5
  })
  y += 1

  // Skills
  heading(labels.technicalSkills)
  const labelWidth = 50
  data.skillGroups.forEach((group) => {
    font('normal', 9, BODY)
    const lines = wrap(group.items.join(', '), contentWidth - labelWidth)
    ensure(lines.length * LINE + 1)
    font('bold', 9, INK)
    doc.text(group.label, MARGIN, y)
    font('normal', 9, BODY)
    for (const line of lines) {
      doc.text(line, MARGIN + labelWidth, y)
      y += LINE
    }
    y += 1.2
  })
  y += 6

  // Education
  heading(labels.education)
  data.education.forEach((item) => {
    ensure(11)
    font('bold', 9.5, INK)
    doc.text(item.degree, MARGIN, y)
    font('normal', 9, MUTED)
    doc.text(item.period, pageWidth - MARGIN, y, { align: 'right' })
    y += 4.6
    font('normal', 9, BODY)
    doc.text(item.institution, MARGIN, y)
    y += 6.5
  })
  y += 2

  // Certifications
  heading(labels.certifications)
  bullets(data.certifications, 8.8)
  y += 6

  // Soft skills
  heading(labels.softSkills)
  paragraph(data.softSkills.join('  ·  '))

  // Footer on every page
  const pages = doc.getNumberOfPages()
  for (let page = 1; page <= pages; page++) {
    doc.setPage(page)
    font('normal', 8, MUTED)
    doc.text(`${profile.name}  ·  ${profile.title}`, MARGIN, 289)
    doc.text(`${page} / ${pages}`, pageWidth - MARGIN, 289, { align: 'right' })
  }

  return doc
}
