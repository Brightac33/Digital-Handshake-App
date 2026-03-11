/**
 * Notification Service (Resend Free Tier Simulation)
 */

export interface NotificationPayload {
  to: string;
  subject: string;
  message: string;
  link?: string;
}

export async function sendNotification(payload: NotificationPayload): Promise<boolean> {
  // In production, this would use the Resend SDK or API
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({...});
  
  console.log('--- SENT NOTIFICATION (MOCK) ---');
  console.log(`TO: ${payload.to}`);
  console.log(`SUBJECT: ${payload.subject}`);
  console.log(`MESSAGE: ${payload.message}`);
  if (payload.link) console.log(`LINK: ${payload.link}`);
  console.log('--------------------------------');

  // Simulate a short API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return true;
}

/**
 * Sends an invitation to sign a new handshake agreement.
 */
export async function sendHandshakeInvite(email: string, senderName: string, agreementTitle: string, inviteLink: string) {
  return sendNotification({
    to: email,
    subject: `New Digital Handshake: ${agreementTitle}`,
    message: `${senderName} has requested your signature on a digital handshake for "${agreementTitle}". Click the link below to review and sign securely.`,
    link: inviteLink
  });
}

/**
 * Sends an alert when a milestone is approved.
 */
export async function sendMilestoneUpdate(email: string, agreementTitle: string, milestoneName: string, status: 'APPROVED' | 'DISPUTED') {
  const isApproved = status === 'APPROVED';
  return sendNotification({
    to: email,
    subject: `Handshake Update: ${agreementTitle}`,
    message: `The milestone "${milestoneName}" for your agreement "${agreementTitle}" has been ${status}. ${isApproved ? 'Escrow funds have been queued for release.' : 'Payment is currently frozen pending resolution.'}`
  });
}
