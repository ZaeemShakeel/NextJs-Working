import ClientProducts from "@/components/ClientProducts";

export const metadata = {
  title: "Client",
  description: "This is e-commerce app client page",
  authors: [{ name: "Zaeem Shakeel", url: "http://zaeemshakeel.netlify.app/" }],
  keyword: ["Nextjs", "Reactjs", "fullstack", "client page"],
};

export default function ClientPage() {
  return (
    <>
      <ClientProducts />
    </>
  );
}
