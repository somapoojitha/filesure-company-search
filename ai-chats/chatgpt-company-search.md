# Build company search
> *Last updated: 30/12/2026, 13:50:05*

**You** *(30/12/2026, 11:25:46)*

[Skip to content](https://careers.filesure.in/project#main)

[FileSure**Careers**](https://careers.filesure.in/) ([image](https://careers.filesure.in/public/logo-dark.png))[About FileSure](https://www.filesure.in/about)[filesure.in](https://www.filesure.in/)

**Take-home project**



**Company search**

**Send it bySaturday, 2 January at 11:59 pm India time3 days left**

**What to send**

1. **Live page**
2. **GitHub repository**
3. **AI chats**
4. **Video**

[**Send my project**](https://careers.filesure.in/project/send)

Questions? Reply to the project email and our team will help.

**[1The project](https://careers.filesure.in/project)[2Send your work](https://careers.filesure.in/project/send)**

# Company search

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Saturday, 2 January at 11:59 pm India time**.

## The task: build a company search

People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next

[**Download the company list (CSV)**](https://careers.filesure.in/public/data/companies.csv)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll search for misspelt names, old names and near-twins.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

[**Send my project**](https://careers.filesure.in/project/send)

[FileSure](https://careers.filesure.in/public/logo-dark.png)

Instant access to business intelligence

## Careers

- [Open positions](https://careers.filesure.in/#jobs)
- [Why FileSure](https://careers.filesure.in/#why)
- [Write to us](mailto:careers@filesure.in)

## FileSure

- [filesure.in](https://www.filesure.in/)
- [About](https://www.filesure.in/about)
- [Meet our team](https://www.filesure.in/team)

## Legal

- [Hiring privacy](https://careers.filesure.in/privacy)
- [Terms](https://www.filesure.in/terms-and-conditions)

© 2026 **FileSure India Private Limited.** All rights reserved.CIN: U62013MH2023PTC411571         what to do

---

**ChatGPT** *(30/12/2026, 11:25:49)*

This is a **take-home web development project for FileSure's hiring process.** They want you to build a working company search website using their CSV dataset of 600 companies.

The important thing is that they expect you to use AI, but they also want to see how well you understand, test and improve what AI generates.

## 1. What exactly should you build?

A company search website with:

- Search by company name.
- Search by old company name.
- Search by company registration number (CIN).
- Fuzzy search to handle spelling mistakes.
- Filters for state and company status.
- Company details to distinguish similar companies.
- Helpful messages when no results are found.
- Mobile-friendly and desktop-friendly design.

## 2. How your website could look

<card gap={3}>
  <box background="#eef4fb" radius="md" padding={4} gap={2}>
    <title size="xl" color="#183654">Company Search</title>
    <text color="#475569" size="sm">Find Indian companies by name or CIN.</text>
    <row background="#ffffff" border radius="md" padding={3} align="center">
      <icon name="search" color="#64748b"/>
      <text color="#334155">Relaince</text>
      <spacer/>
      <icon name="x" color="#64748b"/>
    </row>
    <row>
      <box flex={1} background="#ffffff" border radius="md" padding={2}>
        <row><text color="#334155" size="sm">All states</text><spacer/><icon name="chevron-down" color="#64748b"/></row>
      </box>
      <box flex={1} background="#ffffff" border radius="md" padding={2}>
        <row><text color="#334155" size="sm">All statuses</text><spacer/><icon name="chevron-down" color="#64748b"/></row>
      </box>
    </row>
    <caption>Showing 2 results for “Relaince”</caption>
    {#each [{name:"Reliance Horizon Technologies Pvt. Ltd.",state:"Maharashtra",old:"Horizon Digital Technologies Pvt. Ltd."},{name:"Reliance Horizon Solutions Pvt. Ltd.",state:"Telangana",old:"Horizon Business Solutions Pvt. Ltd."}] as c}
      <box background="#ffffff" border radius="md" padding={3} gap={1}>
        <row align="start">
          <text color="#173653" weight="medium">{c.name}</text>
          <spacer/>
          <badge color="success">Active</badge>
        </row>
        <caption>{c.state} · Private Limited</caption>
        <text size="xs" color="#64748b">Former name: {c.old}</text>
      </box>
    {/each}
  </box>
  <caption>Illustrative design using fictional example companies, not records from the supplied CSV.</caption>
</card>

## 3. Which technologies should you use?

I recommend keeping the project simple.

| Technology | Purpose |
|---|---|
| React + Vite | Build the website |
| Tailwind CSS | Design and responsiveness |
| Fuse.js | Search with spelling mistakes |
| Papa Parse | Read CSV data |
| GitHub | Store source code |
| Vercel | Free website hosting |

**You don't need a backend or database** for just 600 companies. You can perform the entire search in the browser.

## 4. System architecture

<box border radius="lg" padding={3}>
  <svg viewBox="0 0 330 280" width="100%">
    {#each [{y:5,t:"User search input",s:"Company name / Old name / CIN"},{y:61,t:"Input processing",s:"Normalize text and spaces"},{y:117,t:"Search engine (Fuse.js)",s:"Find and rank matching companies"},{y:173,t:"Apply filters",s:"State and status"},{y:229,t:"Display results",s:"Company cards / Empty state"}] as n,i}
      <rect x="35" y={n.y} width="260" height="45" rx="7" fill={i===2?"#dbeafe":"#94a3b817"} stroke={i===2?"#3b82f6":"#94a3b8"}/>
      <text x="165" y={n.y+18} fontSize="12" fontWeight="600" fill="currentColor" textAnchor="middle">{n.t}</text>
      <text x="165" y={n.y+33} fontSize="9.5" fill="currentColor" textAnchor="middle">{n.s}</text>
      {#if i<4}<path d={`M165 ${n.y+45} v10 m-4 -4 l4 4 4 -4`} stroke="currentColor" fill="none"/>{/if}
    {/each}
  </svg>
</box>

## 5. Step-by-step project plan

| Time | Task |
|---|---|
| 15 minutes | Download and understand the CSV dataset |
| 20 minutes | Set up the React project |
| 40 minutes | Implement search and ranking |
| 20 minutes | Add filters and error handling |
| 30 minutes | Design the responsive website |
| 25 minutes | Test and fix problems |
| 15 minutes | Push to GitHub and deploy |
| 15 minutes | Export AI chats and record video |

**Total: 3 hours.**

## 6. How they evaluate your project

<card gap={3}>
  {#each [{name:"AI steering",v:35},{name:"System architecture",v:20},{name:"Functionality",v:20},{name:"Presentation",v:15},{name:"Design",v:10}] as p}
    <row align="center">
      <box width="125px"><text size="sm">{p.name}</text></box>
      <box flex={1}>
        <box height={10} radius="full" background="#94a3b822">
          <box height={10} radius="full" background={p.v===35?"#16a34a":"#5291ce"} width={`${p.v/35*100}%`}/>
        </box>
      </box>
      <text weight="medium" tabularNums={true}>{p.v}</text>
    </row>
  {/each}
  <divider/>
  <row><text weight="medium">Total marks</text><spacer/><title>100</title></row>
</card>

Notice that **AI steering carries the highest marks — 35%.**

Don't simply ask AI to build the entire project and submit whatever it generates. Work step by step, inspect results, identify real mistakes and ask AI to fix them.

## 7. Important test cases

Test these before submitting:

- Correct company name.
- Misspelled company name.
- Partial company name.
- Old company name.
- Exact CIN.
- Two companies with similar names.
- State and status filters together.
- Empty search input.
- Very long search input.
- No matching company.
- Mobile screen layout.

## 8. Final submission checklist

{@body const items=["Working public website link","Public GitHub repository with source code","README with setup and architecture details","ai-chats folder containing unedited Markdown exports","AI conversation share links","5-minute screen recording with camera on","All search functionality tested"]}
{@body const [done,setDone]=DIL.useState([])}
<card gap={2}>
  <row><title size="md">Submission progress</title><spacer/><caption>{done.length}/{items.length} completed</caption></row>
  <box height={7} background="#94a3b822" radius="full"><box background="#16a34a" height={7} radius="full" width={`${done.length/items.length*100}%`}/></box>
  {#each items as item,i}
    <checkbox checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))} lineThrough={done.includes(i)}>{item}</checkbox>
  {/each}
</card>

**Deadline:** 2 January 2027, 11:59 PM IST.

## 9. What you should do right now

1. [Download the companies.csv file](https://careers.filesure.in/public/data/companies.csv).
2. Upload that CSV file here.
3. We will understand the dataset and build the project step by step.
4. We will test it, improve the design, deploy it and prepare it for submission.

My recommendation is to focus on **search accuracy, clean architecture and professional UI**, rather than adding unnecessary features like login, dashboards or databases.

We can build this together from scratch in a way that you can confidently explain and modify during the live interview.

---

**You** *(30/12/2026, 11:26:51)*

here i should click send my prokect or not

---

**ChatGPT** *(30/12/2026, 11:26:54)*

**No, not yet.**

First, complete the project and prepare these four things:

1. Live website link.
2. Public GitHub repository link.
3. AI chat links and Markdown files.
4. Project demonstration video.

After completing everything, click **“Send my project”** and submit the required details.

You can click it now to check the submission form, but don't submit an incomplete project.

For now, download the **companies.csv** dataset and upload it here. We'll start building the project.

---

**You** *(30/12/2026, 11:27:25)*

say step by step what to do

---

**ChatGPT** *(30/12/2026, 11:27:29)*

Follow these steps in the same order. Don't worry about submitting now.

### Phase 1: Start the project

1. Open the [FileSure project page](https://careers.filesure.in/project).
2. Click **Download the company list (CSV)**.
3. Save the `companies.csv` file on your laptop.
4. Upload that CSV file here in ChatGPT.
5. We will understand the dataset and its columns.

### Phase 2: Build the website

6. Open VS Code on your laptop.
7. Create a React project.
8. Import the company dataset.
9. Develop the search functionality.
10. Add spelling mistake handling.
11. Add state and status filters.
12. Design a professional website.
13. Test all functionalities on desktop and mobile.

### Phase 3: Publish the website

14. Create a new public repository on GitHub.
15. Upload all project code to GitHub.
16. Deploy the website using Vercel for free.
17. Copy the live website URL.

### Phase 4: Prepare submission

18. Create an `ai-chats` folder in your GitHub repository.
19. Export all AI conversations as Markdown (`.md`) files using a chat-export extension.
20. Generate ChatGPT conversation share links.
21. Record a 5-minute project demonstration with your camera and screen sharing enabled.

### Phase 5: Submit

22. Click **Send my project** on the FileSure website.
23. Provide the live website, GitHub repository, AI chats and video links.
24. Submit before **2 January, 11:59 PM IST**.

---

**For now, do only Step 1–4. Download the CSV file and upload it here.**

I'll guide you through every next step, including the commands, coding, testing and deployment.

---

**You** *(30/12/2026, 11:28:49)*

this is the file i downloaded their

---

**ChatGPT** *(30/12/2026, 11:28:54)*

I'll check whether this file contains the company dataset and identify the columns we need for the search.

---

**ChatGPT** *(30/12/2026, 11:29:04)*

Yes, you uploaded the file. However, it is in Apple Numbers format (`.numbers`), not CSV format.

### Step 1: Convert it to CSV

On your Mac:

1. Open `companies (1).numbers`.
2. Click **File** in the top menu.
3. Select **Export To → CSV**.
4. Click **Next** (or **Save**, depending on your version).
5. Save it as `companies.csv`.

Alternatively, check your Downloads folder for the original `.csv` file.

### Step 2: Upload the CSV here

Once you upload it, we will:

- Understand all 600 company records.
- Identify the dataset columns.
- Decide the search logic.
- Start developing the website in VS Code.

**Don't start coding yet. First, let's understand the dataset properly.**

---

**ChatGPT** *(30/12/2026, 11:30:41)*

I'll inspect the CSV for its columns, missing values and examples that will help us design the search correctly.

---

**ChatGPT** *(30/12/2026, 11:30:54)*

Perfect! You uploaded the correct CSV file. I checked it, and it contains **all 600 company records.**

## Step 1: Dataset analysis

<grid columns={2} gap={2}>
  <grid-item><card gap={1}><caption>Company records</caption><title size="2xl" tabularNums={true}>600</title></card></grid-item>
  <grid-item><card gap={1}><caption>Columns</caption><title size="2xl">7</title></card></grid-item>
  <grid-item><card gap={1}><caption>States / UTs</caption><title size="2xl">10</title></card></grid-item>
  <grid-item><card gap={1}><caption>Companies with old names</caption><title size="2xl">90</title></card></grid-item>
</grid>

| Column | Purpose |
|---|---|
| `company_number` | Unique company number (CIN) |
| `name` | Company name |
| `old_name` | Previous company name |
| `state` | Registered state |
| `incorporated` | Registration date |
| `status` | Company status |
| `paid_up_capital_inr` | Paid-up capital in rupees |

### Important finding

There are **308 records with shared company names**.

For example, *Manthan Logistics Private Limited* appears five times, including two companies registered in Telangana.

Therefore, displaying the company name alone is not enough. We should also display CIN, state, status and incorporation date to distinguish them.

This is a useful design decision you can explain during your interview.

## Step 2: Set up your development environment

Now, on your Mac:

1. Open **VS Code**.
2. Open the terminal using **Terminal → New Terminal**.
3. Run these two commands, one by one:

```bash
node -v
```

```bash
npm -v
```

These commands check whether Node.js and npm are installed on your laptop.

**Send me the output of these two commands or a screenshot.** Then we'll create the React project and start building the website.

---

**You** *(30/12/2026, 11:33:23)*

somapoojitha@Somas-MacBook-Pro ~ % node -v
zsh: command not found: node
somapoojitha@Somas-MacBook-Pro ~ % npm -v
zsh: command not found: npm
somapoojitha@Somas-MacBook-Pro ~ %

---

**ChatGPT** *(30/12/2026, 11:33:26)*

Node.js and npm are not installed on your Mac. Let's install them first.

## Step 3: Install Node.js

1. Open [nodejs.org](https://nodejs.org/en/download).
2. Select the **LTS (Long-Term Support)** version.
3. Download the macOS installer (`.pkg`).
4. Open the downloaded file.
5. Click **Continue → Agree → Install**.
6. Complete the installation.

**npm will be installed automatically along with Node.js.**

## Step 4: Verify installation

Close your VS Code terminal and open a new terminal.

Run:

```bash
node -v
```

Then:

```bash
npm -v
```

If both commands display version numbers, the installation is successful.

**Send me the output after installation.** We'll then create your company search project.

---

**ChatGPT** *(30/12/2026, 11:35:02)*

Yes, you're on the correct page.

1. Keep **macOS** selected.
2. Keep **ARM64** if your Mac has an Apple M-series chip. If it has an Intel processor, select **x64** instead.
3. Click the green **macOS Installer (.pkg)** button at the bottom left.
4. Open the downloaded file.
5. Click **Continue → Agree → Install**.

You don't need to copy the commands shown on that webpage.

After installation, reopen your terminal and run:

```bash
node -v
npm -v
```

Send me the output.

---

**ChatGPT** *(30/12/2026, 11:37:02)*

<badge color="success"><icon name="check-circle" size="sm"/> Installation successful</badge>

- Node.js: v26.15.1
- npm: v11.21.3

### Next step

1. Click **Close**.
2. Open VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

```bash
node -v
npm -v
```

If both version numbers appear, we can proceed to creating the React project.

Send me the terminal output.

---

**You** *(30/12/2026, 11:37:46)*

somapoojitha@Somas-MacBook-Pro ~ % node -v

v26.15.1
somapoojitha@Somas-MacBook-Pro ~ % 
somapoojitha@Somas-MacBook-Pro ~ % node -v
npm -v
v26.15.1
11.21.3
somapoojitha@Somas-MacBook-Pro ~ %

---

**ChatGPT** *(30/12/2026, 11:37:51)*

Perfect! Both Node.js and npm are working.

## Step 5: Create the React project

Run the following commands **one by one** in your VS Code terminal.

**1. Go to your Desktop.**

```bash
cd ~/Desktop
```

**2. Create a React project using Vite.**

```bash
npm create vite@latest company-search -- --template react
```

If it asks `Ok to proceed? (y)`, type `y` and press Enter.

**3. Enter the project folder.**

```bash
cd company-search
```

**4. Install the project dependencies.**

```bash
npm install
```

**5. Start the development server.**

```bash
npm run dev
```

You should see a local website URL similar to:

```text
http://localhost:5173/
```

Open that URL in Chrome.

Once you see the React + Vite default webpage, send me a screenshot. Then we will import the CSV dataset and develop the actual company search functionality.

---

**ChatGPT** *(30/12/2026, 11:38:55)*

Select **ESLint**.

1. Press the **↓ Down Arrow** key once.
2. Press **Enter**.

ESLint helps identify coding errors and maintain code quality.

If it asks another question, send me a screenshot.

---

**You** *(30/12/2026, 11:39:15)*

◆  Add Vite DevTools?
│  ● No
│  ○ Yes
│  ↑/↓ to navigate • Enter: confirm
└

---

**ChatGPT** *(30/12/2026, 11:39:19)*

Select **No** and press **Enter**.

We don't need additional Vite DevTools for this project.

---

**You** *(30/12/2026, 11:39:30)*

ESLint
│
◇  Add Vite DevTools?
│  No
│
◆  Install with npm and start now?
│  ● Yes / ○ No

---

**ChatGPT** *(30/12/2026, 11:39:32)*

Select **Yes** and press **Enter**.

It will automatically install the dependencies and start the React development server.

Wait until you see the `http://localhost:5173/` link, then open it in Chrome. Send me a screenshot of the website.

---

**You** *(30/12/2026, 11:41:10)*

VITE v8.4.6  ready in 431 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

---

**ChatGPT** *(30/12/2026, 11:41:17)*

Great! Your React project is running successfully.

## Step 6: Open your project

1. Open [http://localhost:5173/](http://localhost:5173/) in Chrome.
2. In VS Code, click **File → Open Folder**.
3. Select **Desktop → company-search**.
4. Click **Open**.

## Step 7: Add the dataset

1. Open your Downloads folder in Finder.
2. Copy `companies.csv`.
3. Paste it inside the `public` folder of your React project.

Your project should look like this:

<box border radius="lg" padding={3} gap={1}>
  {#each [{n:"company-search",d:0,f:true},{n:"public",d:1,f:true},{n:"companies.csv",d:2,f:false},{n:"src",d:1,f:true},{n:"App.jsx",d:2,f:false},{n:"App.css",d:2,f:false},{n:"index.css",d:2,f:false},{n:"main.jsx",d:2,f:false},{n:"package.json",d:1,f:false}] as item}
    <row align="center" gap={2}>
      <box width={`${item.d*20}px`}/>
      <icon name={item.f?"folder":item.n.endsWith(".csv")?"file-spreadsheet":"file-code"} color={item.n.endsWith(".csv")?"success":"secondary"}/>
      <text weight={item.n==="companies.csv"?"medium":"normal"}>{item.n}</text>
      {#if item.n==="companies.csv"}<badge color="success">Add here</badge>{/if}
    </row>
  {/each}
</box>

## Step 8: Install search libraries

Open a **new terminal** in VS Code and run:

```bash
npm install fuse.js papaparse
```

- **Fuse.js:** Handles spelling mistakes in searches.
- **Papa Parse:** Converts our CSV dataset into JavaScript objects.

Once completed, send me a screenshot of your VS Code project folder. We will then start implementing the search engine.

---

**ChatGPT** *(30/12/2026, 11:43:36)*

Perfect! Your project folder and CSV dataset are correctly set up.

However, I can see two CSV files inside your `public` folder:

- `companies.csv`
- `companies copy.csv`

## Step 8: Clean up and install libraries

**1. Keep only `companies.csv`.** If `companies copy.csv` is just a duplicate, delete it.

**2. Open the terminal** in VS Code by clicking **Terminal → New Terminal**.

**3. Run this command:**

```bash
npm install fuse.js papaparse
```

**4. Verify the installation:**

```bash
npm list fuse.js papaparse
```

## Step 9: Create the search engine file

1. Expand the `src` folder.
2. Right-click on `src`.
3. Select **New File**.
4. Name it `search.js`.

We will keep the search logic separate from the website design. This makes the code easier to understand, test and maintain, which is also important for your **system architecture marks**.

Once you complete these steps, send me the terminal output. I'll give you the search engine code next.

---

**ChatGPT** *(30/12/2026, 11:45:08)*

Wait! I noticed a problem. Your remaining `companies.csv` file is **empty**.

The `companies copy.csv` file was the one containing the data. We should have checked both files before deleting the duplicate.

### Fix it first

1. Open Finder → Downloads.
2. Find the original `companies.csv` containing all the company records.
3. Copy it.
4. Paste it inside the project's `public` folder.
5. Click **Replace** if prompted.
6. Open `companies.csv` in VS Code.

You should see the column names and all 600 company records, not a blank file.

**Send me a screenshot once the data is visible.** Then we will continue coding.

---

**You** *(30/12/2026, 11:51:34)*

is this ok?

---

**ChatGPT** *(30/12/2026, 11:51:37)*

Yes! Now the data is visible and correctly placed inside the `public` folder.

Just rename the file:

1. Right-click `companies copy.csv`.
2. Select **Rename**.
3. Change it to `companies.csv`.
4. Press Enter.

**Do not delete this file.** It contains your dataset.

### Next step

Open **Terminal → New Terminal** and run:

```bash
npm install fuse.js papaparse
```

Then expand the `src` folder and create a new file called `search.js`.

Send me a screenshot after completing these steps.

---

**You** *(30/12/2026, 11:52:28)*

somapoojitha@Somas-MacBook-Pro company-search % npm install fuse.js papaparse

added 3 packages, and audited 147 packages in 1s

32 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   fsevents@2.3.3 (install: (install scripts present))
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
somapoojitha@Somas-MacBook-Pro company-search %

---

**ChatGPT** *(30/12/2026, 11:53:06)*

Perfect! Both libraries were installed successfully.

- Fuse.js — fuzzy search.
- Papa Parse — CSV processing.
- npm reported 0 vulnerabilities.

The `fsevents` warning is not an installation error. Don't approve additional install scripts unnecessarily.

## Step 10: Implement the search engine

Expand the `src` folder and create a new file named `search.js`.

Paste the following code into it:

```javascript
import Fuse from "fuse.js";

// Normalize company names and common abbreviations
function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited")
    .replace(/\s+/g, " ")
    .trim();
}

// Remove legal suffixes for fuzzy matching
function baseName(text) {
  return normalize(text)
    .replace(/\b(private limited|limited|llp)$/, "")
    .trim();
}

function normalizeNumber(text) {
  return normalize(text).replace(/\s/g, "");
}

export function createCompanySearch(companies) {
  const records = companies.map((company) => ({
    company,
    name: normalize(company.name),
    oldName: normalize(company.old_name),
    searchName: baseName(company.name),
    searchOldName: baseName(company.old_name),
    number: normalizeNumber(company.company_number),
  }));

  const fuse = new Fuse(records, {
    keys: ["searchName", "searchOldName"],
    threshold: 0.3,
    ignoreLocation: true,
    includeMatches: true,
  });

  const numberFuse = new Fuse(records, {
    keys: ["number"],
    threshold: 0.15,
    ignoreLocation: true,
  });

  return function search(query, state = "", status = "") {
    const q = normalize(query);
    const numberQuery = normalizeNumber(query);

    if (query.trim().length > 120) return [];

    const matchesFilters = (company) =>
      (!state || company.state === state) &&
      (!status || company.status === status);

    if (!q) {
      return companies
        .filter(matchesFilters)
        .map((company) => ({ company, matchType: "All companies" }));
    }

    const results = [];
    const seen = new Set();

    function add(record, matchType) {
      const company = record.company;

      if (
        !seen.has(company.company_number) &&
        matchesFilters(company)
      ) {
        seen.add(company.company_number);
        results.push({ company, matchType });
      }
    }

    // Exact company number
    const exactNumber = records.find(
      (record) => record.number === numberQuery
    );

    if (exactNumber) {
      add(exactNumber, "Company number");
      return results;
    }

    // Company number or partial number search
    if (/\d{3,}/.test(numberQuery)) {
      records
        .filter((record) => record.number.includes(numberQuery))
        .forEach((record) => add(record, "Company number"));

      if (results.length === 0 && numberQuery.length >= 8) {
        numberFuse.search(numberQuery).forEach(({ item }) =>
          add(item, "Similar company number")
        );
      }

      return results;
    }

    // Exact name before partial and fuzzy matches
    records
      .filter((record) => record.name === q)
      .forEach((record) => add(record, "Company name"));

    records
      .filter((record) => record.oldName === q)
      .forEach((record) => add(record, "Former name"));

    records
      .filter((record) => record.name.includes(q))
      .forEach((record) => add(record, "Company name"));

    records
      .filter((record) => record.oldName.includes(q))
      .forEach((record) => add(record, "Former name"));

    // Handle spelling mistakes
    const fuzzyQuery = baseName(query);

    if (fuzzyQuery.length >= 3) {
      fuse.search(fuzzyQuery).forEach(({ item, matches }) => {
        const formerNameMatch = matches?.every(
          (match) => match.key === "searchOldName"
        );

        add(
          item,
          formerNameMatch ? "Similar former name" : "Similar name"
        );
      });
    }

    return results;
  };
}
```

Save the file using **Command + S**.

## How this code works

| Functionality | Example |
|---|---|
| Text normalization | `Manthan` and `MANTHAN` |
| Abbreviation handling | `Pvt Ltd` and `Private Limited` |
| Exact name search | `Manthan Logistics` |
| Fuzzy search | `Manthn Logstics` |
| Old name search | `Everline Foods Pvt Ltd` |
| CIN search | `U16488TG1997PTC100685` |
| Filters | Telangana + Active |
| Duplicate prevention | Uses unique company numbers |

**Our architecture decision:** We prioritize exact matches before partial and fuzzy matches so that more relevant results appear first.

This is our initial search implementation. We still need to test its ranking and accuracy against the actual dataset.

Once you have saved `search.js`, tell me **Done**. Next, we will connect the CSV data to the search engine and build the website interface.

---

**You** *(30/12/2026, 11:55:00)*

## **Step 10: Implement the search engine**

Expand the `src` folder and create a new file named `search.js`.  how

---

**ChatGPT** *(30/12/2026, 11:55:03)*

Follow these steps in VS Code:

1. Look at the **Explorer panel on the left side**.
2. Click the small arrow beside the `src` folder to expand it.
3. Right-click on the `src` folder.
4. Click **New File**.
5. Type `search.js` and press Enter.
6. Paste the code I gave above.
7. Press **Command + S** to save.

Your folder should look like this:

<box border radius="lg" padding={3} gap={2}>
  <row><icon name="folder-open"/> company-search</row>
  <row><box width={16}/><icon name="folder"/> public</row>
  <row><box width={16}/><icon name="folder-open"/> src</row>
  {#each ["App.jsx","App.css","index.css","main.jsx","search.js"] as f}
    <row background={f==="search.js"?"#16a34a15":"transparent"} radius="sm" padding={1}>
      <box width={36}/><icon name="file-code" color={f==="search.js"?"success":"secondary"}/><text>{f}</text>
      {#if f==="search.js"}<badge color="success">New file</badge>{/if}
    </row>
  {/each}
  <row><box width={16}/><icon name="file-code"/> package.json</row>
</box>

Make sure `search.js` is created **inside `src`**, not inside `public`.

---

**You** *(30/12/2026, 11:56:42)*

xyes next

---

**ChatGPT** *(30/12/2026, 11:57:04)*

Great! Now we need to connect the CSV dataset to our search engine.

## Step 11: Create `data.js`

Right-click the `src` folder → **New File** → type `data.js`.

Paste this code:

```javascript
import Papa from "papaparse";

export function parseCompanies(csv) {
  const requiredFields = [
    "company_number",
    "name",
    "old_name",
    "state",
    "incorporated",
    "status",
    "paid_up_capital_inr",
  ];

  const result = Papa.parse(csv, {
    header: true,
    skipEmptyLines: "greedy",
    transform: (value) => value.trim(),
  });

  if (
    result.errors.length ||
    !requiredFields.every((field) =>
      result.meta.fields?.includes(field)
    )
  ) {
    throw new Error("Invalid company dataset.");
  }

  if (!result.data.length) {
    throw new Error("No company records found.");
  }

  return result.data;
}

export async function loadCompanies() {
  const response = await fetch(
    `${import.meta.env.BASE_URL}companies.csv`
  );

  if (!response.ok) {
    throw new Error("Unable to load company data.");
  }

  return parseCompanies(await response.text());
}
```

Press **Command + S** to save.

### What does this file do?

- Reads the CSV file.
- Converts company records into JavaScript objects.
- Checks for missing columns and invalid data.
- Handles errors if the dataset cannot be loaded.

## Our project structure so far

<box border radius="lg" padding={3} gap={1}>
  <row><icon name="folder-open"/> company-search</row>
  <row><box width={16}/><icon name="folder-open"/> public</row>
  <row><box width={36}/><icon name="file-spreadsheet"/> companies.csv</row>
  <row><box width={16}/><icon name="folder-open"/> src</row>
  {#each ["App.jsx","App.css","index.css","main.jsx","search.js","data.js"] as f}
    <row padding={1} radius="sm" background={f==="data.js"?"#16a34a15":"transparent"}>
      <box width={36}/><icon name="file-code"/><text>{f}</text>
      {#if f==="data.js"}<badge color="success">New</badge>{:else if f==="search.js"}<icon name="check-circle" color="success"/>{/if}
    </row>
  {/each}
</box>

We are separating the dataset processing, search logic and user interface to keep the project clean and maintainable.

Once saved, say **Done**. Next, we will build the actual website with the search bar, filters and company result cards.

---

**You** *(30/12/2026, 11:58:00)*

is this ok

---

**ChatGPT** *(30/12/2026, 11:58:17)*

Yes! Everything is correct. I can see `data.js`, `search.js` and `companies.csv` in the correct folders.

Now let's build the actual website.

## Step 12: Update `App.jsx`

1. Click `App.jsx` inside the `src` folder.
2. Press **Command + A** to select the existing code.
3. Replace it with the following code.
4. Press **Command + S** to save.

```jsx
import { useEffect, useMemo, useState } from "react";
import { loadCompanies } from "./data";
import { createCompanySearch } from "./search";
import "./App.css";

const PAGE_SIZE = 12;

function App() {
  const [companies, setCompanies] = useState([]);
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;

    loadCompanies()
      .then((data) => {
        if (!cancelled) setCompanies(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const search = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  const results = useMemo(
    () => search(query, state, status),
    [search, query, state, status]
  );

  const states = [...new Set(companies.map((c) => c.state))].sort();
  const statuses = [...new Set(companies.map((c) => c.status))].sort();

  function updateQuery(value) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  function resetFilters() {
    setQuery("");
    setState("");
    setStatus("");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="brand">Company Directory</div>
        <span className="dataset-label">India · Demo dataset</span>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Find the right company.</h1>
          <p>
            Search by company name, former name or company number.
          </p>

          <div className="search-box">
            <label htmlFor="company-search">Search companies</label>
            <div className="search-row">
              <input
                id="company-search"
                type="search"
                placeholder="Enter company name or CIN"
                value={query}
                onChange={(e) => updateQuery(e.target.value)}
              />
              {query && (
                <button onClick={() => updateQuery("")}>
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="examples">
            <span>Try:</span>
            <button onClick={() => updateQuery("Manthan Logistics")}>
              Manthan Logistics
            </button>
            <button onClick={() => updateQuery("Everline Foods")}>
              Everline Foods
            </button>
          </div>

          <div className="filters">
            <label>
              State
              <select
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="">All states</option>
                {states.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <label>
              Status
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
              >
                <option value="">All statuses</option>
                {statuses.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>

            <button className="reset-button" onClick={resetFilters}>
              Reset all
            </button>
          </div>
        </section>

        {loading ? (
          <div className="empty-state">Loading companies...</div>
        ) : error ? (
          <div className="empty-state" role="alert">
            <h2>Unable to load companies</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try again
            </button>
          </div>
        ) : query.trim().length > 120 ? (
          <div className="empty-state">
            <h2>Your search is too long</h2>
            <p>Try a shorter company name or registration number.</p>
          </div>
        ) : (
          <>
            <div className="results-header" aria-live="polite">
              <h2>{query.trim() ? "Search results" : "Browse companies"}</h2>
              <span>
                {results.length} of {companies.length} companies
              </span>
            </div>

            {results.length === 0 ? (
              <div className="empty-state">
                <h2>No companies found</h2>
                <p>
                  Check your spelling, try a shorter name or remove filters.
                </p>
                <button onClick={resetFilters}>Reset search</button>
              </div>
            ) : (
              <div className="results-grid">
                {results.slice(0, visibleCount).map(({ company, matchType }) => (
                  <article
                    className="company-card"
                    key={company.company_number}
                  >
                    <div className="card-top">
                      <span
                        className={`status ${company.status
                          .toLowerCase()
                          .replaceAll(" ", "-")}`}
                      >
                        {company.status}
                      </span>

                      {matchType !== "All companies" && (
                        <span className="match-type">{matchType}</span>
                      )}
                    </div>

                    <h3>{company.name}</h3>

                    <p className="cin">{company.company_number}</p>

                    {company.old_name && (
                      <p className="old-name">
                        Formerly: {company.old_name}
                      </p>
                    )}

                    <dl className="company-details">
                      <div>
                        <dt>State</dt>
                        <dd>{company.state}</dd>
                      </div>
                      <div>
                        <dt>Incorporated</dt>
                        <dd>{company.incorporated}</dd>
                      </div>
                      <div>
                        <dt>Paid-up capital</dt>
                        <dd>
                          ₹{Number(company.paid_up_capital_inr).toLocaleString("en-IN")}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            )}

            {results.length > visibleCount && (
              <div className="load-more">
                <button
                  onClick={() =>
                    setVisibleCount((count) => count + PAGE_SIZE)
                  }
                >
                  Show more companies
                </button>
              </div>
            )}
          </>
        )}

        <footer>
          Company search prototype · Fictional company records
        </footer>
      </main>
    </div>
  );
}

export default App;
```

## What we have implemented

- Live search bar.
- State and status filters.
- Company result cards with identifying details.
- Loading and error messages.
- No-match messages.
- Very long input handling.
- Show more results button.

**Next:** Run the following command in your terminal if the server is not already running:

```bash
npm run dev
```

Open [http://localhost:5173/](http://localhost:5173/) and send me a screenshot.

Don't worry if the website doesn't look attractive yet. We haven't added our custom CSS styling. We will do that next and then test the search functionality.

---

**You** *(30/12/2026, 12:00:12)*

rn install-scripts   fsevents@2.3.3 (install: (install scripts present))
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
somapoojitha@Somas-MacBook-Pro company-search % npm run dev

> company-search@0.0.0 dev
> vite

12:00:04 PM [vite] (client) Re-optimizing dependencies because lockfile has changed

  VITE v8.4.6  ready in 545 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help

---

**ChatGPT** *(30/12/2026, 12:00:22)*

Perfect! Your website server is running successfully. Now let's make the website look professional.

## Step 13: Update `index.css`

Open `src/index.css`, delete the existing code and paste:

```css
* {
  box-sizing: border-box;
}

:root {
  font-family: Inter, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
  color: #172b2b;
  background: #f4f7f6;
  font-synthesis: none;
}

body {
  margin: 0;
  min-width: 0;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

button:focus-visible,
input:focus-visible,
select:focus-visible {
  outline: 3px solid #83c5b5;
  outline-offset: 3px;
}

#root {
  min-height: 100vh;
}
```

Save the file.

## Step 14: Update `App.css`

Now open `src/App.css`, delete the existing code and paste:

```css
.header {
  background: white;
  border-bottom: 1px solid #dce5e2;
  padding: 20px max(5%, calc((100% - 1160px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.brand {
  font-size: 20px;
  font-weight: 750;
  color: #145c51;
  letter-spacing: -0.6px;
}

.dataset-label {
  color: #657470;
  font-size: 13px;
}

.container {
  max-width: 1160px;
  margin: auto;
  padding: 36px 20px;
}

.hero {
  background: white;
  border: 1px solid #dce5e2;
  border-top: 4px solid #145c51;
  border-radius: 14px;
  padding: 32px;
  box-shadow: 0 4px 20px #183f3510;
}

h1 {
  font-size: clamp(29px, 4vw, 40px);
  letter-spacing: -1.5px;
  margin: 0 0 10px;
  font-weight: 750;
  color: #153b35;
}

.hero > p {
  color: #5b6b65;
  margin-bottom: 26px;
  line-height: 1.6;
}

.search-box label,
.filters label {
  font-size: 14px;
  font-weight: 650;
}

.search-row {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

input,
select {
  border: 1px solid #c9d5d1;
  background: white;
  border-radius: 8px;
  padding: 13px 14px;
  color: #172b2b;
}

.search-row input {
  width: 100%;
  min-width: 0;
  flex: 1;
  font-size: 16px;
}

input:focus,
select:focus {
  border-color: #14836c;
}

button {
  border: 1px solid transparent;
  background: #145c51;
  color: white;
  border-radius: 8px;
  padding: 11px 18px;
  font-weight: 600;
  transition: background 0.2s;
}

button:hover {
  background: #10473f;
}

.examples {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  font-size: 13px;
  color: #60716b;
}

.examples button {
  background: #edf5f1;
  color: #145c51;
  padding: 6px 12px;
  font-size: 13px;
}

.examples button:hover {
  background: #dcece4;
}

.filters {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 26px;
}

.filters label {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.filters select {
  width: 100%;
}

.reset-button {
  background: white;
  border: 1px solid #c9d5d1;
  color: #43564e;
}

.reset-button:hover {
  background: #edf5f1;
}

.results-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin: 32px 0 18px;
}

.results-header h2 {
  margin: 0;
  font-size: 22px;
  letter-spacing: -0.5px;
}

.results-header span {
  color: #60716b;
  font-size: 14px;
}

.results-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.company-card {
  background: white;
  border: 1px solid #dce5e2;
  border-radius: 12px;
  padding: 22px;
  min-width: 0;
  transition: box-shadow 0.2s, border-color 0.2s;
}

.company-card:hover {
  border-color: #90b8ab;
  box-shadow: 0 6px 18px #183f3510;
}

.card-top {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.status {
  font-size: 11px;
  font-weight: 650;
  padding: 5px 10px;
  border-radius: 20px;
  background: #edf0f2;
  color: #43515c;
}

.status.active {
  background: #dcf5e5;
  color: #17683b;
}

.status.strike-off {
  background: #fce7e7;
  color: #a62b2b;
}

.status.under-liquidation {
  background: #fff0d4;
  color: #895500;
}

.status.amalgamated {
  background: #e4ebfa;
  color: #355498;
}

.match-type {
  font-size: 11px;
  color: #52685e;
}

.company-card h3 {
  font-size: 17px;
  line-height: 1.5;
  margin: 16px 0 8px;
  color: #193e35;
  overflow-wrap: anywhere;
}

.cin {
  font-size: 12px;
  font-family: monospace;
  color: #60716b;
  overflow-wrap: anywhere;
}

.old-name {
  font-size: 13px;
  color: #5b6b65;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.company-details {
  display: grid;
  gap: 12px;
  border-top: 1px solid #e9efeb;
  padding-top: 16px;
  margin-bottom: 0;
}

.company-details dt {
  color: #657470;
  font-size: 12px;
  margin-bottom: 4px;
}

.company-details dd {
  margin: 0;
  font-weight: 600;
  font-size: 14px;
}

.empty-state {
  background: white;
  border: 1px solid #dce5e2;
  border-radius: 12px;
  padding: 40px 20px;
  margin-top: 25px;
  text-align: center;
}

.empty-state p {
  color: #60716b;
  line-height: 1.6;
}

.load-more {
  text-align: center;
  margin: 28px 0;
}

footer {
  text-align: center;
  color: #657470;
  font-size: 12px;
  padding-top: 32px;
}

@media (max-width: 900px) {
  .results-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .header {
    padding: 16px;
    flex-wrap: wrap;
  }

  .container {
    padding: 20px 14px;
  }

  .hero {
    padding: 20px;
  }

  .filters {
    flex-direction: column;
    align-items: stretch;
  }

  .results-grid {
    grid-template-columns: 1fr;
  }

  .company-card {
    padding: 18px;
  }

  .search-row button {
    padding: 10px;
  }
}
```

Press **Command + S**.

## Step 15: View your website

Open [http://localhost:5173/](http://localhost:5173/) in Chrome.

The website should now have:

- Professional green and white styling.
- Responsive company cards.
- Search bar and filters.
- Colour-coded company statuses.
- Mobile-friendly layout.

**Send me a screenshot of the entire website.** We will review the design and test the functionality before deploying it to GitHub and Vercel.

---

**ChatGPT** *(30/12/2026, 12:02:55)*

Yes, everything looks correct in VS Code. Your server is already running.

### Now open the website

1. Hold **Command (⌘)** and click the blue `http://localhost:5173/` link in your terminal.

   Or open Chrome and enter:

   [http://localhost:5173/](http://localhost:5173/)

2. If the page was already open, refresh it using **Command + R**.
3. Send me a screenshot of the website in Chrome, not VS Code.

We will check the appearance and test the search functionality next.

---

**ChatGPT** *(30/12/2026, 12:05:11)*

Excellent! Your website is now displaying all 600 company records correctly. The design looks clean and professional.

However, **don't deploy it yet.** We need to test the search accuracy first.

## Step 16: Test the website

Enter each of these values into your search bar.

| Test | Search input | Expected result |
|---|---|---|
| Correct name | `Manthan Logistics` | Companies with matching names |
| Spelling mistake | `Manthn Logstics` | Manthan Logistics companies |
| Former name | `Everline Foods Pvt Ltd` | Quillon Agro India Private Limited among matches |
| Exact CIN | `U16488TG1997PTC100685` | One matching company |
| Abbreviations | `Manthan Logistics Pvt Ltd` | Matching Private Limited companies |
| Invalid name | `zzzzzzzzxx` | No companies found |
| Special characters | `@#$%!` | No companies found |
| Empty search | Clear everything | Browse all 600 companies |

### Also test filters

Search for `Manthan Logistics` and select:

- State: **Telangana**
- Status: **Active**

There should be two exact-name Manthan Logistics Private Limited companies with these filters. Other relevant near-matches may also appear.

## One issue I noticed

Our current search logic may treat input containing only special characters as an empty search and display all companies. Let's verify that and fix it if confirmed.

The browser tab also still has the default Vite icon and title, which we will replace before submission.

**First, search for `Manthn Logstics` and send me a screenshot of the results.** This is one of the most important features FileSure will evaluate.

---

**You** *(30/12/2026, 12:05:59)*

n

## **One issue I noticed**

Our current search logic may treat input containing only special characters as an empty search and display all companies. Let's verify that and fix it if confirmed.



The browser tab also still has the default Vite icon and title, which we will replace before submission.   not understand



**First, search for&#x20;**`Manthn Logstics`**&#x20;and send me a screenshot of the results.** This is one of the most important features FileSure will evaluate.

---

**ChatGPT** *(30/12/2026, 12:06:02)*

Don't worry about the issues right now. I'll explain them later.

For now, do this:

1. Open your company search website.
2. Click the search bar.
3. Type exactly:

   `Manthn Logstics`

4. Check whether **Manthan Logistics Private Limited** appears in the results.
5. Send me a screenshot.

We are intentionally typing the wrong spelling to check whether our search engine can still find the correct company. This is called **fuzzy search**.

---

**ChatGPT** *(30/12/2026, 12:06:52)*

<badge color="success"><icon name="check-circle" size="sm"/> Fuzzy search passed</badge>

You searched for `Manthn Logstics` with spelling mistakes, and your website displayed **7 matching companies**, including Manthan Logistics Private Limited.

That's exactly what we wanted.

## Next test: Former company name

1. Click **Clear**.
2. Search for:

   `Everline Foods Pvt Ltd`

3. Check whether **Quillon Agro India Private Limited** appears in the results.

We are testing whether the website can find a company using its previous name instead of its current registered name.

Send me a screenshot of the results.

---

**ChatGPT** *(30/12/2026, 12:07:59)*

<badge color="success">Former name search passed</badge>

The correct company, **Quillon Agro India Private Limited**, appears first.

However, I noticed an improvement we should make: the website returned 14 results, even though it found an exact former-name match. Some of the other companies are not very relevant.

## Step 17: Improve search accuracy

1. Open `src/search.js` in VS Code.
2. Press **Command + F**.
3. Find this line:

```javascript
if (fuzzyQuery.length >= 3) {
```

4. Replace it with:

```javascript
if (fuzzyQuery.length >= 3 && results.length === 0) {
```

5. Save using **Command + S**.

### Why are we changing this?

- **Before:** The search displays both exact and approximate results, even when an exact match exists.
- **After:** Fuzzy search is used only when no direct matches are found.

This should reduce unnecessary results without removing spelling mistake support.

**This is a real example of identifying and improving AI-generated code**, which is particularly useful for your FileSure interview.

Now search for `Everline Foods Pvt Ltd` again and check the updated results.

---

**You** *(30/12/2026, 12:10:49)*

give search total code unfortuanly i removed

---

**ChatGPT** *(30/12/2026, 12:10:55)*

No problem. Open `src/search.js`, press **Command + A**, and paste this complete updated code.

```javascript
import Fuse from "fuse.js";

function normalize(text = "") {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited")
    .replace(/\s+/g, " ")
    .trim();
}

function baseName(text) {
  return normalize(text)
    .replace(/\b(private limited|limited|llp)$/, "")
    .trim();
}

function normalizeNumber(text) {
  return normalize(text).replace(/\s/g, "");
}

export function createCompanySearch(companies) {
  const records = companies.map((company) => ({
    company,
    name: normalize(company.name),
    oldName: normalize(company.old_name),
    searchName: baseName(company.name),
    searchOldName: baseName(company.old_name),
    number: normalizeNumber(company.company_number),
  }));

  const fuse = new Fuse(records, {
    keys: ["searchName", "searchOldName"],
    threshold: 0.3,
    ignoreLocation: true,
    includeMatches: true,
  });

  const numberFuse = new Fuse(records, {
    keys: ["number"],
    threshold: 0.15,
    ignoreLocation: true,
  });

  return function search(query, state = "", status = "") {
    const q = normalize(query);
    const numberQuery = normalizeNumber(query);

    // Handle very long input
    if (query.trim().length > 120) return [];

    // Handle input containing only special characters
    if (query.trim() && !q) return [];

    // Apply state and status filters
    const matchesFilters = (company) =>
      (!state || company.state === state) &&
      (!status || company.status === status);

    // Display companies when search is empty
    if (!q) {
      return companies
        .filter(matchesFilters)
        .map((company) => ({
          company,
          matchType: "All companies",
        }));
    }

    const results = [];
    const seen = new Set();

    // Prevent duplicate results
    function add(record, matchType) {
      const company = record.company;

      if (
        !seen.has(company.company_number) &&
        matchesFilters(company)
      ) {
        seen.add(company.company_number);
        results.push({ company, matchType });
      }
    }

    // Exact company number search
    const exactNumber = records.find(
      (record) => record.number === numberQuery
    );

    if (exactNumber) {
      add(exactNumber, "Company number");
      return results;
    }

    // Partial or misspelled company number search
    if (/\d{3,}/.test(numberQuery)) {
      const numberMatches = records.filter(
        (record) => record.number.includes(numberQuery)
      );

      numberMatches.forEach((record) =>
        add(record, "Company number")
      );

      if (
        numberMatches.length === 0 &&
        numberQuery.length >= 8
      ) {
        numberFuse.search(numberQuery).forEach(({ item }) =>
          add(item, "Similar company number")
        );
      }

      return results;
    }

    // Exact company name search
    records
      .filter((record) => record.name === q)
      .forEach((record) => add(record, "Company name"));

    // Exact former name search
    records
      .filter((record) => record.oldName === q)
      .forEach((record) => add(record, "Former name"));

    // Partial company name search
    records
      .filter((record) => record.name.includes(q))
      .forEach((record) => add(record, "Company name"));

    // Partial former name search
    records
      .filter((record) => record.oldName.includes(q))
      .forEach((record) => add(record, "Former name"));

    // Fuzzy search only when no direct matches are found
    const fuzzyQuery = baseName(query);

    if (fuzzyQuery.length >= 3 && results.length === 0) {
      fuse.search(fuzzyQuery).forEach(({ item, matches }) => {
        const formerNameMatch = matches?.every(
          (match) => match.key === "searchOldName"
        );

        add(
          item,
          formerNameMatch
            ? "Similar former name"
            : "Similar name"
        );
      });
    }

    return results;
  };
}
```

### Improvements included

- Reduced unnecessary fuzzy search results.
- Special characters no longer return all companies.
- Improved company number search with filters.
- All previous search features retained.

### Now do this

1. Save using **Command + S**.
2. Open your website.
3. Search for `Everline Foods Pvt Ltd`.

It should now display the relevant company without the unnecessary approximate matches. We still need to verify the updated behavior on your laptop.

---

**ChatGPT** *(30/12/2026, 12:12:47)*

<badge color="success"><icon name="check-circle" size="sm"/> Search improvement successful</badge>

Previously, searching `Everline Foods Pvt Ltd` returned 14 results. Now it returns only the correct company.

## Step 18: Test the remaining functions

Check these three searches:

| Search input | Expected result |
|---|---|
| `Manthn Logstics` | Manthan Logistics companies |
| `U16488TG1997PTC100685` | Exactly one company |
| `@#$%!` | No companies found |

Also search `Manthan Logistics` and select **Telangana → Active** using the filters.

This confirms that our recent changes have not broken the existing functionality.

## Project progress

- <icon name="check-circle" color="success" size="sm" inline/> Dataset integration
- <icon name="check-circle" color="success" size="sm" inline/> Website design
- <icon name="check-circle" color="success" size="sm" inline/> Fuzzy search
- <icon name="check-circle" color="success" size="sm" inline/> Former name search
- <icon name="check-circle" color="success" size="sm" inline/> Search relevance improvement
- <icon name="circle" color="secondary" size="sm" inline/> Remaining functionality tests
- <icon name="circle" color="secondary" size="sm" inline/> Mobile testing
- <icon name="circle" color="secondary" size="sm" inline/> GitHub and Vercel deployment
- <icon name="circle" color="secondary" size="sm" inline/> AI chat export and video

Once you've checked the remaining searches and filters, tell me whether all of them work.

---

**You** *(30/12/2026, 12:13:12)*

next

---

**ChatGPT** *(30/12/2026, 12:13:22)*

## Step 19: Add automated testing

Instead of checking every search manually, let's create automated tests. This will also strengthen your project's system architecture and functionality.

### 1. Create a new file

Right-click the main `company-search` folder (not `src`) → **New File** → name it:

`search.test.js`

### 2. Paste this code

```javascript
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseCompanies } from "./src/data.js";
import { createCompanySearch } from "./src/search.js";

const csv = readFileSync(
  new URL("./public/companies.csv", import.meta.url),
  "utf8"
);

const companies = parseCompanies(csv);
const search = createCompanySearch(companies);

test("Loads all 600 companies", () => {
  assert.equal(companies.length, 600);
});

test("Searches by correct company name", () => {
  const results = search("Manthan Logistics");
  assert.ok(results.length > 0);
});

test("Handles spelling mistakes", () => {
  const results = search("Manthn Logstics");
  assert.ok(
    results.some(({ company }) =>
      company.name.includes("Manthan Logistics")
    )
  );
});

test("Searches by former company name", () => {
  const results = search("Everline Foods Pvt Ltd");

  assert.equal(results.length, 1);
  assert.equal(
    results[0].company.name,
    "Quillon Agro India Private Limited"
  );
});

test("Searches by exact company number", () => {
  const results = search("U16488TG1997PTC100685");

  assert.equal(results.length, 1);
  assert.equal(
    results[0].company.company_number,
    "U16488TG1997PTC100685"
  );
});

test("Applies state and status filters", () => {
  const results = search("Manthan Logistics", "Telangana", "Active");

  assert.ok(results.length > 0);
  assert.ok(
    results.every(({ company }) =>
      company.state === "Telangana" &&
      company.status === "Active"
    )
  );
});

test("Handles empty input", () => {
  assert.equal(search("").length, 600);
});

test("Handles invalid input", () => {
  assert.equal(search("zzzzzzzzxx").length, 0);
});

test("Handles special characters", () => {
  assert.equal(search("@#$%!").length, 0);
});

test("Handles very long input", () => {
  assert.equal(search("a".repeat(200)).length, 0);
});
```

Save using **Command + S**.

### 3. Run the tests

Open a new terminal in VS Code and run:

```bash
node --test search.test.js
```

We want the output to show:

```text
tests 10
pass 10
fail 0
```

**Send me the actual terminal output.** If any test fails, we will fix it before publishing the website.

---

**You** *(30/12/2026, 12:14:27)*

Right-click the main `company-search` folder (not `src`) → **New File** → name it:

`search.test.js` not understand

---

**ChatGPT** *(30/12/2026, 12:14:30)*

In VS Code, look at the left-side Explorer panel.

1. Right-click on **COMPANY-SEARCH**, the main folder name.
2. Select **New File**.
3. Type `search.test.js`.
4. Press Enter.
5. Paste the testing code from my previous message and save.

Your project should look like this:

<box border radius="lg" padding={3} gap={2}>
  <row background="#145c5115" radius="sm" padding={1}><icon name="folder-open"/> **COMPANY-SEARCH** <badge color="success">Right-click here</badge></row>
  <row><box width={16}/><icon name="folder"/> node_modules</row>
  <row><box width={16}/><icon name="folder"/> public</row>
  <row><box width={16}/><icon name="folder"/> src</row>
  <row><box width={16}/><icon name="file-code"/> index.html</row>
  <row><box width={16}/><icon name="file-code"/> package.json</row>
  <row><box width={16}/><icon name="file-code"/> README.md</row>
  <row radius="sm" background="#16a34a15" padding={1}><box width={16}/><icon name="file-code" color="success"/> **search.test.js** <badge color="success">New file</badge></row>
  <row><box width={16}/><icon name="file-code"/> vite.config.js</row>
</box>

The new file should be at the **same level as `package.json`**, not inside `src` or `public`.

---

**You** *(30/12/2026, 12:16:07)*

first oe second

---

**ChatGPT** *(30/12/2026, 12:16:11)*

Click the **first icon** — the paper with a **+** sign. <icon name="file-plus" inline/>

That creates a **New File**.

Type `search.test.js` and press Enter.

The second icon is for creating a new folder.

---

**You** *(30/12/2026, 12:18:07)*

Suddenly was got open. What I should do now? I think it was gone. Please

---

**ChatGPT** *(30/12/2026, 12:18:12)*

Don't worry! Your project is most likely safe. You accidentally opened the `node_modules` folder instead of the main project folder.

### Open your project again

1. Click **File** in the Mac menu bar.
2. Click **Open Folder**.
3. Select **Desktop**.
4. Select **company-search**.
5. Click **Open**.

**Important:** Select `company-search` itself, not the `node_modules` folder inside it.

You should see all your previous files again, including `src`, `public`, `App.jsx` and `search.js`.

Send me a screenshot after opening the folder. **Don't recreate or delete anything.**

---

**You** *(30/12/2026, 12:19:25)*

is this correct

---

**ChatGPT** *(30/12/2026, 12:19:30)*

Yes, your project is safe! All your files are still there.

However, `search.test.js` is currently inside the `src` folder. We need to move it outside.

### Easy fix

Run this command in your terminal:

```bash
mv src/search.test.js .
```

Now:

1. Click `search.test.js` in the Explorer panel.
2. Paste the automated testing code I gave you earlier.
3. Save using **Command + S**.
4. Run:

```bash
node --test search.test.js
```

Send me the output.

---

**ChatGPT** *(30/12/2026, 12:21:27)*

Correct! The file has been moved successfully.

The red crossed-out tab at the top is the old file location.

1. Close that red crossed-out tab using the **×**.
2. Click the new `search.test.js` file near the bottom of the left panel, just below `README.md`.
3. Paste the testing code.
4. Save using **Command + S**.
5. Run:

```bash
node --test search.test.js
```

Send me the terminal output.

---

**You** *(30/12/2026, 12:22:41)*

`search.test.js`. it was gon you said click   x rifht

---

**ChatGPT** *(30/12/2026, 12:22:44)*

Don't worry! Clicking **×** only closes the editor tab. It does not delete the file.

Look at your left-side Explorer panel:

- Find `README.md`.
- Just below it, you should see `search.test.js`.
- Click it once to reopen it.

If you cannot find it, run this command in the terminal:

```bash
ls -l search.test.js
```

Send me the output. We don't need to recreate anything unless the file is actually missing.

---

**You** *(30/12/2026, 12:25:11)*

ok is their

---

**You** *(30/12/2026, 12:25:15)*

give code

---

**ChatGPT** *(30/12/2026, 12:25:15)*

Good

---

**ChatGPT** *(30/12/2026, 12:25:16)*

Paste this complete code into `search.test.js`:

```javascript
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseCompanies } from "./src/data.js";
import { createCompanySearch } from "./src/search.js";

const csv = readFileSync(
  new URL("./public/companies.csv", import.meta.url),
  "utf8"
);

const companies = parseCompanies(csv);
const search = createCompanySearch(companies);

test("Loads all 600 companies", () => {
  assert.equal(companies.length, 600);
});

test("Searches by correct company name", () => {
  const results = search("Manthan Logistics");
  assert.ok(results.length > 0);
});

test("Handles spelling mistakes", () => {
  const results = search("Manthn Logstics");
  assert.ok(
    results.some(({ company }) =>
      company.name.includes("Manthan Logistics")
    )
  );
});

test("Searches by former company name", () => {
  const results = search("Everline Foods Pvt Ltd");

  assert.equal(results.length, 1);
  assert.equal(
    results[0].company.name,
    "Quillon Agro India Private Limited"
  );
});

test("Searches by exact company number", () => {
  const results = search("U16488TG1997PTC100685");

  assert.equal(results.length, 1);
  assert.equal(
    results[0].company.company_number,
    "U16488TG1997PTC100685"
  );
});

test("Applies state and status filters", () => {
  const results = search(
    "Manthan Logistics",
    "Telangana",
    "Active"
  );

  assert.ok(results.length > 0);
  assert.ok(
    results.every(
      ({ company }) =>
        company.state === "Telangana" &&
        company.status === "Active"
    )
  );
});

test("Handles empty input", () => {
  assert.equal(search("").length, 600);
});

test("Handles invalid input", () => {
  assert.equal(search("zzzzzzzzxx").length, 0);
});

test("Handles special characters", () => {
  assert.equal(search("@#$%!").length, 0);
});

test("Handles very long input", () => {
  assert.equal(search("a".repeat(200)).length, 0);
});
```

### After pasting:

1. Press **Command + S**.
2. Open the terminal.
3. Run:

```bash
node --test search.test.js
```

4. Send me the terminal output.

We are checking whether all 10 test cases pass successfully.

---

**You** *(30/12/2026, 12:26:30)*

VITE v8.4.6  ready in 545 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
12:11:53 PM [vite] (client) hmr update /src/App.jsx

 *  History restored 

somapoojitha@Somas-MacBook-Pro company-search % mv src/search.test.js .
somapoojitha@Somas-MacBook-Pro company-search % node --test search.test.js
✔ Loads all 600 companies (0.334167ms)
✔ Searches by correct company name (0.234667ms)
✔ Handles spelling mistakes (3.562875ms)
✔ Searches by former company name (0.090541ms)
✔ Searches by exact company number (0.0345ms)
✔ Applies state and status filters (0.07075ms)
✔ Handles empty input (0.053167ms)
✔ Handles invalid input (1.466375ms)
✔ Handles special characters (0.045459ms)
✔ Handles very long input (0.061208ms)
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 59.365833
somapoojitha@Somas-MacBook-Pro company-search %

---

**ChatGPT** *(30/12/2026, 12:26:44)*

Excellent! **All 10 automated tests passed successfully.**

<card gap={2}>
  <row align="center">
    <box flex={1}>
      <caption>Tests passed</caption>
      <title size="2xl" color="success">10/10</title>
    </box>
    <box flex={1}>
      <caption>Failed tests</caption>
      <title size="2xl">0</title>
    </box>
  </row>
  <box background="#16a34a" height={8} radius="full"/>
  <caption>Total test execution time: 59.37 milliseconds</caption>
</card>

## Step 20: Final website polishing

Currently, your browser tab displays the default Vite icon and title. Let's replace them.

### 1. Open `index.html`

It is available in the main project folder.

Delete the existing code and paste:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Search fictional Indian companies by name, former name, company number, state and status." />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>Company Directory | Company Search</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

### 2. Open `public/favicon.svg`

Delete the existing code and paste:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <rect width="48" height="48" rx="12" fill="#145c51"/>
  <circle cx="21" cy="21" r="10" fill="none" stroke="white" stroke-width="4"/>
  <path d="M29 29L37 37" stroke="white" stroke-width="4" stroke-linecap="round"/>
</svg>
```

Save both files.

This will replace the default Vite icon with a custom green search icon.

### 3. Check the production build

Run these commands one by one:

```bash
npm run lint
```

```bash
npm run build
```

Send me the terminal output. After this, we'll check the mobile layout and start uploading your project to GitHub.

---

**You** *(30/12/2026, 12:28:59)*

what to do

---

**ChatGPT** *(30/12/2026, 12:29:04)*

You have opened the favicon as an image. We need to open its code instead.

### Follow these steps:

1. Right-click `favicon.svg` in the left-side Explorer panel.
2. Click **Open With...**
3. Select **Text Editor**.
4. Press **Command + A** to select all existing code.
5. Paste this:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <rect width="48" height="48" rx="12" fill="#145c51"/>
  <circle cx="21" cy="21" r="10" fill="none" stroke="white" stroke-width="4"/>
  <path d="M29 29L37 37" stroke="white" stroke-width="4" stroke-linecap="round"/>
</svg>
```

6. Press **Command + S**.

This replaces the purple Vite logo with our green search icon.

---

**You** *(30/12/2026, 12:30:01)*

lick **Open With...**    where it is

---

**ChatGPT** *(30/12/2026, 12:30:08)*

Look at the left-side panel where `favicon.svg` is listed.

1. Right-click `favicon.svg` (or tap your Mac trackpad with two fingers).
2. Find **Open With...** in the menu.
3. Select **Text Editor**.

### If you cannot find that option:

1. Keep `favicon.svg` open.
2. Press **Command + Shift + P**.
3. Type `Reopen Editor With`.
4. Press Enter.
5. Select **Text Editor**.

Now you can see and replace the SVG code.

---

**ChatGPT** *(30/12/2026, 12:31:13)*

Yes! Click the **first option — Text Editor (Default)**, which is already highlighted in blue.

Then:

1. Press **Command + A**.
2. Paste the new SVG code I provided.
3. Press **Command + S**.

After saving, run these commands in your terminal:

```bash
npm run lint
npm run build
```

Send me the output.

---

**You** *(30/12/2026, 12:31:42)*

give code

---

**ChatGPT** *(30/12/2026, 12:31:47)*

Press **Command + A** inside `favicon.svg` and replace everything with this code:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
  <rect width="48" height="48" rx="12" fill="#145c51"/>
  <circle cx="21" cy="21" r="10" fill="none" stroke="white" stroke-width="4"/>
  <path d="M29 29L37 37" stroke="white" stroke-width="4" stroke-linecap="round"/>
</svg>
```

Your new icon will look like this:

<svg viewBox="0 0 48 48" width="80px" height="80px">
  <rect width="48" height="48" rx="12" fill="#145c51"/>
  <circle cx="21" cy="21" r="10" fill="none" stroke="white" strokeWidth="4"/>
  <path d="M29 29L37 37" stroke="white" strokeWidth="4" strokeLinecap="round"/>
</svg>

Save using **Command + S**, then run:

```bash
npm run lint
npm run build
```

Send me the output.

---

**You** *(30/12/2026, 12:33:25)*

run build

> company-search@0.0.0 lint
> eslint .


> company-search@0.0.0 build
> vite build

vite v8.4.6 building client environment for production...
✓ 21 modules transformed.
computing gzip size...
dist/index.html                   0.61 kB │ gzip:  0.36 kB
dist/assets/index-0fVabkqa.css    4.09 kB │ gzip:  1.42 kB
dist/assets/index-BvssCQfs.js   270.30 kB │ gzip: 86.14 kB

✓ built in 321ms
somapoojitha@Somas-MacBook-Pro company-search %

---

**ChatGPT** *(30/12/2026, 12:33:31)*

Excellent! Your project has successfully passed all three checks.

| Check | Result |
|---|---|
| 10 automated tests | <badge color="success">Passed</badge> |
| ESLint code quality check | <badge color="success">Passed</badge> |
| Production build | <badge color="success">Passed</badge> |

## Step 21: Check mobile responsiveness

FileSure specifically evaluates how your website works on a phone.

1. Run this command:

```bash
npm run preview
```

2. Open the local URL shown in the terminal. Usually, it is:

   [http://localhost:4173/](http://localhost:4173/)

3. In Chrome, press **Command + Option + I** to open Developer Tools.
4. Press **Command + Shift + M** to enable mobile view.
5. Select any iPhone model from the device dropdown.

Your website should display:

- Search bar fitting the screen.
- Filters arranged vertically.
- One company card per row.
- No horizontal scrolling.

**Send me a screenshot of the mobile view.**

After this, we only need to prepare the README, upload to GitHub, deploy to Vercel and prepare your submission materials.

---

**You** *(30/12/2026, 12:39:17)*

Mobile view it was not getting but it was getting in laptop

---

**ChatGPT** *(30/12/2026, 12:39:23)*

Don't worry! This is normal. **`localhost` only works on the device running the website**, which is your Mac.

It is not a problem with your website. Once we deploy it to Vercel, it will open on your phone too.

### For now, test mobile view on your laptop

1. Open your website in Chrome on your Mac.
2. Press **Command + Option + I**.
3. Developer Tools will open.
4. Click the phone/tablet icon in the Developer Tools toolbar, or press **Command + Shift + M**.
5. Select an iPhone model from the device dropdown.

<row align="center" gap={3}>
  <icon name="monitor" size="3xl"/>
  <icon name="arrow-right" color="secondary"/>
  <icon name="smartphone" size="3xl" color="success"/>
</row>

This simulates a mobile screen on your laptop.

Send me a screenshot of that view. Once deployed, we will also test it on your actual phone.

---

**ChatGPT** *(30/12/2026, 12:40:35)*

You're in the correct place.

In the **right-side Developer Tools panel**, look just to the left of the **Elements** tab.

Click the **second icon**, which looks like a phone and tablet together. <icon name="tablet-smartphone" inline/>

Then select an iPhone model from the dropdown that appears above the website.

Send me the screenshot after clicking it.

---

**ChatGPT** *(30/12/2026, 12:42:35)*

Perfect! Your website is responsive at a **400-pixel mobile screen width**. The search bar, filters and company cards are fitting correctly.

## Step 22: Prepare the README file

A README helps the FileSure team understand your project, its architecture and how to run it.

Open `README.md` in VS Code, delete its existing content and paste the following:

````markdown
# Company Directory - FileSure Take-Home Project

A responsive company search application built using the
600 fictional company records provided by FileSure.

## Features

- Search by company name, former name or company number.
- Fuzzy search to handle spelling mistakes.
- Support for common abbreviations such as Pvt and Ltd.
- Filter companies by state and status.
- Display CIN, incorporation date and paid-up capital.
- Helpful messages for invalid input and empty results.
- Responsive desktop and mobile layouts.
- Load more results without displaying all 600 at once.

## Technologies

- React
- Vite
- JavaScript
- CSS
- Fuse.js
- Papa Parse

## System Architecture

CSV Dataset
    |
Data Loading and Validation (data.js)
    |
Search and Ranking (search.js)
    |
State and Status Filtering
    |
React User Interface (App.jsx)

## Design Decisions

The application uses client-side search because the dataset
contains only 600 records. A backend or database would add
unnecessary complexity for this prototype.

Exact and partial matches are prioritized. Fuzzy name
matching is used as a fallback when no direct results exist.

Company numbers are used as unique identifiers because
multiple companies can have the same registered name.

## Run Locally

```bash
npm install
npm run dev
```

## Run Automated Tests

```bash
node --test search.test.js
```

All 10 automated tests passed during local development.

## Production Build

```bash
npm run build
npm run preview
```

## AI-Assisted Development

ChatGPT was used for implementation guidance, debugging,
design suggestions and testing.

During testing, an old-name search returned 14 results,
including unrelated approximate matches. The search logic
was improved by using fuzzy search only when direct
matches are unavailable. The same search then returned
the single relevant company.

## Limitations

The application uses a static fictional dataset and is not
connected to live MCA company records. Fuzzy matching is
approximate and may not handle every possible spelling error.
````

Save using **Command + S**.

## Step 23: Check Git installation

Open a new terminal and run:

```bash
git --version
```

Send me the output. We will now start the GitHub upload process.

---

**You** *(30/12/2026, 12:44:43)*

somapoojitha@Somas-MacBook-Pro company-search % git --version
git version 2.54.0 (Apple Git-157)
somapoojitha@Somas-MacBook-Pro company-search %

---

**ChatGPT** *(30/12/2026, 12:44:52)*

Perfect! Git is already installed on your Mac.

## Step 24: Create a GitHub repository

1. Open [GitHub](https://github.com/) in Chrome.
2. Sign in to your GitHub account.
3. Open [Create a new repository](https://github.com/new).
4. Enter these details:

| Field | Enter |
|---|---|
| Repository name | `filesure-company-search` |
| Description | Responsive company search with fuzzy matching and filters |
| Visibility | **Public** |
| Add README | No |
| Add .gitignore | No |
| Add license | No |

We already have a README and `.gitignore` in our local project, so there is no need to create them again.

5. Click **Create repository**.

After creating it, GitHub will display a repository URL similar to:

```text
https://github.com/your-username/filesure-company-search
```

**Send me your new repository URL or a screenshot.** I will give you the exact commands to upload your project.

---

**ChatGPT** *(30/12/2026, 12:49:32)*

Your details are all correct, but GitHub shows **“Repository creation failed.”**

Try this:

1. Refresh the page using **Command + R**.
2. Enter the repository name again: `filesure-company-search`.
3. Keep the visibility **Public**.
4. Scroll down and click **Create repository** again.

If it still fails:

- Check whether your GitHub email address is verified at [GitHub Email Settings](https://github.com/settings/emails).
- Try a slightly different repository name, such as `company-search-filesure`.

Don't change anything in VS Code. Your project is safe on your laptop. This is a GitHub repository creation issue.

---

**ChatGPT** *(30/12/2026, 13:07:25)*

Great! Your public GitHub repository is successfully created.

**Your repository:** [filesure-company-search](https://github.com/somapoojitha/filesure-company-search)

## Step 25: Upload your project to GitHub

Go back to VS Code, open a new terminal and run the following commands **one by one**.

**1. Initialize Git**

```bash
git init
```

**2. Add the project files**

```bash
git add .gitignore README.md index.html package.json package-lock.json vite.config.js eslint.config.js src public search.test.js
```

**3. Check which files will be uploaded**

```bash
git status
```

Make sure `node_modules` and `dist` are not included in the staged files.

**4. Create your first commit**

```bash
git commit -m "Build company search with fuzzy matching, filters and tests"
```

**5. Set the branch name**

```bash
git branch -M main
```

**6. Connect your GitHub repository**

```bash
git remote add origin https://github.com/somapoojitha/filesure-company-search.git
```

**7. Upload everything**

```bash
git push -u origin main
```

If GitHub asks you to sign in, complete the authentication through your own browser or VS Code. Don't share your password or access token here.

Send me the terminal output. Once the files are uploaded, we'll deploy your website using Vercel.

---

**You** *(30/12/2026, 13:08:53)*

ig.js src public search.test.js
somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search % git status
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   .gitignore
        new file:   README.md
        new file:   eslint.config.js
        new file:   index.html
        new file:   package-lock.json
        new file:   package.json
        new file:   public/companies.csv
        new file:   public/favicon.svg
        new file:   public/icons.svg
        new file:   search.test.js
        new file:   src/App.css
        new file:   src/App.jsx
        new file:   src/assets/hero.png
        new file:   src/assets/react.svg
        new file:   src/assets/vite.svg
        new file:   src/data.js
        new file:   src/index.css
        new file:   src/main.jsx
        new file:   src/search.js
        new file:   vite.config.js

somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search %

---

**ChatGPT** *(30/12/2026, 13:09:01)*

Perfect! The correct project files are staged, and neither `node_modules` nor `dist` is included.

Now run these commands **one by one**:

**1. Commit your project**

```bash
git commit -m "Build company search with fuzzy matching, filters and tests"
```

**2. Set the branch to main**

```bash
git branch -M main
```

**3. Connect to GitHub**

```bash
git remote add origin https://github.com/somapoojitha/filesure-company-search.git
```

**4. Upload your project**

```bash
git push -u origin main
```

Send me the output after the last command. If you see an error at any step, stop there and send me the error.

---

**You** *(30/12/2026, 13:11:32)*

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"

to set your account's default identity.
Omit --global to set the identity only in this repository.

fatal: unable to auto-detect email address (got 'somapoojitha@Unknown_42:3b:90:09:ae:e3.(none)')
somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search % git branch -M main
somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search % git remote add origin https://github.com/somapoojitha/filesure-company-search.git
somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search % git push -u origin main
error: src refspec main does not match any
error: failed to push some refs to 'https://github.com/somapoojitha/filesure-company-search.git'
somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search %

---

**ChatGPT** *(30/12/2026, 13:11:38)*

Don't worry! The first commit failed because Git does not know your name and email address yet. That's why the push also failed.

## Step 1: Configure your Git identity

Run:

```bash
git config user.name "Soma Poojitha"
```

Then open [GitHub Email Settings](https://github.com/settings/emails).

Copy your GitHub-provided `noreply` email address to avoid exposing your personal email in the public repository.

Run this command, replacing `YOUR_EMAIL` with that address:

```bash
git config user.email "YOUR_EMAIL"
```

## Step 2: Commit again

```bash
git commit -m "Build company search with fuzzy matching, filters and tests"
```

## Step 3: Push again

```bash
git push -u origin main
```

**You don't need to run `git remote add origin` again.** Your GitHub repository is already connected.

Send me the output after these commands.

---

**ChatGPT** *(30/12/2026, 13:13:12)*

Yes, this is the GitHub authorization screen for VS Code.

If you initiated the sign-in from VS Code and are comfortable granting the displayed permissions (including access to public and private repositories):

1. Click the green **Authorize Visual-Studio-Code** button.
2. Allow the browser to reopen VS Code if prompted.
3. Return to your VS Code terminal.
4. Wait for the Git push to complete.

If it doesn't continue automatically, run:

```bash
git push -u origin main
```

Send me the terminal output afterward.

---

**You** *(30/12/2026, 13:14:02)*

next

---

**ChatGPT** *(30/12/2026, 13:14:08)*

## Step 26: Verify GitHub upload

First, open your [GitHub repository](https://github.com/somapoojitha/filesure-company-search) and refresh the page.

Check whether you can see `src`, `public`, `README.md`, `package.json` and `search.test.js`.

If those files are visible, proceed to deployment.

## Step 27: Deploy on Vercel

1. Open [vercel.com](https://vercel.com/).
2. Sign up or log in using **Continue with GitHub**.
3. Choose the free **Hobby** plan if asked.
4. Click **Add New → Project**, or open [New Project](https://vercel.com/new).
5. Find `filesure-company-search`.
6. Click **Import**.

On the project configuration screen, use:

| Setting | Value |
|---|---|
| Project Name | `filesure-company-search` |
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

7. Click **Deploy**.
8. Wait until deployment is successful.

Vercel will generate a public website link that works on your laptop and mobile.

**Send me a screenshot of the Vercel page once you reach the Import or Deploy screen.**

---

**You** *(30/12/2026, 13:14:43)*

c/main.jsx
 create mode 100644 src/search.js
 create mode 100644 vite.config.js
somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search % git push -u origin main
Enumerating objects: 25, done.
Counting objects: 100% (25/25), done.
Delta compression using up to 10 threads
Compressing objects: 100% (25/25), done.
Writing objects: 100% (25/25), 61.78 KiB | 15.45 MiB/s, done.
Total 25 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/somapoojitha/filesure-company-search.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
somapoojitha@Unknown_42:3b:90:09:ae:e3 company-search %

---

**ChatGPT** *(30/12/2026, 13:14:47)*

<badge color="success"><icon name="check-circle" size="sm"/> GitHub upload successful</badge>

Your entire project has been uploaded to your public GitHub repository:

[github.com/somapoojitha/filesure-company-search](https://github.com/somapoojitha/filesure-company-search)

## Next: Deploy your website

1. Open [Vercel](https://vercel.com/).
2. Sign in using your GitHub account.
3. Go to [New Project](https://vercel.com/new).
4. Find `filesure-company-search`.
5. Click **Import**.

Send me a screenshot of the import page. I'll guide you through the deployment settings.

**No more coding is required for now.**

---

**You** *(30/12/2026, 13:17:15)*

# Choose a Plan

- svg

  I'm working on commercial projects

  **pro**
- svg

  I'm working on personal projects

  **hobby**

Team Name

---

**ChatGPT** *(30/12/2026, 13:17:19)*

Select **Hobby — I'm working on personal projects**.

This is your personal take-home assignment, so the free Hobby plan is sufficient.

For **Team Name**, enter:

```text
somapoojitha
```

Then click **Continue**.

You don't need to select the paid Pro plan.

---

**ChatGPT** *(30/12/2026, 13:18:26)*

You're on the correct Vercel dashboard.

1. On the right side, find **Import Project**.
2. Click the white **Import** button.
3. Select your GitHub repository `filesure-company-search`.

If it asks you to install the Vercel GitHub integration, select **Only select repositories** and choose `filesure-company-search`.

Send me the next screenshot.

---

**ChatGPT** *(30/12/2026, 13:20:38)*

Click the **Install** button in the middle of the page, next to the GitHub logo.

Then:

1. Select your GitHub account `somapoojitha`.
2. Choose **Only select repositories**.
3. Select `filesure-company-search`.
4. Click **Install**.

This connects Vercel to your project repository so that it can deploy your website.

Send me the next screenshot.

---

**ChatGPT** *(30/12/2026, 13:21:34)*

Click the **first Import button** next to `filesure-company-search`.

On the next page, we will check the project configuration before clicking Deploy.

Send me the next screenshot.

---

**ChatGPT** *(30/12/2026, 13:22:58)*

Congratulations, Poojitha! **Your website has been successfully deployed to production.**

<card gap={2}>
  <row align="center">
    <icon name="check-circle" color="success" size="xl"/>
    <box gap={1}>
      <title size="lg">Deployment successful</title>
      <caption>Your company search website is online.</caption>
    </box>
  </row>
</card>

## Step 28: Get your live website link

1. Click **Visit** below the website preview.
2. Copy the website URL from your browser's address bar.
3. Open the same link on your mobile phone.
4. Check that it also opens in a private or incognito browser without signing in.

Send me the website URL.

## Submission progress

| Requirement | Status |
|---|---|
| Company search website | <badge color="success">Completed</badge> |
| Automated tests | <badge color="success">10/10 passed</badge> |
| Public GitHub repository | <badge color="success">Completed</badge> |
| Vercel deployment | <badge color="success">Completed</badge> |
| AI chat Markdown files | <badge color="warning">Pending</badge> |
| AI chat share link | <badge color="warning">Pending</badge> |
| Demonstration video | <badge color="warning">Pending</badge> |

**Don't submit yet.** We still need to prepare the AI chats and video, which are mandatory for FileSure to review your project.

---

**You** *(30/12/2026, 13:24:50)*

yes i got in mobile to next

---

**ChatGPT** *(30/12/2026, 13:25:08)*

Great! Your live website works on both your laptop and mobile.

Now we need to complete the mandatory AI chat submission.

## Step 29: Export this ChatGPT conversation

1. Open this conversation in **Google Chrome**.
2. Go to the [Chrome Web Store](https://chromewebstore.google.com/).
3. Search for **ChatGPT Export Markdown**.
4. Choose a reputable chat-export extension that supports Markdown (`.md`), and review its permissions before installing.
5. Open this conversation and use the extension to export the entire chat as Markdown.

Don't copy only selected messages. FileSure requires the full, unedited conversation.

## Step 30: Create the AI chats folder

Open your VS Code terminal and run:

```bash
mkdir -p ai-chats
```

Then copy the downloaded Markdown file into that folder.

Your project should look like this:

<box border radius="lg" padding={3} gap={2}>
  <row><icon name="folder-open"/> company-search</row>
  <row><box width={16}/><icon name="folder-open" color="success"/> ai-chats</row>
  <row><box width={36}/><icon name="file-text"/> chatgpt-company-search.md</row>
  <row><box width={16}/><icon name="folder"/> public</row>
  <row><box width={16}/><icon name="folder"/> src</row>
  <row><box width={16}/><icon name="file-code"/> package.json</row>
  <row><box width={16}/><icon name="file-text"/> README.md</row>
</box>

**Important:** Before uploading the chat to your public repository, open the Markdown file and check that your messages are complete and that it does not inadvertently expose sensitive personal information or credentials. If it does, ask FileSure about a secure submission option rather than modifying the chat and calling it unedited.

For now, open the Chrome Web Store and search for the Markdown export extension. Send me a screenshot, and I'll guide you further.

---

**ChatGPT** *(30/12/2026, 13:27:56)*

You opened the Codex website. You don't need to download Codex.

Open the **Chrome Web Store** using this link:

[Search for ChatGPT Markdown Export extensions](https://chromewebstore.google.com/search/ChatGPT%20Export%20Markdown)

You should see a list of Chrome extensions.

Send me a screenshot of the results before installing anything.

---

**ChatGPT** *(30/12/2026, 13:28:56)*

The extension is installed successfully.

1. Return to the first Chrome tab named **Build company search**.
2. Refresh it using **Command + R**.
3. Look for the extension's **Save as PDF** or **Export** button.
4. Open its export options.
5. Select **Markdown (.md)**.

**Do not select PDF or Word.** FileSure specifically requires Markdown files.

Send me a screenshot of the export options if you're unsure which one to select.

---

**You** *(30/12/2026, 13:29:30)*

not understand

---

**ChatGPT** *(30/12/2026, 13:29:34)*

Okay, let's do one step at a time.

1. Look at the top-left of your Chrome browser.
2. Click the first tab named **Build company search** — this is our current conversation.
3. Press **Command + R** to refresh the page.

That's all for now.

**Send me a screenshot after refreshing this conversation.** I'll show you exactly which button to click next.

---

**ChatGPT** *(30/12/2026, 13:41:14)*

Perfect! Look at the **top-right corner** of your screenshot.

You can see **Save as PDF ▼**.

1. Click the small **down arrow (▼)** beside **Save as PDF**.
2. Select **Markdown (.md)** from the dropdown.
3. Download the file.

Click the arrow and send me the screenshot if you don't see the Markdown option.

---

**You** *(30/12/2026, 13:43:50)*

I got upgraded. So I clicked upgrade. So I got this and I typed my mail and I got the OTP. I typed. After getting this payment, I will not pay for anything, okay? I will not pay for anything. Give me simple and I will do and I will send my project to that. Okay

---

**ChatGPT** *(30/12/2026, 13:43:55)*

You don't need to pay for that extension. I'll look for a free Markdown exporter that meets FileSure's requirements.

---

**ChatGPT** *(30/12/2026, 13:44:11)*

**Don't pay anything, Poojitha.** We can complete the entire project submission for free.

That extension offers paid plans. Let's use a different one.

### Step 1: Install a free extension

[Click here — Free ChatGPT Exporter](https://chromewebstore.google.com/detail/chatgpt-exporter-%E2%80%94-export/kagppdkdkbbddehcgonlnlblclcihpcg)

Its Chrome Web Store listing states that Markdown export is free, with no subscription required. <Cite ref="turn933105576search1"/>

1. Click **Add to Chrome**.
2. Review its permissions and click **Add extension**.
3. Return to our ChatGPT conversation and refresh.
4. Select the extension's export option and choose **Markdown (.md)**.

You can remove the previous extension from `chrome://extensions/`.

Entering an email verification OTP is not normally a payment. Don't enter any card or UPI details or approve a payment request.

**We have already completed your website and deployment for free. You don't need to purchase anything now.**

---

**ChatGPT** *(30/12/2026, 13:44:56)*

Yes, this is the correct extension.

1. Click the blue **Add to Chrome** button.
2. Review the permissions, then click **Add extension** if you agree.
3. Return to the first tab, **Build company search**.
4. Refresh using **Command + R**.
5. Look for the new **Export** button.

Choose **Markdown (.md)**.

Do not click any upgrade or payment options.

---

**ChatGPT** *(30/12/2026, 13:45:30)*

The extension has been successfully added to Chrome, as shown in the notification.

The **404 error** is from the extension developer's website. It does not necessarily mean the extension failed.

1. Click the first tab, **Build company search**.
2. Press **Command + R**.
3. Look for the new **Export** button near the top-right corner.

Send me a screenshot after refreshing.

---

**ChatGPT** *(30/12/2026, 13:46:15)*

The new extension is installed, but both exporters are active. Let's remove the old paid one first.

1. Open a new Chrome tab.
2. Type `chrome://extensions/` and press Enter.
3. Find **ChatGPT to PDF, Word, Markdown** — the old extension.
4. Click **Remove** on that extension only.
5. Keep the new **ChatGPT Exporter — Export Chat to PDF, Markdown, JSON & CSV** extension.
6. Return to this conversation and refresh the page.

Then look for the **Export** button near the top-right corner.

---

**ChatGPT** *(30/12/2026, 13:47:17)*

Click **Remove** on the extension on the **right side**, with the green icon.

- **Left extension:** Keep it. This is the free exporter.
- **Right extension:** Remove it. This is the one that asked for payment.

After removing it, return to our ChatGPT conversation and press **Command + R**.

---

**ChatGPT** *(30/12/2026, 13:48:14)*

Correct! The old paid extension has been removed.

Now:

1. Click the first tab **Build company search**.
2. Press **Command + R**.
3. Look for the **Export** button on the ChatGPT page.

If it isn't visible, click the white download-arrow extension icon at the top-right of Chrome.

Send me the screenshot.

---

**You** *(30/12/2026, 13:49:24)*

i clicked comm r

---

**ChatGPT** *(30/12/2026, 13:49:34)*

Now click the **white download icon** <icon name="download" inline/> at the top-right corner of Chrome.

It is immediately to the left of the puzzle-piece icon.

If it opens a menu, look for **Markdown**. If it only displays the extension name with no options, send me a screenshot. We can use another free method.

---

**ChatGPT** *(30/12/2026, 13:50:01)*

Perfect! It is working now, and it's free.

Click the **first option — Markdown (.md)**.

The file should download to your **Downloads** folder.

After downloading:

1. Open Finder → Downloads.
2. Find the downloaded `.md` file.
3. Open it and check that it starts with your original FileSure project question and contains the full conversation.

Tell me once the file is downloaded. We'll add it to GitHub next.

---