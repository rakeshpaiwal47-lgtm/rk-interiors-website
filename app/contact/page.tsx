'use client';
import { useState } from 'react';
import { Eyebrow } from '@/components/sections';

export default function Contact(){
  const [sent,setSent]=useState(false);
  return <><section className="page-hero"><Eyebrow>Begin a conversation</Eyebrow><h1 className="display">Have a space<br/>in <em>mind?</em></h1></section><section className="section contact-layout"><div><p className="lead">Tell us a little about what you have in mind. We’ll get back to you within two working days.</p><p style={{marginTop:40,fontFamily:'DM Mono',fontSize:12}}>hello@rkinteriors.in<br/>+91 98765 43210<br/><br/>Indiranagar, Bengaluru<br/>Karnataka 560038</p></div><form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}>{[['Your name','text'],['Email address','email'],['Phone number','tel']].map(([label,type])=><label key={label}>{label}<input required type={type}/></label>)}<label>Project type<select defaultValue=""><option value="" disabled>Select one</option><option>Residential</option><option>Hospitality</option><option>Commercial</option></select></label><label>Tell us about your project<textarea rows={4}/></label><button className="button">{sent?'Thank you — we’ll be in touch':'Send enquiry ↗'}</button></form></section></>;
}
