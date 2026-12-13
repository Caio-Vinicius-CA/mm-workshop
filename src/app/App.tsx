import { EvaluationScreen } from "../features/evaluation/EvaluationScreen";
import { MenuScreen } from "../features/menu/MenuScreen";
import { WorkshopScreen } from "../features/workshop/WorkshopScreen";
import { useWorkshopStore } from "../store/useWorkshopStore";

export function App() {
  const screen = useWorkshopStore((s) => s.screen);

  if (screen === "workshop") {
    return <WorkshopScreen />;
  }

  if (screen === "evaluation") {
    return <EvaluationScreen />;
  }

  return <MenuScreen />;
}

export default App;
