// Contact points used across the site, in one place so a change of number
// or booking link is one edit.
export const CALENDLY_URL = 'https://calendly.com/luis-lozoya-tech/30min'
export const WHATSAPP_NUMBER = '18643657897'
export const EMAIL = 'luis@iberiatechsolutions.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/company/iberiatechsolutions/'
export const GITHUB_LLM_AUDIT = 'https://github.com/Javierlozo/llm-audit'

export function whatsappLink(message?: string) {
  return message
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`
}
