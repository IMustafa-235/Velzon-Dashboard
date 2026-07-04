import React from "react";
import ReactApexChart from "react-apexcharts";

const JobProgress = ({ progress, progress_color }) => {
  const options = {
    chart: {
      type: "radialBar",
      sparkline: {
        enabled: true,
      },
    },

    colors: [progress_color],

    plotOptions: {
      radialBar: {
        startAngle: 0,
        endAngle: 360,

        hollow: {
          size: "70%",
          background: "transparent",
        },

        track: {
          background: "var(--primary-job-track)",
          strokeWidth: "80%",
          margin: 0,
        },

        dataLabels: {
          name: {
            show: false,
          },

          value: {
            offsetY: 5,
            color: "var(--primary-495057)",
            fontSize: "15px",
            fontWeight: 550,
            fontFamily: "Poppins, sans-serif",
            show: true,
            formatter: function (val) {
              return `${parseInt(val)}%`;
            },
          },
        },
      },
    },

    stroke: {
      lineCap: "butt",
    },

    labels: [""],
  };

  return (
    <div
      style={{
        width: "100%",
        height: "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ReactApexChart
        options={options}
        series={[progress]}
        type="radialBar"
        width={80}
        height={80}
      />
    </div>
  );
};

export default JobProgress;
