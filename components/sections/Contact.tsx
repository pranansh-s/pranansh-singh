import React, { useState } from 'react';
import Image from 'next/image';

import { motion } from 'framer-motion';
import tw from 'tailwind-styled-components';

import Header from '@/components/ui/Header';

import { staggerContainer, swipeUpRevealChild } from '@/constants/motion';
import { IconLink, SocialLinks } from '@/constants/socials';

const EMAIL = 'prananshsingh@gmail.com';

const inputFields = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'what should I call you?', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'where should I reply?', autoComplete: 'email' },
] as const;

const Contact = () => {
  const [formData, setFormData] = useState({ email: '', name: '', body: '' });
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMailSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { email, name, body } = formData;
    if (!email.length || !name.length || !body.length) return;
    const subject = encodeURIComponent(`project: ${name}`);
    const mailBody = encodeURIComponent(`${body}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${mailBody}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <ContactContainer id="connect" aria-label="Connect With Me">
      <Header title="contact" />
      <ContactContent>
        <StyledForm {...staggerContainer} onSubmit={handleMailSend}>
          {inputFields.map(field => (
            <Field key={field.name} {...swipeUpRevealChild}>
              <FieldLabel htmlFor={field.name}>{field.label}</FieldLabel>
              <StyledInput
                id={field.name}
                name={field.name}
                type={field.type}
                value={formData[field.name]}
                placeholder={field.placeholder}
                autoComplete={field.autoComplete}
                onChange={handleInputChange}
                required
              />
            </Field>
          ))}
          <Field {...swipeUpRevealChild}>
            <FieldLabel htmlFor="body">Message</FieldLabel>
            <StyledTextArea
              id="body"
              name="body"
              value={formData.body}
              placeholder="tell me about what you're building..."
              onChange={handleInputChange}
              rows={4}
              required
            />
          </Field>
          <SubmitButton aria-label="Send message" type="submit" whileTap={{ scale: 0.97 }} {...swipeUpRevealChild}>
            Send message <SubmitArrow aria-hidden>&rarr;</SubmitArrow>
          </SubmitButton>
        </StyledForm>
        <InfoColumn
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <InfoGroup>
            <InfoLabel>Email</InfoLabel>
            <EmailRow>
              <EmailLink href={`mailto:${EMAIL}`}>{EMAIL}</EmailLink>
              <CopyAction type="button" onClick={handleCopyEmail} aria-label="Copy email address">
                {copied ? 'Copied' : 'Copy'}
              </CopyAction>
            </EmailRow>
          </InfoGroup>

          <InfoGroup>
            <InfoLabel>Location</InfoLabel>
            <InfoValue>Lucknow, India</InfoValue>
          </InfoGroup>

          <InfoGroup>
            <InfoLabel>Elsewhere</InfoLabel>
            <SocialIconsRow>
              {SocialLinks.map((item: IconLink) => (
                <SocialIconLink
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                >
                  <Image
                    width={22}
                    height={22}
                    src={item.icon}
                    alt={item.name}
                    className="opacity-70 transition-opacity duration-200 hover:opacity-100"
                  />
                </SocialIconLink>
              ))}
            </SocialIconsRow>
          </InfoGroup>
        </InfoColumn>
      </ContactContent>
    </ContactContainer>
  );
};

export default Contact;

const ContactContainer = tw.section`
  relative
  mx-auto
  max-w-[1600px]
  space-y-12
  overflow-clip
  p-sm-md
  sm:space-y-16
  md:p-md
  xl:space-y-24
  xl:p-xl
`;

const ContactContent = tw.div`
  flex
  flex-col
  items-stretch
  gap-12
  xl:flex-row
  xl:items-start
  xl:gap-16
`;

const StyledForm = tw(motion.form)`
  flex
  w-full
  flex-col
  gap-10
  font-outerRegular
  sm:gap-12
  xl:w-3/5
`;

const Field = tw(motion.div)`
  group
  flex
  flex-col
  gap-3
`;

const FieldLabel = tw.label`
  w-max
  text-xs
  uppercase
  tracking-widest
  text-primary/60
  transition-colors
  duration-300
  group-focus-within:text-secondary
`;

const StyledInput = tw.input`
  hov
  w-full
  border-b-2
  border-primary/15
  bg-transparent
  py-3
  text-xl
  text-primary
  transition-[border-color]
  duration-300
  placeholder:text-primary/35
  focus:border-secondary/70
  focus:outline-none
  sm:py-4
  sm:text-3xl
  md:cursor-none
`;

const StyledTextArea = tw.textarea`
  hov
  w-full
  resize-none
  border-b-2
  border-primary/15
  bg-transparent
  py-3
  text-xl
  text-primary
  transition-[border-color]
  duration-300
  placeholder:text-primary/35
  focus:border-secondary/70
  focus:outline-none
  sm:py-4
  sm:text-3xl
  md:cursor-none
`;

const SubmitButton = tw(motion.button)`
  hov
  group
  mt-2
  flex
  w-max
  items-center
  gap-4
  font-bagelRegular
  text-3xl
  uppercase
  tracking-wide
  text-secondary
  transition-colors
  duration-300
  hover:text-secondary-glow
  sm:text-4xl
  md:hover:cursor-none
`;

const SubmitArrow = tw.span`
  inline-block
  transition-transform
  duration-300
  group-hover:translate-x-3
`;

const InfoColumn = tw(motion.aside)`
  flex
  w-full
  flex-col
  items-start
  gap-10
  pt-2
  xl:w-2/5
  xl:pl-16
`;

const InfoGroup = tw.div`
  flex
  flex-col
  items-start
  gap-2.5
`;

const InfoLabel = tw.span`
  font-outerRegular
  text-xs
  uppercase
  tracking-widest
  text-primary/50
`;

const InfoValue = tw.span`
  font-outerRegular
  text-base
  text-primary/80
  sm:text-lg
`;

const EmailRow = tw.div`
  flex
  flex-wrap
  items-center
  gap-4
`;

const EmailLink = tw.a`
  hov
  font-outerRegular
  text-base
  text-primary/90
  underline
  decoration-primary/20
  underline-offset-8
  transition-colors
  duration-200
  hover:text-secondary
  hover:decoration-secondary
  sm:text-xl
  md:cursor-none
`;

const CopyAction = tw.button`
  hov
  font-outerRegular
  text-xs
  uppercase
  tracking-widest
  text-primary/60
  underline
  decoration-primary/20
  underline-offset-4
  transition-colors
  duration-200
  hover:text-secondary
  hover:decoration-secondary
  md:cursor-none
`;

const SocialIconsRow = tw.div`
  mt-1
  flex
  items-center
  gap-5
`;

const SocialIconLink = tw.a`
  hov
  flex
  items-center
  rounded-full
  p-1.5
  transition-colors
  duration-200
  hover:bg-secondary/15
  md:cursor-none
`;
