# Bun.js --- সম্পূর্ণ বাংলা শেখার গাইড (Beginner to Advanced)

> এই গাইডে Bun কী, কীভাবে কাজ করে, Node.js-এর সঙ্গে এর পার্থক্য, নতুন ও
> পুরোনো প্রজেক্টে ব্যবহার, Express + TypeScript API তৈরি, Testing, Bundling
> এবং Production best practices ধাপে ধাপে শেখানো হয়েছে।

## সূচিপত্র

1.  [Bun কী?](#১-bun-কী)
2.  [JavaScript, Engine ও Runtime
    কী?](#২-javascript-engine-ও-runtime-কী)
3.  [Bun-এর প্রধান সুবিধা ও টুলস](#৩-bun-এর-প্রধান-সুবিধা-ও-টুলস)
4.  [Bun বনাম Node.js](#৪-bun-বনাম-nodejs)
5.  [একটি প্রজেক্টে Bun কীভাবে কাজ
    করে?](#৫-একটি-প্রজেক্টে-bun-কীভাবে-কাজ-করে)
6.  [Windows-এ Bun ইনস্টল](#৬-windows-এ-bun-ইনস্টল)
7.  [প্রথম Bun প্রজেক্ট তৈরি](#৭-প্রথম-bun-প্রজেক্ট-তৈরি)
8.  [আগের Node.js প্রজেক্টে Bun ব্যবহার](#৮-আগের-nodejs-প্রজেক্টে-bun-ব্যবহার)
9.  [Bun দিয়ে Express + TypeScript API
    তৈরি](#৯-bun-দিয়ে-express--typescript-api-তৈরি)
10. [গুরুত্বপূর্ণ Bun Commands](#১০-গুরুত্বপূর্ণ-bun-commands)
11. [package.json ও bun.lock বোঝা](#১১-packagejson-ও-bunlock-বোঝা)
12. [Environment Variables](#১২-environment-variables)
13. [Bun দিয়ে Testing](#১৩-bun-দিয়ে-testing)
14. [Bundling ও Build](#১৪-bundling-ও-build)
15. [TypeScript সম্পর্কে গুরুত্বপূর্ণ বিষয়](#১৫-typescript-সম্পর্কে-গুরুত্বপূর্ণ-বিষয়)
16. [Compatibility ও সাধারণ সমস্যা](#১৬-compatibility-ও-সাধারণ-সমস্যা)
17. [Security ও Production Best
    Practices](#১৭-security-ও-production-best-practices)
18. [কখন Bun ব্যবহার করবে?](#১৮-কখন-bun-ব্যবহার-করবে)
19. [অনুশীলনের কাজ](#১৯-অনুশীলনের-কাজ)
20. [দ্রুত রিভিশন](#২০-দ্রুত-রিভিশন)
21. [অফিশিয়াল রিসোর্স](#২১-অফিশিয়াল-রিসোর্স)

------------------------------------------------------------------------

## ১. Bun কী?

**Bun হলো JavaScript এবং TypeScript-এর জন্য তৈরি একটি আধুনিক All-in-One
Toolkit।**

সহজভাবে বললে, Node.js দিয়ে যেভাবে JavaScript বা TypeScript ব্যবহার করে
Backend Application তৈরি করা যায়, Bun দিয়েও একই ধরনের কাজ করা যায়।

তবে Bun শুধু একটি Runtime নয়। এর সঙ্গে আরও কিছু প্রয়োজনীয় Development Tool
পাওয়া যায়।

Bun-এর প্রধান অংশগুলো হলো:

-   **Runtime:** JavaScript ও TypeScript কোড চালায়।
-   **Package Manager:** প্রজেক্টের প্রয়োজনীয় Package বা Dependency ইনস্টল ও
    পরিচালনা করে।
-   **Test Runner:** Application-এর Automated Test চালায়।
-   **Bundler:** একাধিক Source File ও Dependency একত্র করে Build Output
    তৈরি করে।
-   **অতিরিক্ত টুলস:** Formatter, Linter এবং TypeScript Checking-এর মতো
    সুবিধা রয়েছে।

### সহজ একটি উদাহরণ

ধরো, তুমি একটি রেস্টুরেন্ট পরিচালনা করছ:

  Programming Concept       রেস্টুরেন্টের উদাহরণ
  ------------------------- -------------------------------------
  JavaScript / TypeScript   রান্নার রেসিপি
  Runtime                   যে রান্নাঘরে রান্না সম্পন্ন হয়
  Package Manager           প্রয়োজনীয় উপকরণ সংগ্রহকারী
  Dependencies              রান্নার উপকরণ
  Test Runner               খাবারের মান যাচাইকারী
  Bundler                   খাবার প্রস্তুত করে প্যাকেজ করার প্রক্রিয়া

Bun একটি জায়গায় এই কাজগুলোর বেশ কয়েকটি সুবিধা দেয়।

## ২. JavaScript, Engine ও Runtime কী?

Bun বুঝতে হলে প্রথমে তিনটি গুরুত্বপূর্ণ Concept বুঝতে হবে।

### ২.১ JavaScript কী?

JavaScript একটি Programming Language। এর মাধ্যমে Variable, Function,
Object, Promise, Class ইত্যাদি তৈরি করা যায়।

উদাহরণ:

``` js
const message = "Hello from JavaScript!";
console.log(message);
```

কিন্তু JavaScript Language নিজে থেকে সব Operating System বা Server-এর
সুবিধা দেয় না। যেমন File Read করা, Server চালু করা কিংবা Network Request
গ্রহণ করার জন্য অতিরিক্ত API প্রয়োজন।

### ২.২ JavaScript Engine কী?

JavaScript Engine হলো এমন একটি Software যা JavaScript Code পড়ে এবং
Execute করে।

কিছু পরিচিত JavaScript Engine:

-   **V8:** Node.js এবং Chromium-ভিত্তিক Browser-এ ব্যবহৃত হয়।
-   **JavaScriptCore (JSC):** Safari এবং Bun-এ ব্যবহৃত হয়।

Engine মূলত JavaScript Code Execute করে। কিন্তু Server-Side Application
তৈরি করতে আরও কিছু API প্রয়োজন।

### ২.৩ Runtime কী?

Runtime হলো এমন একটি Environment যেখানে JavaScript Code চালানো যায়।

একটি Runtime সাধারণত JavaScript Engine-এর পাশাপাশি প্রয়োজনীয় API ও System
সুবিধা প্রদান করে।

উদাহরণ:

-   **Browser Runtime:** `window`, DOM এবং Browser API প্রদান করে।
-   **Node.js Runtime:** `process`, `Buffer`, File System এবং Networking
    API প্রদান করে।
-   **Bun Runtime:** JavaScript Execution-এর পাশাপাশি Web API এবং অনেক
    Node.js-compatible API প্রদান করে।

### ২.৪ Node.js ও Bun কীভাবে Code Execute করে?

**Node.js-এর সাধারণ Architecture:**

``` text
তোমার JavaScript / TypeScript Code
                |
                v
          Node.js Runtime
                |
                v
              V8 Engine
                |
                v
          Operating System
```

**Bun-এর সাধারণ Architecture:**

``` text
তোমার JavaScript / TypeScript Code
                |
                v
            Bun Runtime
                |
                v
       JavaScriptCore Engine
                |
                v
          Operating System
```

Bun-এর মধ্যে Built-in Transpiler রয়েছে। এটি TypeScript ও JSX-এর মতো
Syntax Transform করে Runtime-এ Execute করতে সাহায্য করে।

**মনে রাখবে:** TypeScript Code চালাতে পারা এবং TypeScript-এর সব Type
Error যাচাই করা এক বিষয় নয়।

## ৩. Bun-এর প্রধান সুবিধা ও টুলস

### ৩.১ Bun Runtime

JavaScript ও TypeScript File চালানোর জন্য ব্যবহার হয়।

``` bash
bun run src/index.ts
bun run dev
```

### ৩.২ Bun Package Manager

প্রজেক্টের Dependency Install, Update এবং Remove করতে ব্যবহার হয়।

``` bash
bun install
bun add express
bun add -d typescript
bun remove express
```

### ৩.৩ Bun Test Runner

Automated Test চালানোর জন্য ব্যবহার হয়।

``` bash
bun test
```

### ৩.৪ Bun Bundler

Application-এর Source Code এবং Dependency Bundle করতে ব্যবহার হয়।

``` bash
bun build ./src/index.ts --outdir ./dist
```

### ৩.৫ অন্যান্য Development Tools

Bun-এর CLI-তে Formatter, Linter এবং TypeScript Checking-এর সুবিধাও রয়েছে।
তোমার ইনস্টল করা Bun Version অনুযায়ী Command ও Feature যাচাই করতে Official
Documentation দেখবে।

## ৪. Bun বনাম Node.js

  -----------------------------------------------------------------------
  বিষয়                    Node.js                 Bun
  ----------------------- ----------------------- -----------------------
  JavaScript Engine       V8                      JavaScriptCore

  Runtime                 আছে                     আছে

  TypeScript চালানো       সাধারণত আলাদা Tool বা   Built-in Transpilation
                          Build Step প্রয়োজন হয়    

  Package Manager         সাধারণত npm ব্যবহার হয়   Bun Package Manager

  Test Runner             Node Test Runner বা     Built-in Bun Test
                          External Tool           Runner

  Bundler                 সাধারণত External Tool   Built-in Bun Bundler

  Node.js API             নিজস্ব Runtime           অনেক API Compatible,
  Compatibility           Environment             তবে সম্পূর্ণ এক নয়

  Ecosystem               অনেক পরিণত ও বিস্তৃত      Node.js Ecosystem-এর বড়
                                                  অংশের সঙ্গে Compatible
  -----------------------------------------------------------------------

### Bun কি সবসময় Node.js-এর চেয়ে দ্রুত?

না। সব ধরনের Application বা Workload-এর জন্য একটি Runtime-কে সবসময় দ্রুত
বলা যায় না।

Performance নির্ভর করে:

-   Application-এর ধরন
-   ব্যবহৃত Dependency
-   Operating System
-   Configuration
-   Database ও Network
-   Benchmark করার পদ্ধতি

Bun Speed-এর কথা মাথায় রেখে তৈরি করা হয়েছে। তবে Production-এ ব্যবহার করার
আগে নিজের Application দিয়ে Benchmark করা উচিত।

### Bun কি Node.js-কে সম্পূর্ণ Replace করতে পারে?

সব ক্ষেত্রে নয়।

Node.js একটি পরিণত Runtime এবং এর Ecosystem অনেক বিস্তৃত। Bun একটি
শক্তিশালী বিকল্প, তবে তোমার ব্যবহৃত Package ও Deployment Environment Bun-এর
সঙ্গে Compatible কি না পরীক্ষা করতে হবে।

## ৫. একটি প্রজেক্টে Bun কীভাবে কাজ করে?

ধরো, তুমি একটি Backend Project তৈরি করেছ।

Project Structure:

``` text
my-api/
├── src/
│   ├── app.ts
│   └── server.ts
├── tests/
│   └── app.test.ts
├── node_modules/
├── .env
├── .gitignore
├── package.json
├── bun.lock
└── tsconfig.json
```

প্রতিটি File বা Folder-এর কাজ:

  File / Folder     কাজ
  ----------------- ------------------------------------------------
  `src/`            Application-এর মূল Source Code
  `tests/`          Automated Test File
  `node_modules/`   ইনস্টল করা Package
  `.env`            Environment Variable সংরক্ষণ
  `.gitignore`      Git-এ কোন File Track হবে না তা নির্ধারণ
  `package.json`    Project Information, Scripts ও Dependency
  `bun.lock`        নির্দিষ্ট Dependency Version ও Resolution সংরক্ষণ
  `tsconfig.json`   TypeScript Configuration

### `bun install` চালালে কী হয়?

ধাপে ধাপে:

1.  Bun প্রথমে `package.json` পড়ে।
2.  Project-এর প্রয়োজনীয় Package ও Version নির্ধারণ করে।
3.  প্রয়োজনীয় Package Download করে।
4.  Project-এর `node_modules`-এ Dependency Install করে।
5.  `bun.lock` তৈরি অথবা Update করে।

### `bun run dev` চালালে কী হয়?

1.  Bun `package.json` থেকে `dev` Script খুঁজে নেয়।
2.  Script-এর মধ্যে থাকা Command Execute করে।
3.  Application Code চালু হয়।
4.  তোমার Code HTTP Server চালু করলে Server Request গ্রহণ করতে পারে।

## ৬. Windows-এ Bun ইনস্টল

তুমি Windows ব্যবহার করলে PowerShell খুলে নিচের Command চালাতে পারো।

### Step 1 --- Installation

``` powershell
powershell -c "irm bun.sh/install.ps1 | iex"
```

### Step 2 --- Version Check

Installation শেষ হলে Terminal বন্ধ করে আবার চালু করো।

``` bash
bun --version
```

### Step 3 --- Help Command

``` bash
bun --help
```

যদি `bun is not recognized` দেখায়:

1.  Terminal Restart করো।
2.  Bun-এর Installation Directory PATH-এ যুক্ত হয়েছে কি না পরীক্ষা করো।
3.  Official Installation Troubleshooting Guide অনুসরণ করো।

অফিশিয়াল গাইড: https://bun.com/docs/installation

## ৭. প্রথম Bun প্রজেক্ট তৈরি

এখন আমরা একটি ছোট Bun Project তৈরি করব।

### Step 1 --- Project Folder তৈরি

``` bash
mkdir bun-learning
cd bun-learning
```

### Step 2 --- Project Initialize

``` bash
bun init
```

প্রয়োজনীয় Prompt অনুসরণ করো। Bun একটি Basic Project Structure এবং
`package.json` তৈরি করবে।

### Step 3 --- TypeScript File তৈরি

`index.ts` নামে একটি File তৈরি করো।

``` ts
const name: string = "Sohan";

function greet(user: string): string {
  return `Hello, ${user}! Welcome to Bun.`;
}

console.log(greet(name));
```

### Step 4 --- Code Execute

``` bash
bun run index.ts
```

এভাবেও চালাতে পারো:

``` bash
bun index.ts
```

### Step 5 --- package.json-এ Script যোগ

``` json
{
  "scripts": {
    "dev": "bun --watch run index.ts",
    "start": "bun run index.ts"
  }
}
```

এখন Development Mode চালু করতে:

``` bash
bun run dev
```

`--watch` ব্যবহার করলে পর্যবেক্ষণ করা File পরিবর্তিত হলে Process Restart হয়।
বড় Application-এর ক্ষেত্রে Watch Behavior বুঝে ব্যবহার করবে।

## ৮. আগের Node.js প্রজেক্টে Bun ব্যবহার

Bun-এর একটি গুরুত্বপূর্ণ সুবিধা হলো, এটি আগে থেকে থাকা `package.json`-সহ
Node.js Project-এর Package Management-এ ব্যবহার করা যায়।

ধরো, তোমার একটি Node.js Project আছে:

``` text
my-node-api/
├── src/
├── package.json
├── package-lock.json
└── tsconfig.json
```

### Step 1 --- Project Folder-এ প্রবেশ

``` bash
cd my-node-api
```

### Step 2 --- Bun দিয়ে Dependency Install

``` bash
bun install
```

Bun সাধারণ npm, Yarn এবং pnpm Lockfile পড়তে পারে এবং নিজের Lockfile
Format-এ Dependency Resolution তৈরি করতে পারে।

### Step 3 --- আগের Script চালানো

ধরো, `package.json`-এ রয়েছে:

``` json
{
  "scripts": {
    "dev": "tsx watch src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

এগুলো চালাতে পারো:

``` bash
bun run dev
bun run build
bun run start
```

**গুরুত্বপূর্ণ বিষয়:** `bun run dev` চালালেই Application Bun Runtime-এ চলছে,
এমন নয়।

যদি Script-এ `node` লেখা থাকে, তাহলে Application Node.js দিয়ে চলবে। যদি
`tsx` লেখা থাকে, তাহলে `tsx` Tool ব্যবহৃত হবে।

Bun Runtime দিয়ে Application চালাতে চাইলে Script-এ Bun ব্যবহার করতে হবে:

``` json
{
  "scripts": {
    "dev": "bun --watch src/server.ts"
  }
}
```

Production-এ Runtime পরিবর্তনের আগে সম্পূর্ণ Project পরীক্ষা করবে।

## ৯. Bun দিয়ে Express + TypeScript API তৈরি

এখন আমরা Bun ব্যবহার করে একটি ছোট Express Backend API তৈরি করব।

### Step 1 --- Project Initialize

``` bash
mkdir bun-express-api
cd bun-express-api
bun init
```

### Step 2 --- Express Install

``` bash
bun add express
bun add -d @types/express typescript
```

### Step 3 --- Source File তৈরি

`src/server.ts`:

``` ts
import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Express API running with Bun!",
  });
});

app.get("/users/:id", (req, res) => {
  res.json({
    userId: req.params.id,
  });
});

const PORT = Number(Bun.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

### Step 4 --- package.json-এ Script যোগ

``` json
{
  "scripts": {
    "dev": "bun --watch src/server.ts",
    "start": "bun run src/server.ts"
  }
}
```

### Step 5 --- Server চালু

``` bash
bun run dev
```

Browser বা API Client থেকে পরীক্ষা করো:

``` text
http://localhost:5000/
http://localhost:5000/users/123
```

প্রথম Endpoint-এর Expected Response:

``` json
{
  "success": true,
  "message": "Express API running with Bun!"
}
```

**নোট:** এটি শেখার জন্য একটি সাধারণ উদাহরণ। বাস্তব API-তে Input
Validation, Centralized Error Handling, Authentication, Logging,
Security Headers, Rate Limiting এবং প্রয়োজন অনুযায়ী Graceful Shutdown যুক্ত
করতে হবে।

## ১০. গুরুত্বপূর্ণ Bun Commands

  --------------------------------------------------------------------------------------------------
  কাজ                     npm Command                   Bun Command
  ----------------------- ----------------------------- --------------------------------------------
  Project Initialize      `npm init`                    `bun init`

  সব Package Install      `npm install`                 `bun install`

  Dependency Add          `npm install express`         `bun add express`

  Dev Dependency Add      `npm install -D typescript`   `bun add -d typescript`

  Package Remove          `npm uninstall express`       `bun remove express`

  Script Run              `npm run dev`                 `bun run dev`

  Source File Run         `node index.js`               `bun run index.js`

  Test Run                Test Tool অনুযায়ী              `bun test`

  Package Binary Run      `npx cowsay hello`            `bunx cowsay hello`

  Bundle Build            Bundler অনুযায়ী                `bun build ./src/index.ts --outdir ./dist`
  --------------------------------------------------------------------------------------------------

আরও কিছু প্রয়োজনীয় Command:

``` bash
bun --version
bun --help
bun install --frozen-lockfile
bun update
bun outdated
bun remove package-name
bun test --watch
bun run
```

## ১১. package.json ও bun.lock বোঝা

### ১১.১ package.json কী?

`package.json` হলো Project-এর গুরুত্বপূর্ণ Configuration File।

এখানে সাধারণত থাকে:

-   Project Name
-   Project Version
-   Scripts
-   Dependencies
-   Dev Dependencies
-   Module Configuration

উদাহরণ:

``` json
{
  "name": "bun-learning",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "bun --watch src/server.ts",
    "start": "bun run src/server.ts",
    "test": "bun test"
  },
  "dependencies": {
    "express": "^5.0.0"
  },
  "devDependencies": {
    "@types/express": "^5.0.0",
    "typescript": "^5.0.0"
  }
}
```

এখানে Package Version-গুলো শুধু উদাহরণ।

### ১১.২ bun.lock কী?

`bun.lock` হলো Bun-এর Dependency Lockfile।

এটি Project-এর Dependency Graph এবং নির্দিষ্ট Resolved Package Version
সংরক্ষণ করে।

এর সুবিধা:

-   Team-এর সবাই একই Dependency Version Install করতে পারে।
-   CI/CD Environment-এ Consistent Installation পাওয়া যায়।
-   Dependency Version হঠাৎ পরিবর্তিত হওয়ার ঝুঁকি কমে।

Lockfile অনুসারে Install করতে:

``` bash
bun install --frozen-lockfile
```

সাধারণত Lockfile হাতে Edit করবে না।

### ১১.৩ package-lock.json ও bun.lock কি একসঙ্গে রাখব?

যদি Project-এ Bun Package Manager নির্ধারণ করো, তাহলে সাধারণত `bun.lock`
Commit করবে এবং একাধিক Package Manager-এর Lockfile একসঙ্গে Maintain করা
এড়িয়ে চলবে।

Team-এর সবাই যেন একই Package Manager ব্যবহার করে, সেটি নিশ্চিত করবে।

## ১২. Environment Variables

Bun সাধারণ Project Workflow-তে `.env` File থেকে Environment Variables
Load করতে পারে।

`.env` File:

``` env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
JWT_SECRET=replace-with-a-long-random-secret
```

TypeScript থেকে Variable Access:

``` ts
const port = Bun.env.PORT;
const databaseUrl = Bun.env.DATABASE_URL;

console.log(port);
```

Compatible Code-এ `process.env` দিয়েও Access করা যায়:

``` ts
const port = process.env.PORT;
```

### Security Rules

-   `.env` File কখনো GitHub-এ Commit করবে না।
-   Database Password, API Key ও JWT Secret Source Code-এ রাখবে না।
-   `.env.example` File-এ Placeholder Value রাখবে।
-   Application Start হওয়ার সময় প্রয়োজনীয় Environment Variable Validate
    করবে।
-   Production-এ Hosting Provider-এর Secret বা Environment Variable
    Manager ব্যবহার করবে।

`.gitignore`:

``` gitignore
node_modules/
.env
.env.*
!.env.example
dist/
coverage/
```

## ১৩. Bun দিয়ে Testing

Bun-এর Built-in Test Runner রয়েছে। এর API অনেকটা Jest-এর মতো।

প্রথমে `math.ts` তৈরি করো:

``` ts
export function add(a: number, b: number): number {
  return a + b;
}
```

এরপর `math.test.ts` তৈরি করো:

``` ts
import { describe, expect, test } from "bun:test";
import { add } from "./math";

describe("add()", () => {
  test("adds two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });
});
```

Test চালাতে:

``` bash
bun test
```

Watch Mode:

``` bash
bun test --watch
```

Test-এর মাধ্যমে Function এবং Application-এর Behavior প্রত্যাশামতো কাজ করছে
কি না যাচাই করা যায়।

তবে Automated Unit Test থাকলেই Integration Test, Security Test বা Load
Test-এর প্রয়োজন শেষ হয়ে যায় না।

## ১৪. Bundling ও Build

Bundler একাধিক Module এবং Dependency একত্র করে Output File তৈরি করে।

উদাহরণ:

``` bash
bun build ./src/server.ts --outdir ./dist
```

### তিনটি বিষয় আলাদা করে বুঝবে

  ---------------------------------------------------------------------------------------------
  কাজ                     Command                                       উদ্দেশ্য
  ----------------------- --------------------------------------------- -----------------------
  Source Code Run         `bun run src/server.ts`                       Application চালানো

  Bundling                `bun build ./src/server.ts --outdir ./dist`   Code Bundle তৈরি

  Type Checking           `tsc --noEmit`                                Type Error যাচাই
  ---------------------------------------------------------------------------------------------

**মনে রাখবে:** Bundling এবং Type Checking একই কাজ নয়।

## ১৫. TypeScript সম্পর্কে গুরুত্বপূর্ণ বিষয়

এটি Bun শেখার সবচেয়ে গুরুত্বপূর্ণ বিষয়গুলোর একটি।

Bun TypeScript Code Execute করতে পারে। কিন্তু এর অর্থ এই নয় যে Bun নিজে
থেকেই তোমার Project-এর সব Type Error শনাক্ত করবে।

উদাহরণ:

``` ts
const age: number = "twenty";
```

এখানে `age`-এর Type `number`, কিন্তু Value দেওয়া হয়েছে String।

এটি TypeScript-এর Type Error।

তবে Runtime Transpilation-এর সময় Type Annotation সরিয়ে JavaScript চালানো
হতে পারে। তাই Type Error থাকলেও শুধু Runtime দিয়ে চালানোর সময় সেটি ধরা নাও
পড়তে পারে।

### Type Checking কীভাবে করবে?

প্রথমে TypeScript Install করো:

``` bash
bun add -d typescript
```

এরপর Type Check:

``` bash
bunx tsc --noEmit
```

`package.json`-এ Script যোগ করতে পারো:

``` json
{
  "scripts": {
    "typecheck": "tsc --noEmit"
  }
}
```

এখন চালাও:

``` bash
bun run typecheck
```

### তিনটি বিষয় মনে রাখবে

1.  TypeScript Type Development-এর সময় Type Safety দিতে সাহায্য করে।
2.  Runtime Validation বাস্তবে পাওয়া Data যাচাই করে।
3.  TypeScript Type নিজে থেকে HTTP Request Body Validate করে না।

External Input Validate করার জন্য Zod-এর মতো Validation Library ব্যবহার
করতে পারো।

## ১৬. Compatibility ও সাধারণ সমস্যা

Bun অনেক Node.js API Support করে। তবে সব Package এবং সব Environment-এ
Compatibility এক রকম নয়।

সম্ভাব্য সমস্যা:

-   কিছু Package Undocumented Node.js Behavior-এর ওপর নির্ভর করে।
-   Native Addon বা Platform-specific Binary সমস্যা করতে পারে।
-   কিছু Dependency-এর Install Script প্রয়োজন হতে পারে।
-   কিছু Tool নির্দিষ্ট Node.js Version বা Package Manager আশা করে।
-   কিছু Hosting Environment শুধু Node.js Support করতে পারে।

### সমস্যা ১ --- Package Install বা Run হচ্ছে না

যা করবে:

1.  Package-এর Official Installation Documentation পড়বে।
2.  Package Bun Support করে কি না যাচাই করবে।
3.  Install Script প্রয়োজন কি না দেখবে।
4.  `bun install --verbose` দিয়ে Error পরীক্ষা করবে।
5.  একই Project Node.js-এ চালিয়ে দেখবে সমস্যাটি Bun-নির্দিষ্ট কি না।

Bun নিরাপত্তার কারণে কিছু Dependency Lifecycle Script ডিফল্টভাবে Execute
করে না। কোনো বিশ্বস্ত Package-এর Script প্রয়োজন হলে আগে সেটি Review করবে।
প্রয়োজন অনুযায়ী `package.json`-এর `trustedDependencies` ব্যবহার করা যায়।

উদাহরণ:

``` json
{
  "trustedDependencies": ["some-native-package"]
}
```

অজানা Package অন্ধভাবে Trust করবে না।

### সমস্যা ২ --- TypeScript Error ধরা পড়ছে না

চালাও:

``` bash
bunx tsc --noEmit
```

Runtime Transpiler এবং TypeScript Type Checker-এর কাজ আলাদা।

### সমস্যা ৩ --- Node.js-এ Project চলছে, কিন্তু Bun-এ চলছে না

নিচের বিষয়গুলো পরীক্ষা করো:

-   Node.js API Compatibility
-   Native Dependency
-   Package Installation Script
-   ESM ও CommonJS Module Behavior
-   Environment Variable
-   File System Path

যে Feature Bun-এ নির্ভরযোগ্যভাবে Support করে না, সেটির জন্য Node.js ব্যবহার
করাই ভালো হতে পারে।

## ১৭. Security ও Production Best Practices

Bun ব্যবহার করলেই Application স্বয়ংক্রিয়ভাবে Secure হয়ে যায় না।

Application Security নির্ভর করে তোমার Code, Dependency, Configuration এবং
Deployment-এর ওপর।

কিছু গুরুত্বপূর্ণ Best Practices:

1.  Dependency নিয়মিত Update করবে।
2.  Lockfile Git-এ Commit করবে।
3.  CI Environment-এ `bun install --frozen-lockfile` ব্যবহার করবে।
4.  Dependency Lifecycle Script Review করবে।
5.  Secret Source Code-এ রাখবে না।
6.  Request Data Runtime-এ Validate করবে।
7.  Database Query-তে Parameterized Query ব্যবহার করবে।
8.  Authentication ও Authorization সঠিকভাবে Implement করবে।
9.  প্রয়োজন অনুযায়ী CORS, Rate Limit ও Security Header Configure করবে।
10. Automated Test লিখবে।
11. Production Error Monitoring করবে।
12. যে Environment-এ Deploy করবে, সেখানে আগে পরীক্ষা করবে।

### CI Installation-এর সাধারণ উদাহরণ

``` bash
bun install --frozen-lockfile
bun run typecheck
bun test
```

তোমার Project-এ প্রয়োজন হলে এর সঙ্গে Build Command যুক্ত করবে।

## ১৮. কখন Bun ব্যবহার করবে?

### Bun ব্যবহার করা ভালো হতে পারে যখন:

-   দ্রুত Package Install Workflow চাও।
-   Development-এর সময় সরাসরি TypeScript চালাতে চাও।
-   তোমার Dependency Bun-এর সঙ্গে Compatible।
-   Runtime, Package Manager ও Test Runner একটি Toolchain-এ চাও।
-   নতুন Project তৈরি করছ এবং সম্পূর্ণ Workflow পরীক্ষা করতে পারবে।

### Node.js ব্যবহার করা ভালো হতে পারে যখন:

-   Production Environment-এ Node.js বাধ্যতামূলক।
-   কোনো Dependency এমন Node.js Feature ব্যবহার করে যা Bun-এ নির্ভরযোগ্য
    নয়।
-   তোমার Team-এর Node.js Workflow আগে থেকেই স্থিতিশীল।
-   সর্বোচ্চ Ecosystem Compatibility প্রয়োজন।

### বাস্তব পরামর্শ

Bun শেখার জন্য Node.js বাদ দেওয়ার প্রয়োজন নেই।

ধাপে ধাপে শেখো:

1.  আগের Node.js Project চালু রাখো।
2.  Node.js-এর পাশাপাশি Bun Install করো।
3.  ছোট Project-এ `bun install` ব্যবহার করো।
4.  Bun দিয়ে Express + TypeScript API চালাও।
5.  Database Driver, Authentication এবং অন্যান্য Dependency পরীক্ষা করো।
6.  একই Workload-এ Node.js ও Bun-এর Performance তুলনা করো।
7.  Compatibility, Maintainability এবং বাস্তব Performance দেখে Runtime
    নির্বাচন করো।

## ১৯. অনুশীলনের কাজ

নিচের Task-গুলো ক্রমানুসারে সম্পন্ন করার চেষ্টা করো।

### Beginner Level

-   [ ] Windows-এ Bun Install করো।
-   [ ] `bun --version` দিয়ে Version Check করো।
-   [ ] `bun init` দিয়ে Project তৈরি করো।
-   [ ] একটি JavaScript File Run করো।
-   [ ] একটি TypeScript File Run করো।
-   [ ] `dev` Script তৈরি করে চালাও।

### Intermediate Level

-   [ ] `bun add express` দিয়ে Express Install করো।
-   [ ] একটি GET API Endpoint তৈরি করো।
-   [ ] `.env` দিয়ে Environment Variable ব্যবহার করো।
-   [ ] `tsc` দিয়ে Type Checking করো।
-   [ ] `bun:test` দিয়ে Test লিখো।
-   [ ] `bun.lock` তৈরি করে Git-এ Commit করো।

### Advanced Level

-   [ ] আগের Node.js + Express Project Bun দিয়ে চালাও।
-   [ ] PostgreSQL Driver-এর Compatibility পরীক্ষা করো।
-   [ ] JWT Authentication ও Password Hashing Package পরীক্ষা করো।
-   [ ] Native Package Compatibility যাচাই করো।
-   [ ] `bun install --frozen-lockfile` দিয়ে CI Workflow তৈরি করো।
-   [ ] একই API Node.js ও Bun-এ চালিয়ে সমান Conditions-এ Benchmark করো।

## ২০. দ্রুত রিভিশন

  -----------------------------------------------------------------------
  প্রশ্ন                                উত্তর
  ----------------------------------- -----------------------------------
  Bun কী?                             JavaScript ও TypeScript-এর
                                      All-in-One Toolkit

  Bun কি Programming Language?        না

  Bun কি Runtime?                     হ্যাঁ

  Bun কোন Engine ব্যবহার করে?          JavaScriptCore

  Node.js কোন Engine ব্যবহার করে?      V8

  Bun কি TypeScript চালাতে পারে?      হ্যাঁ, Built-in Transpilation-এর
                                      মাধ্যমে

  TypeScript Type Checking কি নিশ্চিত? না

  Bun কি npm Package Install করতে     হ্যাঁ
  পারে?                               

  Bun কি Express চালাতে পারে?         হ্যাঁ, Compatibility সাপেক্ষে

  `bun.lock` কী?                      Bun-এর Dependency Lockfile

  Bun ব্যবহার করলেই API Secure হয়?     না

  সব Node.js Project কি Bun-এ Migrate না
  করতে হবে?                           
  -----------------------------------------------------------------------

## ২১. অফিসিয়াল রিসোর্স

সর্বশেষ Command, Feature, Compatibility এবং Installation Information-এর
জন্য Official Documentation অনুসরণ করবে।

-   [Bun --- Official Documentation](https://bun.com/docs)
-   [Bun --- Installation](https://bun.com/docs/installation)
-   [Bun --- Runtime](https://bun.com/docs/runtime)
-   [Bun --- Package Manager](https://bun.com/docs/pm/cli/install)
-   [Bun --- Test Runner](https://bun.com/docs/test)
-   [Bun --- Bundler](https://bun.com/docs/bundler)
-   [Bun --- Node.js
    Compatibility](https://bun.com/docs/runtime/nodejs-apis)

------------------------------------------------------------------------

## শেষ কথা

**Node.js এবং Bun---দুটিই JavaScript Runtime।**

Node.js একটি পরিণত ও বিস্তৃত Ecosystem প্রদান করে। অন্যদিকে Bun একটি
Runtime-এর পাশাপাশি Package Manager, Test Runner এবং Bundler-এর সুবিধাও
একসঙ্গে দেয়।

সবচেয়ে গুরুত্বপূর্ণ বিষয় হলো, Bun ব্যবহার করতে হলে তোমার Node.js Project
একবারে পরিবর্তন করতে হবে না। প্রথমে Package Installation ও Script চালানোর
কাজে Bun ব্যবহার করতে পারো। এরপর Application-এর Dependency এবং Runtime
Compatibility পরীক্ষা করে সিদ্ধান্ত নিতে পারো।

**শেখার সঠিক পদ্ধতি:**

Concept বুঝবে → ছোট Project তৈরি করবে → Code লিখবে → Test করবে →
Compatibility যাচাই করবে → তারপর Production-এর সিদ্ধান্ত নেবে।
