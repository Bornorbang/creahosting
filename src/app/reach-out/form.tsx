"use client";
import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
export default function ContactForm(){
  const [subject,setSubject]=useState('General enquiry');
  const [message,setMessage]=useState('');
  const [submitted,setSubmitted]=useState(false);
  const [sending,setSending]=useState(false);
  const [error,setError]=useState('');
  useEffect(()=>{const query=new URLSearchParams(window.location.search);const value=query.get('subject');if(value)setSubject(value);const initialMessage=query.get('message');if(initialMessage)setMessage(initialMessage)},[]);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();if(sending)return;setError('');setSending(true);
    const form=e.currentTarget;const values=Object.fromEntries(new FormData(form).entries());
    try{const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});const result=await response.json();if(!response.ok)throw new Error(result.error || 'Unable to send your message.');setSubmitted(true);form.reset();setMessage('');setSubject('General enquiry');}catch(err){setError(err instanceof Error ? err.message : 'Unable to send your message. Please try again.')}finally{setSending(false)}
  }
  if(submitted)return <div className="reach-success" role="status" aria-live="polite"><CheckCircle2 aria-hidden="true"/><h3>Thank you for getting in touch.</h3><p>Your message has been sent. Our team will get back to you.</p><button type="button" onClick={()=>setSubmitted(false)}>Write another message <ArrowRight/></button></div>;
  return <form onSubmit={submit} className="reach-form"><div className="reach-form-row"><label htmlFor="contact-name">Your name <span>*</span><input id="contact-name" name="name" autoComplete="name" maxLength={100} required placeholder="Jane Smith"/></label><label htmlFor="contact-email">Email address <span>*</span><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="jane@example.com"/></label></div><label htmlFor="contact-company">Company <small>Optional</small><input id="contact-company" name="company" autoComplete="organization" maxLength={150} placeholder="Your company name"/></label><label htmlFor="contact-subject">What can we help with? <span>*</span><input id="contact-subject" name="subject" value={subject} onChange={e=>setSubject(e.target.value)} maxLength={200} required/></label><label htmlFor="contact-message">Your message <span>*</span><textarea id="contact-message" name="message" required maxLength={10000} rows={6} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us a little about your enquiry..."/></label><div style={{position:'absolute',left:'-10000px'}} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>{error&&<p role="alert" style={{color:'#bc1231'}}>{error}</p>}<button className="reach-submit" type="submit" disabled={sending}>{sending?'Sending...':'Send'} <ArrowRight/></button></form>
}
