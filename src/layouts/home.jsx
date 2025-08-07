import { Dashboard } from "@/pages/home/";

export function Home() {

  return (
    <div className="flex flex-col justify-between">
      <div className="mt-20">
        <Dashboard />
      </div>
    </div>
  );
}

Home.displayName = "/src/layout/home.jsx";

export default Home;
