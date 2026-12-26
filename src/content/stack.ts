export type Layer = {
  id: "interface" | "api" | "data";
  title: string;
  text: string;
  tools: { name: string; proof: string }[];
};

/** The three plates of the 3D stack, top to bottom, with where each tool was used. */
export const layers: Layer[] = [
  {
    id: "interface",
    title: "The part people touch",
    text: "Screens that stay clear when there are four hundred rows in the table and the customer is waiting at the counter.",
    tools: [
      { name: "Next.js and React", proof: "NABA ERP, Ecommerce OS, Chakri Prep" },
      { name: "TypeScript", proof: "Every recent project" },
      { name: "Tailwind CSS", proof: "NABA ERP, Image to PDF" },
      { name: "Redux Toolkit, TanStack Query", proof: "Ecommerce OS, Hotel Management" },
    ],
  },
  {
    id: "api",
    title: "The part that decides",
    text: "Who may see this, what the total is, what happens when the courier says returned. The rules live here, in one place, and are checked on every request.",
    tools: [
      { name: "Node.js and Express", proof: "NABA ERP, Hotel Management" },
      { name: "FastAPI and Python", proof: "Profit & Ads Intelligence" },
      { name: "Zod, JWT and roles", proof: "Ecommerce OS" },
      { name: "Redis and BullMQ", proof: "NABA ERP" },
    ],
  },
  {
    id: "data",
    title: "The part that remembers",
    text: "Stock, ledgers and orders that still add up a year later. I design the tables first, because everything above them depends on it.",
    tools: [
      { name: "PostgreSQL", proof: "NABA ERP, Profit & Ads Intelligence" },
      { name: "Supabase", proof: "Ecommerce OS, Chakri Prep" },
      { name: "Prisma", proof: "NABA ERP" },
      { name: "MongoDB", proof: "Hotel Management, Restro Queen" },
    ],
  },
];
