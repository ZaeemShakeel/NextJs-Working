import Button from "@/components/Button";

export const metadata = {
  title: "e-commerce App",
  description: "This is e-commerce app",
  author: { name: "Zaeem Shakeel" },
  keyword: ["Nextjs", "Reactjs", "fullstack"],
};

export default function Home() {
  return (
    <>
      <h1>This is Home Page</h1>
      <Button />
    </>
  );
}
