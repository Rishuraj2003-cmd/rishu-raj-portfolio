import { Github, Linkedin, Mail, Phone, Code2 } from 'lucide-react'

const icons = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
  code: Code2,
}

export default function SocialIcon({ icon, ...props }) {
  const Icon = icons[icon] ?? Code2
  return <Icon {...props} />
}
