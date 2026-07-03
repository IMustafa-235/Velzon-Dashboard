import React from "react";
import ReactApexChart from "react-apexcharts";

const DonutChart = () => {
  const series = [18, 38, 15, 29];

  const options = {
    chart: {
      type: "donut",
      toolbar: {
        show: false,
      },
    },

    dataLabels: {
      enabled: false,
    },

    legend: {
      show: false,
    },

    stroke: {
      width: 2,
      colors: ["#fff"],
    },

    colors: [
      "#405189", // Top Blue
      "#299cdb", // Right Blue
      "#f7b84b", // Yellow
      "#0ab39c", // Green
    ],

    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "72%",
          labels: {
            show: false,
          },
        },
      },
    },
  };

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <ReactApexChart
        options={options}
        series={series}
        type="donut"
        width={270}
      />

      {/* Center Text */}
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: "37%",
          textAlign: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontSize: "13.5px",
            fontWeight: 500,
            marginBottom: "4px",
          }}
        >
          Total value
        </div>

        <div
          style={{
            fontSize: "20px",
            fontWeight: "500",
            lineHeight: 1,
          }}
        >
          $106416
        </div>
      </div>
    </div>
  );
};

export default DonutChart;