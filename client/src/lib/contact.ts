export function createMailtoLink(data: { name: string; email: string; subject?: string; message: string }): string {
  const subject = (data.subject || `Portfolio Contact: ${data.name}`).replace(/[\r\n]+/g, ' ').trim();
  const body = `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`;
  return `mailto:dwivedishivam828734@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
