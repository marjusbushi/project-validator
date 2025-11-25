# 📘 Protokolli i Validimit të Produkteve Softuerike (5 Faza)

**Autor:** Marjus Bushi  
**Qëllimi:**  
Të krijohet një proces i strukturuar me 5 faza për të validuar idetë e produkteve softuerike (MVP, SaaS, Marketplace, Mobile Apps), në mënyrë që:

- Idetë emocionale të mos kalojnë vetëm se “më pëlqejnë”.  
- Çdo ide të kalojë në disa filtra objektivë: **Research, Validim, Zhvillim MVP, Marketing Test, Shitje**.  
- Në fund të çdo faze të kemi:  
  - **Raport GO / FIX / STOP**  
  - **Shënim: çfarë duhet rregulluar, nëse nuk kalon.**
- Nëse një ide ka kaluar të gjitha fazat por **nuk ka sukses në treg**, të mund të analizojmë **në cilën fazë ka qenë dobësia**.

Ky dokument shërben si bazë për t’u kthyer më pas në sistem survey / formë interaktive në Cursor, ku çdo hap mund të plotësohet dhe të gjenerojë raport automatik.

---

## 0. STRUKTURA E PËRDORIMIT

Për çdo ide krijohet një seksion i ri duke përdorur këtë template.

```text
## IDE: [Emri i idesë]
- ID: [id unike p.sh. product-2025-001]
- Data e nisjes: [yyyy-mm-dd]
- Owner: [emri]
- Segmenti kryesor: [B2B / B2C / të dyja]
- Tipi: [MVP / SaaS / Marketplace / Mobile App / AI tool]
```

Më pas ndiqen me radhë fazat:

