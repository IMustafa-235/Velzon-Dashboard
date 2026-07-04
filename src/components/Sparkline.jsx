import React from "react";

import Chart from "react-apexcharts";

const SparklineChart = ({ chart, status }) => {
  const options = {
    chart: {
      type: "line",

      sparkline: {
        enabled: true,
      },

      toolbar: {
        show: false,
      },
    },

    stroke: {
      curve: "smooth",

      width: 2,
    },

    colors: [status === "up" ? "#28C7B7" : "#EA5455"],
    dataLabels: {
      enabled: false,
    },

    markers: {
      size: 0,
    },

    tooltip: {
      enabled: false,
    },

    grid: {
      show: false,
    },
  };
  const series = [{ name: "Data", data: chart }];

  return (
    <Chart
      height={30}
      options={options}
      series={series}
      type="line"
      width={70}
    />
  );
};

export default SparklineChart;
