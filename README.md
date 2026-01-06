apps readme file

WebApp for dating my gf

aktor:
- user (nana , calon apcar sayyid)

fitur :
- Login Page - Simple authentication dengan credentials yang udah ada
- Memory Gallery - Carousel/grid foto-foto kalian berdua dengan captions
- Timeline - Story perjalanan hubungan dari awal kenal sampai sekarang
- Reasons Page - List alasan kenapa kamu suka sama dia (animated reveals)
- The Question Page - Halaman utama dengan pertanyaan "Mau jadi pacar aku?" + tombol jawaban
- Celebration Page - Konfetti & message sweet kalau dia klik "Ya"

use case :
1. Nana Login
   - Input email & password
   - Redirect ke welcome page

2. Explore Memories
   - Browse foto-foto
   - Baca captions/stories
   - Navigate timeline

3. Read Love Reasons
   - Scroll/click untuk reveal reasons satu-satu
   - Animasi yang engaging

4. Answer The Question
   - Tombol "Ya" dan "Mungkin Nanti" (jangan kasih tombol "Tidak" 😄) , kalau nana pencet tidak maka dia akan ngasi form itu terus menerus
   - Submit answer

5. Celebration
   - Lihat celebration page
   - Option download certificate/screenshot

user flow :
Login → Welcome/Intro → 
  ↓
Choose Path:
  → Memory Gallery → Timeline → Reasons → The Question
  or
  → Direct Navigation via Navbar
  ↓
The Question Page (main goal)
  ↓
[Ya] → Celebration 🎉
[Mungkin Nanti] → Redirect ke Reasons page lagi 😅

tech stack :
- Frontend: React.js + Tailwind CSS
- so far biar gausa deploy server make mock aja smeuanya di frontend, jadi buat folder data di src
- Deployment: Vercel/Netlify
- Animations: Framer Motion/GSAP
- State Management: React Context API
- UI/UX yang unik 


breakdown :
- pertanyannya :
 - Soo after everything we`ve been through
 - Every hour and minute we`ve spent together
 - All the laughter , jokes , and memories we`ve created
 - I know things will get tough sometimes
 - But I promise to always be there for you
 - To support you , to care for you , and to love you 
 - So , what do you say?
 - Will you be my girlfriend?



 
