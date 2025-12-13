# Foliance 🚀
### Where investing meets your goals

![Status](https://img.shields.io/badge/Status-Work_in_Progress-yellow) ![Stack](https://img.shields.io/badge/Stack-Next.js_|_Supabase_|_TypeScript-blue)

**Foliance** is a personal finance application designed to bridge the gap between your raw investment portfolio and your life goals. Instead of just seeing a list of stocks, Foliance allows users to link specific assets to tangible saving targets (e.g., "House Down Payment," "Dream Vacation"), providing a clear visual representation of progress.

> **Note:** This project is currently under active development.

## ✨ Key Features

* **Goal-Oriented Investing:** Create custom savings goals (e.g., "House Savings") and allocate specific positions from your portfolio to them.
* **Progress Tracking:** See exactly how far you are from your target in currency (DKK/USD/EUR) based on the real-time value of the allocated assets.
* **Asset Health Check:** Analyze the specific split of investments attached to a goal to ensure you have a healthy risk profile for that specific timeline.
* **Portfolio Import:** Seamlessly upload CSV files exported from your bank or broker. The app parses the data to extract positions, market value, and performance metrics automatically.
* **Fully Responsive:** Optimized for both desktop and mobile devices with a custom-built responsive layout.
  
## 🛠️ Tech Stack

This project was built to deepen my understanding of modern frontend architecture and complex state management.

* **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Backend & Auth:** [Supabase](https://supabase.com/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **UI Architecture:**
    * **Custom Layouts:** I built the Sidebar, Dashboard Overview, and responsive grid systems from scratch to master CSS grid/flexbox patterns and responsive design principles (no component libraries).
    * **Component Library:** Utilizes [shadcn/ui](https://ui.shadcn.com/) for atomic components (buttons, inputs) to ensure accessibility and consistent design tokens. BUT minimum usage only, since it wanted to become better with Tailwind and React.

## 🎯 Motivation

I built Foliance to answer a simple but critical question: *"How do my investments actually support my life goals?"*

If I am saving up for a house, I don't just want to see my total net worth. I want to be able to isolate specific investments and see:
1.  **Distance to Goal:** How far am I — in actual currency — from reaching the down payment?
2.  **Allocation Health:** Which positions make up this specific savings pot? Do I have a healthy split, or is my house savings too exposed to a single volatile stock?

From a technical perspective, my primary goal with this project is to **master frontend development**. While I utilize libraries for base elements, I have deliberately chosen to architect the complex layout components manually to refine my React component skills (such as my custom sidebar. i only use libraries for eg components, and i utilise their color schemes for my own components too.

## 🚀 Getting Started

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/marcuslinde/foliance.git](https://github.com/marcuslinde/foliance.git)
    cd foliance
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Environment Variables**
    Create a `.env.local` file in the root directory and add your Supabase credentials:
    ```bash
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔜 Roadmap

* [ ] Enhance CSV parsing logic for more broker formats.
* [ ] Add real-time price updates via API.
* [ ] Dark mode toggle.

## 📬 Contact

**Marcus Linde**
* GitHub: [@marcuslinde](https://github.com/marcuslinde)
* LinkedIn: [Marcus Linde](https://www.linkedin.com/in/mhlinde/)
