'use client';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
export function ThemeToggle(){const [dark,setDark]=useState(false);useEffect(()=>setDark(document.documentElement.dataset.theme==='dark'),[]);function toggle(){const next=!dark;setDark(next);document.documentElement.dataset.theme=next?'dark':'light';localStorage.setItem('rk-theme',next?'dark':'light')}return <button onClick={toggle} className="icon-button" aria-label="Toggle colour theme">{dark?<Sun size={16}/>:<Moon size={16}/>}</button>}
