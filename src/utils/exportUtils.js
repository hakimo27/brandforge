export const exportToPNG = async (element, filename, theme) => {
  if (!element) return;
  const html2canvas = (await import('html2canvas')).default;
  const canvas = await html2canvas(element, { 
    scale: 2, 
    backgroundColor: theme === 'dark' ? '#0F0F1E' : '#FFFFFF' 
  });
  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = canvas.toDataURL();
  link.click();
};

export const exportToPDF = async (element, filename, theme) => {
  if (!element) return;
  const html2canvas = (await import('html2canvas')).default;
  const { default: jsPDF } = await import('jspdf');
  const canvas = await html2canvas(element, { 
    scale: 2, 
    backgroundColor: theme === 'dark' ? '#0F0F1E' : '#FFFFFF' 
  });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const imgWidth = 210;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
  pdf.save(`${filename}.pdf`);
};

export const encodeProjectToURL = (project) => {
  const data = { ...project, logoUrl: project.logoUrl };
  return btoa(encodeURIComponent(JSON.stringify(data)));
};

export const decodeProjectFromURL = (encoded) => {
  try {
    return JSON.parse(decodeURIComponent(atob(encoded)));
  } catch {
    return null;
  }
};