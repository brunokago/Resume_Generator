import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Generate and download PDF from the resume preview
 * @param {string} templateName - Name of the selected template
 */
export async function generatePDF(templateName) {
  const resumeElement = document.getElementById('resume-content');
  
  if (!resumeElement) {
    console.error('Resume content not found');
    return;
  }

  try {
    // Show loading indicator (optional enhancement)
    const originalContent = resumeElement.innerHTML;
    
    // Capture the resume as a canvas
    const canvas = await html2canvas(resumeElement, {
      scale: 2, // Higher quality
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    // Convert canvas to image
    const imgData = canvas.toDataURL('image/png');
    
    // Calculate PDF dimensions
    const imgWidth = 210; // A4 width in mm
    const pageHeight = 297; // A4 height in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    
    // Create PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    let position = 0;

    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add additional pages if content is longer than one page
    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Download the PDF
    const fileName = `resume_${templateName}_${Date.now()}.pdf`;
    pdf.save(fileName);
    
    console.log('PDF generated successfully:', fileName);
  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('There was an error generating the PDF. Please try again.');
  }
}

/**
 * Print the resume directly
 */
export function printResume() {
  window.print();
}
