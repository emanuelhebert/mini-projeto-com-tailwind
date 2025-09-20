import Navbar from "./components/Navbar";
import StyledComponent from "./components/StyledComponent";
import UseStateComponent from "./components/UseStateComponent";

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <div className="container mx-auto p-6 flex flex-col gap-6">
        <StyledComponent />
        <UseStateComponent />
      </div>
    </div>
  );
}