1. [FAZA 1 – RESEARCH](#faza-1--research)  
2. [FAZA 2 – VALIDIM KLIENTËSH](#faza-2--validim-klientësh)  
3. [FAZA 3 – ZHVILLIM-MVP](#faza-3--zhvillim-mvp)  
4. [FAZA 4 – TEST-MARKETING](#faza-4--test-marketing)  
5. [FAZA 5 – SHITJE & GO/NO-GO FINAL](#faza-5--shitje--gono-go-final)  
6. [POST-MORTEM – Analiza pse nuk funksionoi](#6-post-mortem--analiza-pse-nuk-funksionoi)  
7. [PËR PËRDORIM ME CURSOR / SURVEY SISTEM](#7-për-përdorim-me-cursor--survey-sistem)

Në fund të çdo faze ka:

- **Raport Faze** → GO / FIX / STOP  
- Fusha **“Çfarë nuk kaloi?”** për të dokumentuar problemet.  
- Fusha **“Çfarë duhet rregulluar?”** për përmirësime konkrete.

---

## FAZA 1 – RESEARCH

**Qëllimi:**  
Të identifikohet nëse problemi që zgjidh ideja është real, i shpeshtë, i rëndësishëm dhe me treg të mjaftueshëm.

**Rezultati i pritur:**  
Vendos nëse ia vlen që ideja të shkojë në Fazën 2 (Validim me klientë).

### 1.1 Meta

- Data e Research: `[...]`  
- Personi përgjegjës: `[...]`  
- Segmenti i targetuar: `[...]` (p.sh. dyqane retail, restorante, agjenci marketingu, prodhues, etj.)  
- Tipi klientit: `B2B / B2C / të dyja`  

### 1.2 Pyetje / Vlerësime (Score 0–5)

Përdoret shkalla 0–5:

- 0 = Jo fare / nuk ekziston  
- 1–2 = Pak / rastësisht  
- 3 = Mesatarisht  
- 4 = Shumë  
- 5 = Shumë shumë / problem kritik  

1. **Sa i shpeshtë është problemi?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

2. **Sa i dhimbshëm është problemi (kosto kohe / parash / stresi)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

3. **A po përdorin klientët zgjidhje alternative (software, Excel, procedura manuale)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

4. **Sa i madh është tregu potencial (numri i klientëve që e kanë këtë problem)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

### 1.3 Pikë totale & Vendim

- **Total Research Score (0–20):** `[...]`

**Rregulli i vendimit:**

- **15–20 = GO** → Ideja kalon në **Faza 2 – Validim**  
- **10–14 = FIX** → Kërkohet **research shtesë** (më shumë intervista / analiza tregu)  
- **0–9 = STOP** → Ideja nuk vazhdohet për momentin (mund të rishikohet në të ardhmen)

### 1.4 Raport Faze 1 – Research

- Vendim: `GO / FIX / STOP`  
- **Çfarë nuk kaloi (pse)?**  
  - `[...]`
- **Çfarë duhet rregulluar / hulumtuar më shumë?**  
  - `[...]`

---

## FAZA 2 – VALIDIM KLIENTËSH

**Qëllimi:**  
Të vërtetohet që klientët realë:

- e njohin problemin,  
- e pranojnë si problem,  
- kanë interes të qartë për zgjidhje,
- dhe janë të gatshëm të testojnë / potencialisht të paguajnë.

**Rezultati i pritur:**  
Dallimi midis **“ide e bukur”** dhe **“nevojë reale të tregut”**.

### 2.1 Meta

- Numri i klientëve të intervistuar: `[...]` (target minimal: p.sh. ≥ 10)  
- Segmentet e përfshira: `[...]`  
- Forma e kontaktit: `[...]` (telefon, Zoom, vizitë fizike, email, survey online)

### 2.2 Pyetje kryesore (jehonë nga klientët, Score 0–5)

1. **Klientët e pranojnë që e kanë këtë problem?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

2. **Sa urgjent e konsiderojnë klientët këtë problem (prioritet në biznes)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

3. **Sa të gatshëm janë klientët të testojnë një version beta / demo?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

4. **A kanë shprehur interes të qartë për pagesë (jo vetëm “shumë bukur si ide”)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

### 2.3 Metrika minimale (jo vetëm opinion)

- Klientë të intervistuar gjithsej: `[...]`  
- Klientë që thanë “Po, do e testoj”: `[...]`  
- Klientë që thanë “Do paguaja për këtë”: `[...]`  
- Çfarë çmimi orientues pranuan (range): `[...]`

### 2.4 Pikë totale & Vendim

- **Total Validim Score (0–20):** `[...]`

**Rregulli i vendimit:**

- **15–20 = GO** → Kalon në **Faza 3 – Zhvillim MVP**  
- **10–14 = FIX** → Rishikim i segmentit / pitch-it / vlerës së ofruar  
- **0–9 = STOP** → Nuk ka validim të mjaftueshëm nga klientët

### 2.5 Raport Faze 2 – Validim

- Vendim: `GO / FIX / STOP`  
- **Çfarë nuk kaloi?**  
  - `[...]`
- **Çfarë duhet rregulluar (segment, mesazh, çmim, problem, target)?**  
  - `[...]`

---

## FAZA 3 – ZHVILLIM-MVP

**Qëllimi:**  
Të ndërtohet **versioni minimal i produktit (MVP)** që:

- zgjidh problemin bazë,  
- është i përdorshëm nga klienti,  
- mund të testohet realisht në treg.

**Rezultati i pritur:**  
Një produkt minimal, i thjeshtë, i përdorshëm nga 3–5 klientë pilot.

### 3.1 Meta

- Data start MVP: `[...]`  
- Data e planifikuar e përfundimit: `[...]`  
- Stack teknologjik: `[...]` (backend, frontend, mobile, database, etj.)  
- Ekipi: `[...]`

### 3.2 Definimi i MVP

- **3 funksionet kryesore që duhet të ketë MVP-ja:**  
  1. `[...]`  
  2. `[...]`  
  3. `[...]`  

(Pjesa tjetër e funksioneve shënohen si “nice-to-have” për faza të mëvonshme)

### 3.3 Pyetje / Score (0–5)

1. **A e zgjidh MVP-ja problemin minimal (jo perfekt, por realisht i dobishëm)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

2. **Sa stabile është (ka apo jo bug-critical që e bëjnë të papërdorshëm)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

3. **Sa e lehtë është përdorimi (UX / UI) për klientin jo-teknik?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

4. **A mund të adoptohet shpejt nga 3–5 klientët pilot brenda pak ditësh?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

### 3.4 Pikë totale & Vendim

- **Total MVP Score (0–20):** `[...]`

**Rregulli i vendimit:**

- **15–20 = GO** → Kalon në **Faza 4 – Test-Marketing**  
- **10–14 = FIX** → Kërkohen përmirësime (bugfix, UX, funksione kyçe) para marketingut  
- **0–9 = STOP / RISHIKIM** → MVP nuk është i gatshëm për treg

### 3.5 Raport Faze 3 – MVP

- Vendim: `GO / FIX / STOP`  
- **Çfarë nuk kaloi?**  
  - `[...]`
- **Çfarë duhet rregulluar (teknikisht, në UX, në funksionalitet)?**  
  - `[...]`

---

## FAZA 4 – TEST-MARKETING

**Qëllimi:**  
Të testohet nëse mund të gjenerohet **interes real nga tregu** për këtë produkt me **kosto të menaxhueshme për lead / klient**.

**Rezultati i pritur:**  
Të dimë nëse ka **people raising their hands** (leads) dhe sa kushton t’i sjellim këta njerëz.

### 4.1 Meta

- Kanalet e marketingut që u përdorën: `[...]` (Facebook, Instagram, LinkedIn, Google Ads, Email, Cold Outreach, etj.)  
- Buxheti i testit: `[...]`  
- Periudha e testimit: `[...]`  
- Landing page / ofertë: `[...]` (link, përshkrim)

### 4.2 KPI-t kryesore

Plotëso me numra realë.

- Shikime (impressions): `[...]`  
- Klikime (clicks): `[...]`  
- **CTR (%)** = `[...]`  
- Leads (regjistrime / kërkesa demo / signups): `[...]`  
- **Conversion Rate (leads/clicks %)**: `[...]`  
- **Cost per Lead (CPL)**: `[...]`  
- Leads organike (pa reklama): `[...]`

### 4.3 Pyetje / Score (0–5)

1. **CTR është në nivel të pranueshëm për industrinë time?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

2. **Conversion rate nga klikim → lead është i mirë për këtë ofertë?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

3. **CPL (kosto për lead) është brenda targetit tim financiar?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

4. **Ka interes organik (pa reklama) nga kontakti personal, rrjete, referime?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

### 4.4 Pikë totale & Vendim

- **Total Marketing Score (0–20):** `[...]`

**Rregulli i vendimit:**

- **15–20 = GO** → Kalon në **Faza 5 – Shitje & GO/NO-GO Final**  
- **10–14 = FIX** → Rishiko mesazhin, audiencën, kreativin, ofertën  
- **0–9 = STOP** → S’ka treg të qartë me këtë konfigurim marketingu

### 4.5 Raport Faze 4 – Marketing

- Vendim: `GO / FIX / STOP`  
- **Çfarë nuk kaloi?**  
  - `[...]`
- **Çfarë duhet rregulluar (kreativ, audiencë, ofertë, pozicionim)?**  
  - `[...]`

---

## FAZA 5 – SHITJE & GO/NO-GO FINAL

**Qëllimi:**  
Të vendoset nëse produkti:

- bëhet **produkt zyrtar** i kompanisë,  
- mbetet në **fazë testimi / pilot**,  
- apo **ndalet** si produkt.

### 5.1 Meta

- Numri i ofertave të bëra: `[...]`  
- Numri i ofertave të pranuara: `[...]`  
- Numri i kontratave / abonimeve aktive: `[...]`  
- Çmimi mesatar për klient: `[...]`  
- Periudha e test-shitjes: `[...]`  

### 5.2 Pyetje / Score (0–10 dhe 0–5)

1. **Ka pagesa reale për produktin (jo vetëm premtime)?**  
   - `score: [0-10]`  
   - Shënime: `[...]`

2. **CAC (cost of acquisition) është i menaxhueshëm krahasuar me vlerën afatgjatë të klientit (LTV)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

3. **Klientët janë të kënaqur dhe vazhdojnë ta përdorin produktin (retention)?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

4. **Produktit i shikohet potencial për shkallëzim (scalability) në më shumë klientë / tregje?**  
   - `score: [0-5]`  
   - Shënime: `[...]`

### 5.3 Pikë totale & Vendim Final

- **Total GO/NO-GO Score (0–25):** `[...]`

**Rregulli i vendimit:**

- **18–25 = GO** → Produkt zyrtar / investo më tej (zhvillim, marketing, ekip)  
- **12–17 = FIX** → Ka potencial, por duhen rregulluar disa pjesë (model çmimi, target, ofertë)  
- **0–11 = STOP** → Mos investo më tej për momentin

### 5.4 Raport Faze 5 – Shitje & Vendim

- Vendim: `GO / FIX / STOP`  
- **Çfarë nuk kaloi?**  
  - `[...]`
- **Çfarë duhet rregulluar (çmim, target, ofertë, model biznesi, mënyra shitjesh)?**  
  - `[...]`

---

## 6. POST-MORTEM – Analiza pse nuk funksionoi

Ky seksion plotësohet **vetëm nëse**:

- Ideja ka kaluar disa faza (madje edhe GO final),  
- por **në treg nuk funksionoi** ose performoi keq.

**Qëllimi:**  
Të kuptosh **në cilën fazë ka qenë problemi** (logjik, emocion, supozim i gabuar) dhe të mësosh për idetë e ardhshme.

### 6.1 Rezultati real në treg

- Data e lançimit: `[...]`  
- Kohëzgjatja live (muaj): `[...]`  
- Nr. total klientësh: `[...]`  
- ARPU / MRR mesatar: `[...]`  
- Arsye kryesore të dështimit sipas klientëve:  
  - `[...]`

### 6.2 Krahasimi me fazat (ku ishte optimizmi i gabuar?)

**FAZA 1 – Research**  
- Pikët fillestare: `[...]`  
- Në retrospektivë, a ishin të sakta? `Po / Jo`  
- Koment: `[...]`

**FAZA 2 – Validim**  
- Pikët fillestare: `[...]`  
- A morëm feedback të sinqertë apo njerëzit “na kursyen” dhe nuk na thanë të vërtetën?  
  - `[...]`

**FAZA 3 – MVP**  
- A ishte produkti vërtet i thjeshtë dhe i qartë për klientin?  
  - `[...]`  

**FAZA 4 – Marketing**  
- A targetuam audiencën e duhur?  
  - `[...]`  

**FAZA 5 – Shitje**  
- A ishte modeli i çmimit i gabuar?  
  - `[...]`  

### 6.3 Konkluzion personal

- Faza kryesore ku ka qenë problemi sipas meje:  
  - `[Research / Validim / MVP / Marketing / Shitje]`
- Çfarë do bëja ndryshe herën tjetër:  
  - `[...]`

---

## 7. PËR PËRDORIM ME CURSOR / SURVEY SISTEM

Ky dokument është menduar që:

- Të jetë **template .md** për çdo ide të re (kopjohet dhe plotësohet).
- Më vonë të kthehet në **strukturë pyetjesh (survey)** në Cursor.

Idetë kryesore për implementimin teknik:

- Çdo `score: [0-5]` ose `score: [0-10]` → bëhet **input numerik** ose **slider**.  
- Totali i pikëve për fazë → llogaritet automatikisht nga sistemi.  
- Vendimi `GO / FIX / STOP` mund të:  
  - zgjidhet manualisht, ose  
  - sugjerohet automatikisht nga logjika sipas pikëve.

**Raportet e mundshme në sistem:**

- Për një ide të caktuar:  
  - në cilën fazë është bllokuar?  
  - sa herë ka dalë FIX ose STOP?  
- Për të gjitha idetë:  
  - në cilën fazë dështojnë më shpesh idetë? (Research, Validim, MVP, Marketing, Shitje)  
  - cili është “pattern-i” i gabimeve (research i dobët, validim emocional, çmim i gabuar, target i gabuar, etj.)

---

**FUND I TEMPLATE-IT .MD**  
Kopjoje këtë file për çdo ide të re dhe plotësoje hap pas hapi.
