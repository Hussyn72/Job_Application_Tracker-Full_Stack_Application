import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { JobApplication } from '../types';
import { format } from 'date-fns';

export const exportToPDF = (applications: JobApplication[]) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPosition = margin;

  // Title
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Job Applications Report', pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 20;

  // Date
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated on: ${format(new Date(), 'PPP')}`, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 20;

  // Applications
  applications.forEach((app, index) => {
    if (yPosition > 270) { // Start new page if needed
      doc.addPage();
      yPosition = margin;
    }

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(`${index + 1}. ${app.position} at ${app.company}`, margin, yPosition);
    yPosition += 10;

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Status: ${app.status}`, margin, yPosition);
    doc.text(`Location: ${app.location}`, margin + 60, yPosition);
    yPosition += 8;

    doc.text(`Applied: ${format(new Date(app.applicationDate), 'PP')}`, margin, yPosition);
    doc.text(`Source: ${app.source}`, margin + 60, yPosition);
    yPosition += 8;

    if (app.salary) {
      doc.text(`Salary: ${app.salary}`, margin, yPosition);
      yPosition += 8;
    }

    if (app.notes) {
      const splitNotes = doc.splitTextToSize(app.notes, pageWidth - 2 * margin);
      doc.text(`Notes: ${splitNotes.join(' ')}`, margin, yPosition);
      yPosition += 8;
    }

    yPosition += 10; // Space between applications
  });

  doc.save('job-applications-report.pdf');
};

export const exportToExcel = (applications: JobApplication[]) => {
  const worksheet = XLSX.utils.json_to_sheet(
    applications.map(app => ({
      Company: app.company,
      Position: app.position,
      Location: app.location,
      Status: app.status,
      'Job Type': app.jobType,
      'Application Date': format(new Date(app.applicationDate), 'PP'),
      Source: app.source,
      Salary: app.salary || '',
      Priority: app.priority,
      'Contact Person': app.contactPerson || '',
      'Contact Email': app.contactEmail || '',
      Notes: app.notes || '',
      Tags: app.tags.join(', '),
    }))
  );

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Job Applications');
  
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  
  saveAs(data, 'job-applications-report.xlsx');
};