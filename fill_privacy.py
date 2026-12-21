#!/usr/bin/env python3
"""Fill the privacy page placeholders.  Usage: python3 fill_privacy.py "Your Name or Company" you@email.com 13
(last argument: minimum age, 13 or 16)"""
import sys,datetime,re
n,e,a=sys.argv[1:4]
s=open('privacy.html',encoding='utf-8').read()
s=s.replace('[YOUR NAME OR COMPANY]',n).replace('[YOUR EMAIL]',e).replace('[13/16, depending on your region]',a)
s=s.replace('[DATE]',datetime.date.today().strftime('%d %B %Y'))
s=re.sub(r'<p><em>Template:.*?</em></p>','',s)
open('privacy.html','w',encoding='utf-8').write(s)
print('left over brackets:',re.findall(r'\[[A-Z][^\]]*\]',s))
