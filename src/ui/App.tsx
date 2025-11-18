import { useMemo } from "react";
import { Chart } from "./Chart";
import { useStatistics } from "./useStatistics";

function App() {
  const statistics = useStatistics(40);
  const cpuUsages = useMemo(
    () => statistics.map((stat) => stat.cpuUsage),
    [statistics]
  );
  const ramUsages = useMemo(
    () => statistics.map((stat) => stat.ramUsage),
    [statistics]
  );
  const storageUsages = useMemo(
    () => statistics.map((stat) => stat.storageUsage),
    [statistics]
  );

  return (
    <>
      <div
        style={{
          height: 400,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Chart
          selectedView={"CPU"}
          data={cpuUsages}
          maxDataPoints={40}
        />
        <Chart
          selectedView={"RAM"}
          data={ramUsages}
          maxDataPoints={40}
        />
        <Chart
          selectedView={"STORAGE"}
          data={storageUsages}
          maxDataPoints={40}
        />
      </div>
    </>
  );
}

export default App;
